import { NextRequest, NextResponse } from 'next/server'
import { errorResponse, rateLimited, safeFetch } from '@/lib/safe-fetch'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const SECURITY_HEADERS: Array<{ name: string; label: string; advice: string }> = [
  { name: 'strict-transport-security', label: 'HSTS', advice: 'Add Strict-Transport-Security to force HTTPS on repeat visits.' },
  { name: 'content-security-policy', label: 'Content-Security-Policy', advice: 'A CSP limits where scripts and resources may load from.' },
  { name: 'x-content-type-options', label: 'X-Content-Type-Options', advice: 'Set to "nosniff" to stop MIME-type sniffing.' },
  { name: 'x-frame-options', label: 'X-Frame-Options / frame-ancestors', advice: 'Prevent clickjacking by controlling who may frame the page.' },
  { name: 'referrer-policy', label: 'Referrer-Policy', advice: 'Control how much referrer information leaves the site.' },
  { name: 'permissions-policy', label: 'Permissions-Policy', advice: 'Disable browser features the site does not use.' },
]

export async function GET(request: NextRequest) {
  if (rateLimited(request, 'http-headers')) {
    return NextResponse.json({ error: 'Too many checks — wait a minute and try again.' }, { status: 429 })
  }
  const url = request.nextUrl.searchParams.get('url') || ''
  try {
    const res = await safeFetch(url, { maxBytes: 65_536 })
    const security = SECURITY_HEADERS.map((header) => {
      let value = res.headers[header.name] || null
      if (header.name === 'x-frame-options' && !value) {
        const csp = res.headers['content-security-policy'] || ''
        const ancestors = csp.match(/frame-ancestors[^;]*/i)?.[0]
        if (ancestors) value = ancestors.trim()
      }
      return { ...header, present: Boolean(value), value }
    })
    return NextResponse.json({
      finalUrl: res.finalUrl,
      status: res.status,
      statusText: res.statusText,
      headers: res.headers,
      redirectChain: res.redirectChain,
      durationMs: res.durationMs,
      security,
      cacheControl: res.headers['cache-control'] || null,
      contentType: res.headers['content-type'] || null,
      contentEncoding: res.headers['content-encoding'] || null,
      server: res.headers['server'] || null,
    })
  } catch (err) {
    const { error, status } = errorResponse(err)
    return NextResponse.json({ error }, { status })
  }
}
