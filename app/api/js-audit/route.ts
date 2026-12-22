import { NextRequest, NextResponse } from 'next/server'
import { errorResponse, rateLimited, safeFetch } from '@/lib/safe-fetch'
import { extractScripts } from '@/lib/html-signals'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

/**
 * Static JavaScript inventory for a page: every script the raw HTML
 * references, how it loads (blocking/async/defer/module), and the real
 * transfer size of the largest external files (fetched server-side,
 * capped). It does not execute the page, so it reports no execution
 * time or Total Blocking Time — use Lighthouse for those.
 */
export async function GET(request: NextRequest) {
  if (rateLimited(request, 'js-audit', 10)) {
    return NextResponse.json({ error: 'Too many audits — wait a minute and try again.' }, { status: 429 })
  }
  const url = request.nextUrl.searchParams.get('url') || ''
  try {
    const page = await safeFetch(url, { maxBytes: 2_000_000 })
    const all = extractScripts(page.text, page.finalUrl).filter(
      (s) => !s.type || ['text/javascript', 'application/javascript', 'module'].includes(s.type.toLowerCase()),
    )
    const external = all.filter((s) => s.src)
    const inline = all.filter((s) => !s.src)

    // Measure transfer size for up to 12 external scripts, 4 at a time.
    const sized = external.slice(0, 12)
    const sizes = new Map<string, { bytes: number; encoding: string | null; error?: string }>()
    let cursor = 0
    async function worker() {
      while (cursor < sized.length) {
        const script = sized[cursor++]
        try {
          const res = await safeFetch(script.src as string, {
            maxBytes: 3_000_000,
            timeoutMs: 8000,
            decode: false,
            headers: { Accept: '*/*' },
          })
          sizes.set(script.src as string, {
            bytes: res.rawBytes,
            encoding: res.headers['content-encoding'] || null,
          })
        } catch (err) {
          sizes.set(script.src as string, {
            bytes: 0,
            encoding: null,
            error: err instanceof Error ? err.message : 'Fetch failed',
          })
        }
      }
    }
    await Promise.all([worker(), worker(), worker(), worker()])

    const scripts = external.map((s) => ({
      src: s.src,
      thirdParty: s.thirdParty,
      loading: s.module ? 'module' : s.async ? 'async' : s.defer ? 'defer' : 'blocking',
      bytes: s.src ? sizes.get(s.src)?.bytes ?? null : null,
      encoding: s.src ? sizes.get(s.src)?.encoding ?? null : null,
      error: s.src ? sizes.get(s.src)?.error ?? null : null,
    }))
    const measuredBytes = scripts.reduce((sum, s) => sum + (s.bytes || 0), 0)
    const inlineBytes = inline.reduce((sum, s) => sum + s.inlineBytes, 0)

    return NextResponse.json({
      finalUrl: page.finalUrl,
      status: page.status,
      externalCount: external.length,
      inlineCount: inline.length,
      inlineBytes,
      blockingCount: scripts.filter((s) => s.loading === 'blocking').length,
      asyncCount: scripts.filter((s) => s.loading === 'async').length,
      deferCount: scripts.filter((s) => s.loading === 'defer').length,
      moduleCount: scripts.filter((s) => s.loading === 'module').length,
      thirdPartyCount: scripts.filter((s) => s.thirdParty).length,
      thirdPartyHosts: [...new Set(scripts.filter((s) => s.thirdParty).map((s) => {
        try { return new URL(s.src as string).hostname } catch { return '' }
      }).filter(Boolean))],
      measuredCount: sized.length,
      measuredBytes,
      scripts: scripts.sort((a, b) => (b.bytes || 0) - (a.bytes || 0)),
    })
  } catch (err) {
    const { error, status } = errorResponse(err)
    return NextResponse.json({ error }, { status })
  }
}
