/**
 * Small regex-based HTML signal extraction for the checker tools.
 * Deliberately dependency-free: these tools audit the raw HTML a server
 * returns (what crawlers see first), not a rendered DOM.
 */

export function decodeEntities(text: string): string {
  return text
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&apos;/gi, "'")
    .replace(/&nbsp;/gi, ' ')
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
}

function attr(tag: string, name: string): string | null {
  const match = tag.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'))
  if (!match) return null
  return decodeEntities(match[1] ?? match[2] ?? match[3] ?? '')
}

export interface PageSignals {
  title: string | null
  metaDescription: string | null
  canonical: string | null
  robotsMeta: string | null
  viewport: boolean
  lang: string | null
  h1Count: number
  h1Texts: string[]
  h2Count: number
  imageCount: number
  imagesMissingAlt: number
  wordCount: number
  hasOgTitle: boolean
  hasTwitterCard: boolean
  hasJsonLd: boolean
  favicon: boolean
}

export function pageSignals(html: string): PageSignals {
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]
  let metaDescription: string | null = null
  let robotsMeta: string | null = null
  let viewport = false
  let hasOgTitle = false
  let hasTwitterCard = false
  for (const tag of html.match(/<meta\b[^>]*>/gi) || []) {
    const name = (attr(tag, 'name') || '').toLowerCase()
    const property = (attr(tag, 'property') || '').toLowerCase()
    if (name === 'description') metaDescription = attr(tag, 'content')
    if (name === 'robots') robotsMeta = attr(tag, 'content')
    if (name === 'viewport') viewport = true
    if (property === 'og:title') hasOgTitle = true
    if (name === 'twitter:card') hasTwitterCard = true
  }
  let canonical: string | null = null
  let favicon = false
  for (const tag of html.match(/<link\b[^>]*>/gi) || []) {
    const rel = (attr(tag, 'rel') || '').toLowerCase()
    if (rel.split(/\s+/).includes('canonical')) canonical = attr(tag, 'href')
    if (rel.includes('icon')) favicon = true
  }
  const h1Texts = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) =>
    decodeEntities(m[1].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim(),
  )
  const images = html.match(/<img\b[^>]*>/gi) || []
  const text = decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' '),
  )
  return {
    title: title ? decodeEntities(title).replace(/\s+/g, ' ').trim() : null,
    metaDescription,
    canonical,
    robotsMeta,
    viewport,
    lang: html.match(/<html\b[^>]*\blang\s*=\s*["']?([\w-]+)/i)?.[1] || null,
    h1Count: h1Texts.length,
    h1Texts: h1Texts.slice(0, 5),
    h2Count: (html.match(/<h2\b/gi) || []).length,
    imageCount: images.length,
    imagesMissingAlt: images.filter((tag) => attr(tag, 'alt') === null).length,
    wordCount: text.split(/\s+/).filter(Boolean).length,
    hasOgTitle,
    hasTwitterCard,
    hasJsonLd: /<script\b[^>]*type\s*=\s*["']application\/ld\+json["']/i.test(html),
    favicon,
  }
}

export interface PageLink {
  url: string
  internal: boolean
  anchorText: string
}

/** Absolute http(s) links from <a href>, deduplicated, fragments stripped. */
export function extractLinks(html: string, baseUrl: string): PageLink[] {
  const base = new URL(baseUrl)
  const seen = new Map<string, PageLink>()
  for (const match of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const href = attr(`<a${match[1]}>`, 'href')
    if (!href || /^(mailto:|tel:|javascript:|data:|#)/i.test(href.trim())) continue
    let resolved: URL
    try {
      resolved = new URL(href, base)
    } catch {
      continue
    }
    if (resolved.protocol !== 'http:' && resolved.protocol !== 'https:') continue
    resolved.hash = ''
    const key = resolved.toString()
    if (!seen.has(key)) {
      seen.set(key, {
        url: key,
        internal: resolved.hostname === base.hostname,
        anchorText: decodeEntities(match[2].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim().slice(0, 80),
      })
    }
  }
  return [...seen.values()]
}

export interface ScriptInfo {
  src: string | null
  inlineBytes: number
  async: boolean
  defer: boolean
  module: boolean
  type: string | null
  thirdParty: boolean
}

export function extractScripts(html: string, baseUrl: string): ScriptInfo[] {
  const base = new URL(baseUrl)
  const scripts: ScriptInfo[] = []
  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const tag = `<script${match[1]}>`
    const srcRaw = attr(tag, 'src')
    const type = attr(tag, 'type')
    let src: string | null = null
    let thirdParty = false
    if (srcRaw) {
      try {
        const resolved = new URL(srcRaw, base)
        src = resolved.toString()
        thirdParty = resolved.hostname !== base.hostname
      } catch {
        src = srcRaw
      }
    }
    scripts.push({
      src,
      inlineBytes: src ? 0 : Buffer.byteLength(match[2]),
      async: /\basync\b/i.test(match[1]),
      defer: /\bdefer\b/i.test(match[1]),
      module: (type || '').toLowerCase() === 'module',
      type,
      thirdParty,
    })
  }
  return scripts
}
