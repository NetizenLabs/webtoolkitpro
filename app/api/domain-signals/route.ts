import dns from 'dns'
import { NextRequest, NextResponse } from 'next/server'
import {
  checkTls,
  errorResponse,
  normalizeDomain,
  rateLimited,
  resolvePublicIps,
  safeFetch,
} from '@/lib/safe-fetch'
import { extractLinks, pageSignals } from '@/lib/html-signals'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

interface Signal {
  label: string
  status: 'pass' | 'warn' | 'fail'
  detail: string
  points: number
  maxPoints: number
}

/**
 * Transparent domain signal check — NOT Domain Authority (Moz) or Domain
 * Rating (Ahrefs), which need proprietary backlink indexes and cannot be
 * computed here. This scores only signals anyone can verify: DNS, HTTPS
 * and certificate health, homepage basics, robots.txt and sitemap.
 */
export async function GET(request: NextRequest) {
  if (rateLimited(request, 'domain-signals', 10)) {
    return NextResponse.json({ error: 'Too many checks — wait a minute and try again.' }, { status: 429 })
  }
  try {
    const domain = normalizeDomain(request.nextUrl.searchParams.get('domain') || '')
    await resolvePublicIps(domain) // rejects private/reserved before any fetch

    const [a, aaaa, mx, ns, txt] = await Promise.all([
      dns.promises.resolve4(domain).catch(() => [] as string[]),
      dns.promises.resolve6(domain).catch(() => [] as string[]),
      dns.promises.resolveMx(domain).catch(() => [] as dns.MxRecord[]),
      dns.promises.resolveNs(domain).catch(() => [] as string[]),
      dns.promises.resolveTxt(domain).catch(() => [] as string[][]),
    ])
    const spf = txt.map((parts) => parts.join('')).find((value) => value.startsWith('v=spf1')) || null
    const dmarc = await dns.promises
      .resolveTxt(`_dmarc.${domain}`)
      .then((records) => records.map((parts) => parts.join('')).find((v) => v.startsWith('v=DMARC1')) || null)
      .catch(() => null)

    const tls = await checkTls(domain).catch((err: Error) => ({ error: err.message }))
    const homepage = await safeFetch(`https://${domain}/`, { maxBytes: 1_500_000 }).catch(
      (err: Error) => ({ error: err.message }),
    )
    const robots = await safeFetch(`https://${domain}/robots.txt`, { maxBytes: 131_072 }).catch(() => null)
    const sitemap = await safeFetch(`https://${domain}/sitemap.xml`, {
      method: 'HEAD',
      maxBytes: 0,
    }).catch(() => null)

    const signals: Signal[] = []
    const add = (label: string, status: Signal['status'], detail: string, maxPoints: number) => {
      signals.push({
        label,
        status,
        detail,
        points: status === 'pass' ? maxPoints : status === 'warn' ? Math.round(maxPoints / 2) : 0,
        maxPoints,
      })
    }

    add('DNS resolves', a.length || aaaa.length ? 'pass' : 'fail',
      a.length || aaaa.length
        ? `${a.length} A record(s), ${aaaa.length} AAAA record(s)`
        : 'No A or AAAA records', 10)
    add('Nameservers', ns.length >= 2 ? 'pass' : ns.length === 1 ? 'warn' : 'fail',
      ns.length ? ns.slice(0, 4).join(', ') : 'No NS records returned', 5)
    add('Email (MX) records', mx.length ? 'pass' : 'warn',
      mx.length ? mx.map((r) => r.exchange).slice(0, 3).join(', ') : 'No MX records — domain cannot receive mail', 5)
    add('SPF record', spf ? 'pass' : 'warn', spf || 'No SPF TXT record', 5)
    add('DMARC record', dmarc ? 'pass' : 'warn', dmarc || 'No DMARC record at _dmarc', 5)

    if ('error' in tls) {
      add('HTTPS certificate', 'fail', tls.error, 20)
    } else {
      add('HTTPS certificate',
        tls.expired || !tls.hostnameMatches ? 'fail' : tls.daysLeft < 21 || !tls.authorized ? 'warn' : 'pass',
        `${tls.issuer.O || tls.issuer.CN || 'Unknown issuer'} · ${tls.expired ? 'expired' : `${tls.daysLeft} days left`} · ${tls.protocol || ''}`,
        20)
      add('TLS 1.3 support', tls.tls13 ? 'pass' : 'warn',
        tls.tls13 ? 'TLS 1.3 handshake succeeded' : 'TLS 1.3 not negotiated', 5)
    }

    if ('error' in homepage) {
      add('Homepage reachable over HTTPS', 'fail', homepage.error, 15)
    } else {
      const page = pageSignals(homepage.text)
      const links = extractLinks(homepage.text, homepage.finalUrl)
      add('Homepage reachable over HTTPS', homepage.status === 200 ? 'pass' : 'warn',
        `HTTP ${homepage.status} at ${homepage.finalUrl} in ${homepage.durationMs} ms`, 15)
      add('Homepage title & description',
        page.title && page.metaDescription ? 'pass' : page.title ? 'warn' : 'fail',
        page.title ? `"${page.title}"` : 'No title tag', 10)
      add('Homepage content depth',
        page.wordCount >= 300 ? 'pass' : page.wordCount >= 100 ? 'warn' : 'fail',
        `${page.wordCount} words, ${links.filter((l) => l.internal).length} internal links in raw HTML`, 5)
      add('Security headers',
        homepage.headers['strict-transport-security'] ? 'pass' : 'warn',
        homepage.headers['strict-transport-security']
          ? 'HSTS present'
          : 'No HSTS header on the homepage', 5)
    }

    add('robots.txt', robots && robots.status === 200 ? 'pass' : 'warn',
      robots ? `HTTP ${robots.status}` : 'Could not be fetched', 5)
    add('sitemap.xml', sitemap && sitemap.status === 200 ? 'pass' : 'warn',
      sitemap ? `HTTP ${sitemap.status} at /sitemap.xml` : 'Not found at /sitemap.xml (may live elsewhere)', 5)

    const score = Math.round(
      (signals.reduce((sum, s) => sum + s.points, 0) / signals.reduce((sum, s) => sum + s.maxPoints, 0)) * 100,
    )

    return NextResponse.json({
      domain,
      score,
      signals,
      dns: { a, aaaa, mx: mx.map((r) => r.exchange), ns, spf, dmarc },
      tls: 'error' in tls ? null : {
        issuer: tls.issuer,
        validTo: tls.validTo,
        daysLeft: tls.daysLeft,
        protocol: tls.protocol,
        authorized: tls.authorized,
      },
      homepage: 'error' in homepage ? null : {
        finalUrl: homepage.finalUrl,
        status: homepage.status,
        durationMs: homepage.durationMs,
      },
    })
  } catch (err) {
    const { error, status } = errorResponse(err)
    return NextResponse.json({ error }, { status })
  }
}
