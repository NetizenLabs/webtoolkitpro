import { NextRequest, NextResponse } from 'next/server'
import { errorResponse, rateLimited, safeFetch } from '@/lib/safe-fetch'
import { extractLinks, extractScripts, pageSignals } from '@/lib/html-signals'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

interface Check {
  id: string
  label: string
  category: 'SEO & Meta' | 'Performance' | 'Security' | 'Accessibility'
  status: 'pass' | 'warn' | 'fail'
  detail: string
  points: number
  maxPoints: number
}

/**
 * Real single-page audit: fetches the URL server-side and scores the raw
 * HTML + response headers against a published checklist. It does not render
 * the page or run Lighthouse, so there are no Core Web Vitals figures —
 * performance items cover transfer size, compression and script weight.
 */
export async function GET(request: NextRequest) {
  if (rateLimited(request, 'site-audit', 15)) {
    return NextResponse.json({ error: 'Too many audits — wait a minute and try again.' }, { status: 429 })
  }
  const url = request.nextUrl.searchParams.get('url') || ''
  try {
    const res = await safeFetch(url, { maxBytes: 2_000_000 })
    const signals = pageSignals(res.text)
    const scripts = extractScripts(res.text, res.finalUrl).filter(
      (s) => !s.type || ['text/javascript', 'application/javascript', 'module'].includes(s.type.toLowerCase()),
    )
    const links = extractLinks(res.text, res.finalUrl)
    const isHttps = res.finalUrl.startsWith('https://')
    const checks: Check[] = []
    const add = (
      id: string,
      label: string,
      category: Check['category'],
      status: Check['status'],
      detail: string,
      maxPoints: number,
    ) => {
      const points = status === 'pass' ? maxPoints : status === 'warn' ? Math.round(maxPoints / 2) : 0
      checks.push({ id, label, category, status, detail, points, maxPoints })
    }

    add('status', 'Page returns HTTP 200', 'SEO & Meta',
      res.status === 200 ? 'pass' : res.status < 400 ? 'warn' : 'fail',
      `Final status ${res.status} at ${res.finalUrl}`, 8)
    add('title', 'Title tag', 'SEO & Meta',
      !signals.title ? 'fail' : signals.title.length >= 15 && signals.title.length <= 65 ? 'pass' : 'warn',
      signals.title ? `"${signals.title}" (${signals.title.length} characters)` : 'No <title> found', 10)
    add('meta-description', 'Meta description', 'SEO & Meta',
      !signals.metaDescription ? 'fail'
        : signals.metaDescription.length >= 70 && signals.metaDescription.length <= 170 ? 'pass' : 'warn',
      signals.metaDescription
        ? `${signals.metaDescription.length} characters`
        : 'Missing — search engines will improvise a snippet', 10)
    add('h1', 'Single H1 heading', 'SEO & Meta',
      signals.h1Count === 1 ? 'pass' : signals.h1Count === 0 ? 'fail' : 'warn',
      signals.h1Count === 1 ? `"${signals.h1Texts[0]}"` : `${signals.h1Count} H1 elements found`, 8)
    add('canonical', 'Canonical tag', 'SEO & Meta',
      signals.canonical ? 'pass' : 'warn',
      signals.canonical || 'No canonical link — duplicate URL variants may split signals', 6)
    add('indexable', 'Indexable (no noindex)', 'SEO & Meta',
      signals.robotsMeta && /noindex/i.test(signals.robotsMeta) ? 'fail' : 'pass',
      signals.robotsMeta ? `robots meta: ${signals.robotsMeta}` : 'No robots meta restriction', 8)
    add('og', 'Open Graph tags', 'SEO & Meta',
      signals.hasOgTitle ? 'pass' : 'warn',
      signals.hasOgTitle ? 'og:title present' : 'No og:title — social shares get a generic preview', 4)
    add('structured-data', 'Structured data (JSON-LD)', 'SEO & Meta',
      signals.hasJsonLd ? 'pass' : 'warn',
      signals.hasJsonLd ? 'JSON-LD block found' : 'No JSON-LD found in raw HTML', 4)
    add('word-count', 'Readable content in HTML', 'SEO & Meta',
      signals.wordCount >= 300 ? 'pass' : signals.wordCount >= 100 ? 'warn' : 'fail',
      `${signals.wordCount} words in the raw HTML (JS-rendered text is not counted)`, 6)
    add('internal-links', 'Internal links', 'SEO & Meta',
      links.some((l) => l.internal) ? 'pass' : 'warn',
      `${links.filter((l) => l.internal).length} internal, ${links.filter((l) => !l.internal).length} external links`, 4)

    const htmlKb = Math.round(res.decodedBytes / 1024)
    add('html-size', 'HTML document size', 'Performance',
      htmlKb <= 100 ? 'pass' : htmlKb <= 300 ? 'warn' : 'fail',
      `${htmlKb} KB uncompressed HTML`, 8)
    const encoding = res.headers['content-encoding']
    add('compression', 'Text compression', 'Performance',
      encoding ? 'pass' : 'fail',
      encoding ? `Served with ${encoding}` : 'No Content-Encoding — enable Brotli or Gzip', 8)
    const blocking = scripts.filter((s) => s.src && !s.async && !s.defer && !s.module)
    add('blocking-scripts', 'Render-blocking scripts', 'Performance',
      blocking.length === 0 ? 'pass' : blocking.length <= 3 ? 'warn' : 'fail',
      `${blocking.length} of ${scripts.filter((s) => s.src).length} external scripts block parsing (no async/defer/module)`, 8)
    add('response-time', 'Server response time', 'Performance',
      res.durationMs <= 800 ? 'pass' : res.durationMs <= 2000 ? 'warn' : 'fail',
      `${res.durationMs} ms to fetch the document from our server (not a lab TTFB)`, 6)
    add('cache', 'Cache-Control header', 'Performance',
      res.headers['cache-control'] ? 'pass' : 'warn',
      res.headers['cache-control'] || 'No Cache-Control on the document response', 4)

    add('https', 'Served over HTTPS', 'Security',
      isHttps ? 'pass' : 'fail',
      isHttps ? 'Final URL uses HTTPS' : 'Final URL is plain HTTP', 10)
    add('hsts', 'HSTS header', 'Security',
      res.headers['strict-transport-security'] ? 'pass' : 'warn',
      res.headers['strict-transport-security'] || 'No Strict-Transport-Security header', 6)
    add('csp', 'Content-Security-Policy', 'Security',
      res.headers['content-security-policy'] ? 'pass' : 'warn',
      res.headers['content-security-policy'] ? 'CSP present' : 'No CSP header', 6)
    add('nosniff', 'X-Content-Type-Options', 'Security',
      (res.headers['x-content-type-options'] || '').toLowerCase() === 'nosniff' ? 'pass' : 'warn',
      res.headers['x-content-type-options'] || 'Missing "nosniff"', 4)
    add('frame', 'Clickjacking protection', 'Security',
      res.headers['x-frame-options'] || /frame-ancestors/i.test(res.headers['content-security-policy'] || '')
        ? 'pass' : 'warn',
      res.headers['x-frame-options'] || 'No X-Frame-Options or frame-ancestors', 4)

    add('viewport', 'Mobile viewport meta', 'Accessibility',
      signals.viewport ? 'pass' : 'fail',
      signals.viewport ? 'Viewport meta present' : 'No viewport meta — page will not scale on mobile', 8)
    add('lang', 'Document language', 'Accessibility',
      signals.lang ? 'pass' : 'warn',
      signals.lang ? `lang="${signals.lang}"` : 'No lang attribute on <html>', 4)
    add('alt', 'Image alt text', 'Accessibility',
      signals.imageCount === 0 || signals.imagesMissingAlt === 0
        ? 'pass'
        : signals.imagesMissingAlt <= signals.imageCount / 2 ? 'warn' : 'fail',
      signals.imageCount === 0
        ? 'No images in raw HTML'
        : `${signals.imagesMissingAlt} of ${signals.imageCount} images missing alt`, 8)
    add('favicon', 'Favicon', 'Accessibility',
      signals.favicon ? 'pass' : 'warn',
      signals.favicon ? 'Icon link present' : 'No favicon link found', 2)

    const categories = ['SEO & Meta', 'Performance', 'Security', 'Accessibility'] as const
    const categoryScores = categories.map((category) => {
      const inCategory = checks.filter((c) => c.category === category)
      const earned = inCategory.reduce((sum, c) => sum + c.points, 0)
      const max = inCategory.reduce((sum, c) => sum + c.maxPoints, 0)
      return { category, score: Math.round((earned / max) * 100) }
    })
    const overall = Math.round(
      (checks.reduce((sum, c) => sum + c.points, 0) / checks.reduce((sum, c) => sum + c.maxPoints, 0)) * 100,
    )

    return NextResponse.json({
      finalUrl: res.finalUrl,
      status: res.status,
      overall,
      categoryScores,
      checks,
      redirectChain: res.redirectChain,
      durationMs: res.durationMs,
      truncated: res.truncated,
    })
  } catch (err) {
    const { error, status } = errorResponse(err)
    return NextResponse.json({ error }, { status })
  }
}
