import { NextRequest, NextResponse } from 'next/server'
import { errorResponse, normalizeUrl, rateLimited, safeFetch } from '@/lib/safe-fetch'
import { extractLinks } from '@/lib/html-signals'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const MAX_PAGE_LINKS = 50
const MAX_BULK_URLS = 25

interface LinkResult {
  url: string
  internal: boolean | null
  anchorText: string
  status: number | null
  ok: boolean
  redirectedTo: string | null
  error: string | null
}

async function checkLink(url: string, internal: boolean | null, anchorText: string): Promise<LinkResult> {
  try {
    let res = await safeFetch(url, { method: 'HEAD', timeoutMs: 7000, maxBytes: 0 })
    // Some servers reject HEAD; retry those with a capped GET.
    if (res.status === 405 || res.status === 501) {
      res = await safeFetch(url, { method: 'GET', timeoutMs: 7000, maxBytes: 32_768, decode: false })
    }
    return {
      url,
      internal,
      anchorText,
      status: res.status,
      ok: res.status < 400,
      redirectedTo: res.finalUrl !== url ? res.finalUrl : null,
      error: null,
    }
  } catch (err) {
    return {
      url,
      internal,
      anchorText,
      status: null,
      ok: false,
      redirectedTo: null,
      error: err instanceof Error ? err.message : 'Check failed',
    }
  }
}

async function checkAll(
  links: Array<{ url: string; internal: boolean | null; anchorText: string }>,
): Promise<LinkResult[]> {
  const results: LinkResult[] = new Array(links.length)
  let cursor = 0
  async function worker() {
    while (cursor < links.length) {
      const index = cursor++
      const link = links[index]
      results[index] = await checkLink(link.url, link.internal, link.anchorText)
    }
  }
  await Promise.all([worker(), worker(), worker(), worker(), worker()])
  return results
}

/**
 * POST { url } — fetch one page, extract its links, check up to 50.
 * POST { urls: [...] } — check up to 25 pasted URLs directly.
 * A link counts as broken on HTTP >= 400 or a connection/DNS/TLS failure.
 */
export async function POST(request: NextRequest) {
  if (rateLimited(request, 'broken-links', 10)) {
    return NextResponse.json({ error: 'Too many checks — wait a minute and try again.' }, { status: 429 })
  }
  try {
    const body = await request.json().catch(() => ({}))
    if (Array.isArray(body.urls) && body.urls.length) {
      const urls = body.urls.slice(0, MAX_BULK_URLS).map((u: unknown) => String(u))
      const links = urls.map((u: string) => {
        try {
          return { url: normalizeUrl(u).toString(), internal: null, anchorText: '' }
        } catch {
          return { url: u, internal: null, anchorText: '' }
        }
      })
      const results = await checkAll(links)
      return NextResponse.json({
        mode: 'bulk',
        checked: results.length,
        broken: results.filter((r) => !r.ok).length,
        results,
      })
    }

    const page = await safeFetch(String(body.url || ''), { maxBytes: 2_000_000 })
    const allLinks = extractLinks(page.text, page.finalUrl)
    const links = allLinks.slice(0, MAX_PAGE_LINKS)
    const results = await checkAll(links)
    return NextResponse.json({
      mode: 'page',
      finalUrl: page.finalUrl,
      status: page.status,
      totalLinks: allLinks.length,
      checked: results.length,
      capped: allLinks.length > MAX_PAGE_LINKS,
      broken: results.filter((r) => !r.ok).length,
      results,
    })
  } catch (err) {
    const { error, status } = errorResponse(err)
    return NextResponse.json({ error }, { status })
  }
}
