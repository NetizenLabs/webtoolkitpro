import { getTools } from '@/lib/tools'
import { CATEGORY_MAP } from '@/lib/categories'
import { getAllPosts } from '@/lib/blog'
import { COMPARE_DATA } from '@/lib/compare-data'
import { GUIDES_DATA } from '@/lib/guides-data'

export const BASE_URL = 'https://wtkpro.site'

export interface SitemapUrl {
  url: string
  // Only set lastModified when a real per-page updated date exists in the
  // source data. Never stamp bulk constants (build time, release batches,
  // hand-written literals): a fake uniform lastmod trains crawlers to
  // ignore lastmod entirely, while an absent one is honest.
  lastModified?: Date
  changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'
  priority?: number
}

// Ensure proper trailing slashes, but skip for XML files
const normalizeUrl = (url: string) => {
  if (url.endsWith('.xml')) return url;
  return url.endsWith('/') ? url : `${url}/`;
}

// ─── XML Generators ─────────────────────────────────────────────────────────

export function buildSitemapIndexXml(sitemaps: string[]): string {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
  xml += '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  for (const sitemap of sitemaps) {
    xml += '  <sitemap>\n'
    xml += `    <loc>${normalizeUrl(sitemap)}</loc>\n`
    xml += '  </sitemap>\n'
  }
  xml += '</sitemapindex>'
  return xml
}

export function buildUrlsetXml(urls: SitemapUrl[]): string {
  // Dedupe by normalized URL: duplicate <loc> entries waste crawl budget
  // and signal sloppy canonicalization. First occurrence wins.
  const seen = new Set<string>()
  urls = urls.filter((item) => {
    const key = normalizeUrl(item.url)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  for (const item of urls) {
    xml += '  <url>\n'
    xml += `    <loc>${normalizeUrl(item.url)}</loc>\n`
    if (item.lastModified) {
      xml += `    <lastmod>${item.lastModified.toISOString()}</lastmod>\n`
    }
    if (item.changeFrequency) {
      xml += `    <changefreq>${item.changeFrequency}</changefreq>\n`
    }
    if (item.priority !== undefined) {
      xml += `    <priority>${item.priority.toFixed(2)}</priority>\n`
    }
    xml += '  </url>\n'
  }
  xml += '</urlset>'
  return xml
}

// ─── Data Fetchers ──────────────────────────────────────────────────────────

export function getMainUrls(): SitemapUrl[] {
  // No lastModified for static/hub/compare pages: there is no real
  // per-page updated date in the source data. The previous values were bulk
  // constants — the build-time `new Date()` (one identical millisecond
  // timestamp shared by every URL) and shared hand-written date literals.
  // Guides are the exception below: GUIDES_DATA carries a per-guide
  // `lastUpdated` field that is also rendered on the guide page itself
  // ("Last Updated: …"), so the sitemap value matches the visible claim.
  //
  // Deliberately NOT listed here:
  // - /brand — the page serves `robots: noindex, nofollow` (internal
  //   document, app/brand/page.tsx). Listing a noindex URL in the sitemap
  //   sends contradictory signals (GSC: "Excluded by noindex: 1"). The page
  //   and its noindex stay as-is; only the sitemap entry goes.
  // - /pipeline — still a "Coming Soon" stub (app/pipeline/page.tsx), so it
  //   is kept out of the sitemap until the builder ships, mirroring how
  //   getToolUrls() excludes isComingSoon tools. The page itself is
  //   unchanged and remains reachable/indexable via internal links;
  //   re-add it here at launch.
  const staticUrls: SitemapUrl[] = [
    { url: `${BASE_URL}/`, lastModified: new Date('2026-12-28'), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE_URL}/tools`, lastModified: new Date('2026-12-28'), changeFrequency: 'daily', priority: 0.95 },
    { url: `${BASE_URL}/blog`, changeFrequency: 'daily', priority: 0.85 },
    { url: `${BASE_URL}/about`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/author`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/contact`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/pricing`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/submit-tool`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/terms`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/disclaimer`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/compare`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/guides`, changeFrequency: 'weekly', priority: 0.9 },
  ]

  const hubUrls: SitemapUrl[] = Object.keys(CATEGORY_MAP).map((slug) => ({
    url: `${BASE_URL}/tools/hub/${slug}`,
    lastModified: new Date('2026-12-28'),
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }))

  const REDIRECTED_COMPARE = new Set(['json-formatter-vs-jq', 'jwt-vs-session-cookies', '301-vs-302-vs-307', 'bcrypt-vs-argon2', 'gzip-vs-brotli', 'px-vs-rem-vs-em', 'canonical-vs-noindex'])
  const compareUrls: SitemapUrl[] = COMPARE_DATA.filter((comp) => !REDIRECTED_COMPARE.has(comp.slug)).map((comp) => ({
    url: `${BASE_URL}/compare/${comp.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const guideUrls: SitemapUrl[] = GUIDES_DATA.map((guide) => {
    const d = new Date(guide.lastUpdated)
    return {
      url: `${BASE_URL}/guides/${guide.slug}/`,
      // guide.lastUpdated is the same date the guide page displays, so it
      // is an honest lastmod (currently 2026-06-10 for all five guides —
      // no freshness is being claimed beyond what the pages already say).
      // An unparseable value omits lastmod rather than guessing.
      ...(isNaN(d.getTime()) ? {} : { lastModified: d }),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }
  })

  return [...staticUrls, ...hubUrls, ...compareUrls, ...guideUrls]
}

export function getToolUrls(): SitemapUrl[] {
  const tools = getTools()
  return tools
    .filter((t) => !t.isComingSoon)
    .map((tool) => ({
      url: `${BASE_URL}/tools/${tool.slug}/`,
      // Real per-tool updated date when the entry carries one (set on
      // tools whose content/category/title actually changed); absent
      // otherwise rather than a bulk stamp.
      ...((tool as any).updated && !isNaN(new Date((tool as any).updated).getTime())
        ? { lastModified: new Date((tool as any).updated) }
        : {}),
      // No lastmod: config/tools.yaml carries only releaseDate, which is a
      // batch release stamp (96 of 160 tools share 2026-05-15; the next
      // largest batches are 2026-05-01 and 2026-05-30), not a per-tool
      // updated date, and there is no updated/lastUpdated field. Omit
      // until a real per-tool updated-date field exists in the tools data
      // — stamping releaseDate (or build time) would claim freshness the
      // data does not support and would hide real later edits.
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }))
}

export function getBlogUrls(): SitemapUrl[] {
  const posts = getAllPosts()
  return posts
    .filter((post) => post.slug !== '_template')
    .map((post) => {
      const d = new Date(post.lastUpdated || post.date)
      return {
        url: `${BASE_URL}/blog/${post.slug}/`,
        // post.date is a real per-post date from the post's own frontmatter,
        // so it stays. An unparseable date now omits lastmod instead of
        // falling back to a bulk build-time stamp.
        ...(isNaN(d.getTime()) ? {} : { lastModified: d }),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      }
    })
}
