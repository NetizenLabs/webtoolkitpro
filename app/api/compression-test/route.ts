import { NextRequest, NextResponse } from 'next/server'
import { errorResponse, rateLimited, safeFetch } from '@/lib/safe-fetch'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

/**
 * Fetches the same URL twice — once refusing compression, once accepting
 * Brotli/Gzip — and compares the wire sizes of the HTML document.
 * Only the document is measured, not subresources.
 */
export async function GET(request: NextRequest) {
  if (rateLimited(request, 'compression-test', 15)) {
    return NextResponse.json({ error: 'Too many checks — wait a minute and try again.' }, { status: 429 })
  }
  const url = request.nextUrl.searchParams.get('url') || ''
  try {
    const identity = await safeFetch(url, {
      headers: { 'Accept-Encoding': 'identity' },
      maxBytes: 3_000_000,
      decode: false,
    })
    const compressed = await safeFetch(url, {
      headers: { 'Accept-Encoding': 'br, gzip, deflate' },
      maxBytes: 3_000_000,
      decode: false,
    })
    const encoding = (compressed.headers['content-encoding'] || '').toLowerCase()
    const format = encoding.includes('br')
      ? 'Brotli'
      : encoding.includes('gzip')
        ? 'Gzip'
        : encoding.includes('deflate')
          ? 'Deflate'
          : null
    // Some servers compress even when identity is requested; the decoded
    // size of that response is the true uncompressed size either way.
    const uncompressedBytes = Math.max(identity.decodedBytes, compressed.decodedBytes)
    const compressedBytes = compressed.rawBytes
    const savingPercent =
      format && uncompressedBytes > 0
        ? Math.round((1 - compressedBytes / uncompressedBytes) * 1000) / 10
        : null
    return NextResponse.json({
      finalUrl: compressed.finalUrl,
      status: compressed.status,
      contentType: compressed.headers['content-type'] || null,
      format,
      contentEncoding: compressed.headers['content-encoding'] || null,
      vary: compressed.headers['vary'] || null,
      uncompressedBytes,
      compressedBytes,
      savingPercent,
      truncated: identity.truncated || compressed.truncated,
      redirectChain: compressed.redirectChain,
    })
  } catch (err) {
    const { error, status } = errorResponse(err)
    return NextResponse.json({ error }, { status })
  }
}
