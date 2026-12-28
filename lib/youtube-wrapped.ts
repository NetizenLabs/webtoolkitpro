/**
 * YouTube Wrapped — public channel stats, no OAuth.
 *
 * Two modes:
 *  1. `youtube-api`  — when YOUTUBE_API_KEY is set. YouTube Data API v3,
 *     quota-cheap: channels.list (1 unit) + playlistItems.list on the uploads
 *     playlist (1 unit) + videos.list for those IDs (1 unit). No search.list.
 *  2. `public-page`  — no key. Parses the public channel page (canonical ID,
 *     og:title / og:image, header metadata rows, video lockups) plus the
 *     channel RSS feed for recent uploads. Counts shown abbreviated on the
 *     page (e.g. "533M") are exposed as text; the numeric twin is the parsed
 *     approximation of that displayed text, never an invented exact figure.
 *
 * Nothing here fabricates numbers: anything not present upstream is null.
 */

export type YoutubeWrappedSource = 'youtube-api' | 'public-page'

export interface WrappedVideo {
  id: string
  title: string
  views: number | null
  viewsText: string | null
  publishedAt: string | null
  thumbnail: string | null
}

export interface YoutubeWrappedResponse {
  source: YoutubeWrappedSource
  channel: {
    id: string
    title: string
    handle: string | null
    avatar: string | null
    subscribers: number | null
    subscribersText: string | null
    views: number | null
    viewsText: string | null
    videos: number | null
    videosText: string | null
    createdAt: string | null
    country: string | null
  }
  topVideo: WrappedVideo | null
  recentVideos: WrappedVideo[]
  archetype: { name: string; tagline: string }
  generatedAt: string
}

export type ParsedChannelInput =
  | { kind: 'handle'; handle: string } // handle includes the leading '@'
  | { kind: 'channelId'; channelId: string }
  | { kind: 'invalid'; error: string }

export class YoutubeWrappedError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.name = 'YoutubeWrappedError'
    this.status = status
  }
}

/* ------------------------------------------------------------------ */
/* Input parsing / validation (SSRF-safe: we only ever fetch fixed     */
/* youtube.com / googleapis.com URLs built from validated parts).     */
/* ------------------------------------------------------------------ */

const CHANNEL_ID_RE = /^UC[A-Za-z0-9_-]{22}$/
const HANDLE_RE = /^@[A-Za-z0-9._-]{3,30}$/
const BARE_HANDLE_RE = /^[A-Za-z0-9._-]{3,30}$/
const YOUTUBE_HOSTS = new Set(['youtube.com', 'www.youtube.com', 'm.youtube.com'])

export function parseChannelInput(raw: string | null | undefined): ParsedChannelInput {
  if (raw == null) return { kind: 'invalid', error: 'Missing "channel" parameter.' }
  const input = raw.trim()
  if (!input) return { kind: 'invalid', error: 'Missing "channel" parameter.' }
  if (input.length > 500 || /[\s\x00-\x1f\x7f]/.test(input)) {
    return { kind: 'invalid', error: 'Invalid channel input.' }
  }

  // Bare channel ID.
  if (CHANNEL_ID_RE.test(input)) return { kind: 'channelId', channelId: input }

  // @handle.
  if (input.startsWith('@')) {
    if (HANDLE_RE.test(input)) return { kind: 'handle', handle: input }
    return {
      kind: 'invalid',
      error: 'Invalid handle. Handles look like @YourChannel (3–30 letters, numbers, dots, underscores or hyphens).',
    }
  }

  // URL (scheme optional for youtube.com/... pasted without https://).
  const looksLikeUrl =
    /^https?:\/\//i.test(input) || /^(www\.|m\.)?youtube\.com\//i.test(input)
  if (looksLikeUrl) {
    let url: URL
    try {
      url = new URL(/^https?:\/\//i.test(input) ? input : `https://${input}`)
    } catch {
      return { kind: 'invalid', error: 'That does not look like a valid YouTube channel URL.' }
    }
    if (
      (url.protocol !== 'https:' && url.protocol !== 'http:') ||
      !YOUTUBE_HOSTS.has(url.hostname.toLowerCase()) ||
      url.username ||
      url.password
    ) {
      return { kind: 'invalid', error: 'Only youtube.com channel URLs are supported.' }
    }
    const segments = url.pathname.split('/').filter(Boolean).map(safeDecode)
    const [first, second] = segments
    if (first && first.startsWith('@')) {
      if (HANDLE_RE.test(first)) return { kind: 'handle', handle: first }
      return { kind: 'invalid', error: 'Invalid handle in that URL.' }
    }
    if (first === 'channel' && second) {
      if (CHANNEL_ID_RE.test(second)) return { kind: 'channelId', channelId: second }
      return { kind: 'invalid', error: 'Invalid channel ID in that URL (expected UC…).' }
    }
    if (first === 'c' || first === 'user') {
      return {
        kind: 'invalid',
        error:
          'Legacy /c/ and /user/ URLs are not supported. Use the channel’s @handle, its UC… channel ID, or a youtube.com/@handle URL.',
      }
    }
    return {
      kind: 'invalid',
      error: 'That URL is not a channel page. Use a youtube.com/@handle or youtube.com/channel/UC… URL.',
    }
  }

  // Looks like a truncated/mistyped channel ID rather than a handle.
  if (/^UC[A-Za-z0-9_-]{6,}$/.test(input)) {
    return {
      kind: 'invalid',
      error: 'That looks like an incomplete channel ID. Channel IDs are 24 characters starting with UC — or use the @handle instead.',
    }
  }

  // Bare handle without the @ (what people often type).
  if (BARE_HANDLE_RE.test(input) && !input.includes('.com')) {
    return { kind: 'handle', handle: `@${input}` }
  }

  return {
    kind: 'invalid',
    error: 'Enter a channel @handle, a UC… channel ID, or a youtube.com channel URL.',
  }
}

function safeDecode(s: string): string {
  try {
    return decodeURIComponent(s)
  } catch {
    return s
  }
}

/* ------------------------------------------------------------------ */
/* Count formatting / parsing                                          */
/* ------------------------------------------------------------------ */

/** 533000000 -> "533M", 1234 -> "1.2K". Display text only. */
export function formatCount(n: number | null | undefined): string | null {
  if (n == null || !Number.isFinite(n)) return null
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(n)
}

/**
 * Parse a count as displayed by YouTube: "533M", "1.2K", "1,234", "No views".
 * Returns the numeric value of the displayed text (approximate when the
 * display was abbreviated) or null when unparseable.
 */
export function parseDisplayedCount(text: string | null | undefined): number | null {
  if (!text) return null
  const t = text.trim().replace(/,/g, '')
  if (/^no views$/i.test(t)) return 0
  const m = t.match(/^(\d+(?:\.\d+)?)\s*([KMB])?$/i)
  if (!m) return null
  const mult = m[2] ? { K: 1e3, M: 1e6, B: 1e9 }[m[2].toUpperCase() as 'K' | 'M' | 'B'] : 1
  return Math.round(parseFloat(m[1]) * mult)
}

/* ------------------------------------------------------------------ */
/* Archetype — deterministic, from public stats only                   */
/* ------------------------------------------------------------------ */

export function computeArchetype(stats: {
  subscribers: number | null
  videos: number | null
  views: number | null
  topVideoViews: number | null
}): { name: string; tagline: string } {
  const subs = stats.subscribers
  const videos = stats.videos
  const views = stats.views
  const top = stats.topVideoViews
  const avgViews = views != null && videos != null && videos > 0 ? views / videos : null
  const topShare = views != null && views > 0 && top != null ? top / views : null

  if (subs == null && videos == null && views == null && top == null) {
    return {
      name: 'Mystery Channel',
      tagline: 'Not enough public stats to call it — this one keeps its cards close.',
    }
  }
  if (
    subs != null &&
    subs >= 10_000_000 &&
    (videos == null || videos === 0 || subs / videos >= 50_000)
  ) {
    return {
      name: 'Viral Comet',
      tagline: 'A huge audience built on a short upload list — every post is an event.',
    }
  }
  if (videos != null && videos >= 1000) {
    return {
      name: 'Archive Giant',
      tagline: 'A library, not a channel. The back catalogue does the talking.',
    }
  }
  if (topShare != null && topShare >= 0.4) {
    return {
      name: 'Lightning Strike',
      tagline: 'One video carries a serious share of the channel’s total views.',
    }
  }
  if (subs != null && subs < 50_000 && top != null && top >= Math.max(10 * subs, 100_000)) {
    return {
      name: 'Rising Spark',
      tagline: 'A video has already travelled far beyond the subscriber count.',
    }
  }
  if (avgViews != null && subs != null && subs >= 100_000 && avgViews >= subs * 0.5) {
    return {
      name: 'Crowd Magnet',
      tagline: 'The average upload pulls views on the scale of the whole audience.',
    }
  }
  if (videos != null && videos >= 300 && subs != null && subs >= 50_000) {
    return {
      name: 'Niche Authority',
      tagline: 'Deep catalogue, loyal audience — the go-to shelf for its topic.',
    }
  }
  if (videos != null && videos >= 100) {
    return {
      name: 'Steady Builder',
      tagline: 'Upload after upload, compounding. Consistency is the strategy.',
    }
  }
  if (subs != null && subs >= 1_000_000) {
    return {
      name: 'Viral Comet',
      tagline: 'A seven-figure audience — the channel is the destination.',
    }
  }
  return {
    name: 'Rising Spark',
    tagline: 'Early days, real signal. The next upload could be the one.',
  }
}

/* ------------------------------------------------------------------ */
/* Entry point                                                         */
/* ------------------------------------------------------------------ */

type FetchFn = typeof fetch

export async function getYoutubeWrapped(
  parsed: Exclude<ParsedChannelInput, { kind: 'invalid' }>,
  opts: { apiKey?: string | null; fetchFn?: FetchFn } = {},
): Promise<YoutubeWrappedResponse> {
  const apiKey = opts.apiKey !== undefined ? opts.apiKey : process.env.YOUTUBE_API_KEY
  const fetchFn = opts.fetchFn ?? fetch
  if (apiKey) return fetchViaApi(parsed, apiKey, fetchFn)
  return fetchViaPublicPage(parsed, fetchFn)
}

function finish(
  source: YoutubeWrappedSource,
  channel: YoutubeWrappedResponse['channel'],
  topVideo: WrappedVideo | null,
  recentVideos: WrappedVideo[],
): YoutubeWrappedResponse {
  return {
    source,
    channel,
    topVideo,
    recentVideos,
    archetype: computeArchetype({
      subscribers: channel.subscribers,
      videos: channel.videos,
      views: channel.views,
      topVideoViews: topVideo?.views ?? null,
    }),
    generatedAt: new Date().toISOString(),
  }
}

async function fetchWithTimeout(fetchFn: FetchFn, url: string, init: RequestInit = {}): Promise<Response> {
  try {
    return await fetchFn(url, { ...init, signal: AbortSignal.timeout(10_000) })
  } catch {
    throw new YoutubeWrappedError(502, 'Could not reach YouTube. Please try again shortly.')
  }
}

/* ------------------------------------------------------------------ */
/* Mode 1: YouTube Data API v3                                         */
/* ------------------------------------------------------------------ */

async function apiGet(fetchFn: FetchFn, path: string, params: Record<string, string>, apiKey: string): Promise<any> {
  const url = new URL(`https://www.googleapis.com/youtube/v3/${path}`)
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v)
  url.searchParams.set('key', apiKey)
  const res = await fetchWithTimeout(fetchFn, url.toString(), {
    headers: { Accept: 'application/json' },
  })
  if (!res.ok) {
    // Never echo the request URL (it carries the API key) or upstream body.
    throw new YoutubeWrappedError(502, `YouTube API request failed (${res.status}). Please try again later.`)
  }
  try {
    return await res.json()
  } catch {
    throw new YoutubeWrappedError(502, 'YouTube API returned an unreadable response.')
  }
}

function toNumber(v: unknown): number | null {
  if (typeof v !== 'string' && typeof v !== 'number') return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}

function pickThumbnail(thumbnails: any): string | null {
  if (!thumbnails || typeof thumbnails !== 'object') return null
  for (const size of ['maxres', 'standard', 'high', 'medium', 'default']) {
    const url = thumbnails[size]?.url
    if (typeof url === 'string' && url) return url
  }
  return null
}

async function fetchViaApi(
  parsed: Exclude<ParsedChannelInput, { kind: 'invalid' }>,
  apiKey: string,
  fetchFn: FetchFn,
): Promise<YoutubeWrappedResponse> {
  const channelParams: Record<string, string> = {
    part: 'snippet,statistics,contentDetails',
  }
  if (parsed.kind === 'handle') channelParams.forHandle = parsed.handle
  else channelParams.id = parsed.channelId

  const channelData = await apiGet(fetchFn, 'channels', channelParams, apiKey)
  const item = Array.isArray(channelData?.items) ? channelData.items[0] : undefined
  if (!item?.id) {
    throw new YoutubeWrappedError(404, 'Channel not found. Check the @handle or channel ID and try again.')
  }

  const snippet = item.snippet ?? {}
  const statistics = item.statistics ?? {}
  const hiddenSubs = statistics.hiddenSubscriberCount === true
  const subscribers = hiddenSubs ? null : toNumber(statistics.subscriberCount)
  const views = toNumber(statistics.viewCount)
  const videos = toNumber(statistics.videoCount)

  const channel: YoutubeWrappedResponse['channel'] = {
    id: item.id,
    title: typeof snippet.title === 'string' ? snippet.title : '',
    handle: typeof snippet.customUrl === 'string' && snippet.customUrl ? snippet.customUrl : null,
    avatar: pickThumbnail(snippet.thumbnails),
    subscribers,
    subscribersText: hiddenSubs ? 'Hidden' : formatCount(subscribers),
    views,
    viewsText: formatCount(views),
    videos,
    videosText: formatCount(videos),
    createdAt: typeof snippet.publishedAt === 'string' ? snippet.publishedAt : null,
    country: typeof snippet.country === 'string' && snippet.country ? snippet.country : null,
  }

  // Latest 50 uploads via the uploads playlist (1 unit), then one
  // videos.list for their stats (1 unit). Top video = most-viewed of those.
  let recentVideos: WrappedVideo[] = []
  let topVideo: WrappedVideo | null = null
  const uploadsPlaylist = item.contentDetails?.relatedPlaylists?.uploads
  if (typeof uploadsPlaylist === 'string' && uploadsPlaylist) {
    const playlistData = await apiGet(
      fetchFn,
      'playlistItems',
      { part: 'snippet,contentDetails', playlistId: uploadsPlaylist, maxResults: '50' },
      apiKey,
    )
    const ids: string[] = []
    for (const entry of Array.isArray(playlistData?.items) ? playlistData.items : []) {
      const vid = entry?.contentDetails?.videoId ?? entry?.snippet?.resourceId?.videoId
      if (typeof vid === 'string' && /^[A-Za-z0-9_-]{11}$/.test(vid) && !ids.includes(vid)) ids.push(vid)
    }
    if (ids.length > 0) {
      const videosData = await apiGet(
        fetchFn,
        'videos',
        { part: 'snippet,statistics', id: ids.join(',') },
        apiKey,
      )
      const wrapped: WrappedVideo[] = (Array.isArray(videosData?.items) ? videosData.items : []).map(
        (v: any): WrappedVideo => {
          const vViews = toNumber(v?.statistics?.viewCount)
          return {
            id: v.id,
            title: typeof v?.snippet?.title === 'string' ? v.snippet.title : '',
            views: vViews,
            viewsText: formatCount(vViews),
            publishedAt: typeof v?.snippet?.publishedAt === 'string' ? v.snippet.publishedAt : null,
            thumbnail: pickThumbnail(v?.snippet?.thumbnails),
          }
        },
      )
      wrapped.sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''))
      recentVideos = wrapped.slice(0, 12)
      const byViews = wrapped.filter((v) => v.views != null)
      if (byViews.length > 0) {
        topVideo = byViews.reduce((best, v) => ((v.views ?? 0) > (best.views ?? 0) ? v : best))
      }
    }
  }

  return finish('youtube-api', channel, topVideo, recentVideos)
}

/* ------------------------------------------------------------------ */
/* Mode 2: public page + RSS (no API key)                              */
/* ------------------------------------------------------------------ */

const BROWSER_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36'

async function fetchViaPublicPage(
  parsed: Exclude<ParsedChannelInput, { kind: 'invalid' }>,
  fetchFn: FetchFn,
): Promise<YoutubeWrappedResponse> {
  const path = parsed.kind === 'handle' ? `/${parsed.handle}` : `/channel/${parsed.channelId}`
  const pageUrl = `https://www.youtube.com${path}?hl=en&gl=US`
  const res = await fetchWithTimeout(fetchFn, pageUrl, {
    headers: {
      'User-Agent': BROWSER_UA,
      'Accept-Language': 'en-US,en;q=0.9',
      Cookie: 'CONSENT=YES+1; SOCS=CAI',
    },
    redirect: 'follow',
  })
  if (res.status === 404) {
    throw new YoutubeWrappedError(404, 'Channel not found. Check the @handle or channel ID and try again.')
  }
  if (!res.ok) {
    throw new YoutubeWrappedError(502, `YouTube page request failed (${res.status}). Please try again later.`)
  }
  // Refuse to parse anything we were redirected to off youtube.com
  // (e.g. a consent wall) — its content is not channel data.
  try {
    const finalHost = new URL(res.url).hostname.toLowerCase()
    if (res.url && !YOUTUBE_HOSTS.has(finalHost)) {
      throw new YoutubeWrappedError(502, 'YouTube redirected to a consent or sign-in page; channel data is unavailable right now.')
    }
  } catch (e) {
    if (e instanceof YoutubeWrappedError) throw e
    // Unparseable res.url (mocked fetch in tests): fall through to parsing.
  }
  const html = await res.text()
  const page = parsePublicChannelPage(html, parsed)
  if (!page) {
    if (/this channel does not exist/i.test(html)) {
      throw new YoutubeWrappedError(404, 'Channel not found. Check the @handle or channel ID and try again.')
    }
    throw new YoutubeWrappedError(502, 'Could not read that channel page. Please try again later.')
  }

  // Recent uploads from the public RSS feed (exact view counts included).
  let recentVideos: WrappedVideo[] = []
  try {
    const rssRes = await fetchWithTimeout(
      fetchFn,
      `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(page.channel.id)}`,
      { headers: { 'User-Agent': BROWSER_UA, Accept: 'application/atom+xml, application/xml' } },
    )
    if (rssRes.ok) recentVideos = parseRssFeed(await rssRes.text()).slice(0, 12)
  } catch {
    recentVideos = [] // RSS is best-effort; page lockups below are the fallback.
  }

  // Enrich recent videos with view text seen on the page, and pick the
  // most-viewed video visible on the channel home page as the top video.
  const lockupById = new Map(page.videos.map((v) => [v.id, v]))
  recentVideos = recentVideos.map((v) => {
    const lockup = lockupById.get(v.id)
    if (!lockup) return v
    return {
      ...v,
      views: v.views ?? lockup.views,
      viewsText: v.viewsText ?? lockup.viewsText,
      thumbnail: v.thumbnail ?? lockup.thumbnail,
    }
  })
  if (recentVideos.length === 0) recentVideos = page.videos.slice(0, 12)

  const withViews = [...page.videos, ...recentVideos].filter((v) => v.views != null)
  const topVideo =
    withViews.length > 0
      ? withViews.reduce((best, v) => ((v.views ?? 0) > (best.views ?? 0) ? v : best))
      : null

  return finish('public-page', page.channel, topVideo, recentVideos)
}

export interface ParsedPublicPage {
  channel: YoutubeWrappedResponse['channel']
  videos: WrappedVideo[]
}

/** Parse a youtube.com channel home page. Exported for tests. */
export function parsePublicChannelPage(
  html: string,
  parsed: Exclude<ParsedChannelInput, { kind: 'invalid' }>,
): ParsedPublicPage | null {
  const channelId =
    matchGroup(html, /<link[^>]+rel="canonical"[^>]+href="https:\/\/(?:www\.)?youtube\.com\/channel\/(UC[A-Za-z0-9_-]{22})"/) ??
    matchGroup(html, /"externalId"\s*:\s*"(UC[A-Za-z0-9_-]{22})"/) ??
    (parsed.kind === 'channelId' ? parsed.channelId : null)
  if (!channelId || !CHANNEL_ID_RE.test(channelId)) return null

  const ogTitle = metaContent(html, 'og:title')
  const titleTag = matchGroup(html, /<title>([^<]+)<\/title>/)
  const title =
    decodeHtmlEntities(ogTitle ?? '') ||
    decodeHtmlEntities((titleTag ?? '').replace(/\s*-\s*YouTube\s*$/, '')) ||
    ''
  if (!title) return null

  const avatar = metaContent(html, 'og:image')
  const data = extractYtInitialData(html)

  let handle: string | null = parsed.kind === 'handle' ? parsed.handle : null
  let subscribersText: string | null = null
  let videosText: string | null = null
  let videos: WrappedVideo[] = []

  if (data) {
    const header = findHeaderMetadata(data, handle)
    if (header) {
      handle = header.handle ?? handle
      subscribersText = header.subscribersText
      videosText = header.videosText
    }
    videos = collectPageVideos(data)
  }
  if (!handle) {
    const canonicalBase = matchGroup(html, /"canonicalBaseUrl"\s*:\s*"\/(@[A-Za-z0-9._-]{3,30})"/)
    if (canonicalBase) handle = canonicalBase
  }
  // Regex fallbacks if the embedded JSON shape changes. Counts on the page
  // are abbreviated ("533M subscribers", "1K videos"); when the JSON runs are
  // flattened they can run together ("533M1K"), so anchor on the words.
  if (!subscribersText) {
    subscribersText = matchGroup(html, /([\d][\d.,]*\s*[KMB]?)\s+subscribers/i)?.replace(/\s+/g, '') ?? null
  }
  if (!videosText) {
    videosText = matchGroup(html, /([\d][\d.,]*\s*[KMB]?)\s+videos/i)?.replace(/\s+/g, '') ?? null
  }

  return {
    channel: {
      id: channelId,
      title,
      handle,
      avatar: avatar ? decodeHtmlEntities(avatar) : null,
      subscribers: parseDisplayedCount(subscribersText),
      subscribersText,
      views: null, // total channel views are not shown on the public page
      viewsText: null,
      videos: parseDisplayedCount(videosText),
      videosText,
      createdAt: null,
      country: null,
    },
    videos,
  }
}

/** Parse the channel RSS (Atom) feed. Exported for tests. */
export function parseRssFeed(xml: string): WrappedVideo[] {
  const out: WrappedVideo[] = []
  for (const entry of xml.split(/<entry>/).slice(1)) {
    const id = matchGroup(entry, /<yt:videoId>([A-Za-z0-9_-]{11})<\/yt:videoId>/)
    if (!id) continue
    const title = decodeHtmlEntities(matchGroup(entry, /<title>([\s\S]*?)<\/title>/) ?? '')
    const published = matchGroup(entry, /<published>([^<]+)<\/published>/)
    const thumbnail = matchGroup(entry, /<media:thumbnail[^>]+url="([^"]+)"/)
    const viewsAttr = matchGroup(entry, /<media:statistics[^>]+views="(\d+)"/)
    const views = viewsAttr != null ? toNumber(viewsAttr) : null
    out.push({
      id,
      title,
      views,
      viewsText: formatCount(views),
      publishedAt: published ?? null,
      thumbnail: thumbnail ? decodeHtmlEntities(thumbnail) : null,
    })
  }
  return out
}

/* ------------------------- page internals ------------------------- */

function matchGroup(text: string, re: RegExp): string | null {
  const m = text.match(re)
  return m ? m[1] : null
}

function metaContent(html: string, property: string): string | null {
  const re = new RegExp(
    `<meta[^>]+property="${property}"[^>]+content="([^"]*)"|<meta[^>]+content="([^"]*)"[^>]+property="${property}"`,
  )
  const m = html.match(re)
  return m ? (m[1] ?? m[2] ?? null) : null
}

export function decodeHtmlEntities(s: string): string {
  return s
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&amp;/g, '&')
}

/** Extract and JSON.parse `var ytInitialData = {...}` (brace-balanced). */
function extractYtInitialData(html: string): unknown | null {
  const marker = html.indexOf('ytInitialData')
  if (marker === -1) return null
  const start = html.indexOf('{', marker)
  if (start === -1) return null
  let depth = 0
  let inString = false
  let escaped = false
  for (let i = start; i < html.length; i++) {
    const ch = html[i]
    if (inString) {
      if (escaped) escaped = false
      else if (ch === '\\') escaped = true
      else if (ch === '"') inString = false
      continue
    }
    if (ch === '"') inString = true
    else if (ch === '{') depth++
    else if (ch === '}') {
      depth--
      if (depth === 0) {
        try {
          return JSON.parse(html.slice(start, i + 1))
        } catch {
          return null
        }
      }
    }
  }
  return null
}

/** Depth-first walk over parsed JSON, with a node budget. */
function walk(node: unknown, visit: (obj: Record<string, any>) => void, budget = { left: 300_000 }): void {
  if (budget.left-- <= 0 || node == null || typeof node !== 'object') return
  if (Array.isArray(node)) {
    for (const child of node) walk(child, visit, budget)
    return
  }
  const obj = node as Record<string, any>
  visit(obj)
  for (const value of Object.values(obj)) walk(value, visit, budget)
}

function partText(part: any): string | null {
  const text = part?.text
  if (!text) return null
  if (typeof text.content === 'string') return text.content
  if (typeof text.simpleText === 'string') return text.simpleText
  if (Array.isArray(text.runs)) return text.runs.map((r: any) => r?.text ?? '').join('')
  return null
}

interface HeaderMetadata {
  handle: string | null
  subscribersText: string | null
  videosText: string | null
}

/**
 * The channel header's metadataRows look like:
 *   [{ metadataParts: [{text:{content:"@handle"}},
 *                      {text:{content:"533M subscribers"}},
 *                      {text:{content:"1K videos"}}] }]
 * Several metadataRows exist on the page; the header's is the last one that
 * carries both an @handle and a subscriber count (preferring a handle match
 * when the requested handle is known).
 */
function findHeaderMetadata(data: unknown, wantedHandle: string | null): HeaderMetadata | null {
  const candidates: HeaderMetadata[] = []
  walk(data, (obj) => {
    if (!Array.isArray(obj.metadataRows)) return
    const parts: string[] = []
    for (const row of obj.metadataRows) {
      for (const part of Array.isArray(row?.metadataParts) ? row.metadataParts : []) {
        const t = partText(part)
        if (t) parts.push(t.trim())
      }
    }
    const handle = parts.find((p) => HANDLE_RE.test(p)) ?? null
    if (!handle) return
    const subsPart = parts.find((p) => /subscribers?$/i.test(p))
    const videosPart = parts.find((p) => /videos?$/i.test(p))
    if (subsPart) {
      candidates.push({
        handle,
        subscribersText: subsPart.replace(/\s*subscribers?$/i, '').trim() || null,
        videosText: videosPart ? videosPart.replace(/\s*videos?$/i, '').trim() || null : null,
      })
      return
    }
    // Current header shape: parts are ["@handle", "533M1K"] — abbreviated
    // subscriber count and video count run together with icon attachments
    // and no words. Split the two counts.
    for (const part of parts) {
      const m = part.match(/^([\d][\d.,]*[KMB])([\d][\d.,]*[KMB]?)$/)
      if (m) {
        candidates.push({ handle, subscribersText: m[1], videosText: m[2] })
        return
      }
      const single = part.match(/^([\d][\d.,]*[KMB])$/)
      if (single && part !== handle) {
        candidates.push({ handle, subscribersText: single[1], videosText: null })
        return
      }
    }
  })
  if (candidates.length === 0) return null
  if (wantedHandle) {
    const match = candidates.filter((c) => c.handle?.toLowerCase() === wantedHandle.toLowerCase())
    if (match.length > 0) return match[match.length - 1]
  }
  return candidates[candidates.length - 1]
}

/** Videos visible on the channel home page (lockupViewModel + legacy renderers). */
function collectPageVideos(data: unknown): WrappedVideo[] {
  const byId = new Map<string, WrappedVideo>()
  const add = (v: WrappedVideo) => {
    if (!/^[A-Za-z0-9_-]{11}$/.test(v.id) || !v.title) return
    const existing = byId.get(v.id)
    if (!existing || (existing.views == null && v.views != null)) byId.set(v.id, v)
  }

  walk(data, (obj) => {
    const lockup = obj.lockupViewModel
    if (lockup && typeof lockup.contentId === 'string') {
      const meta = lockup.metadata?.lockupMetadataViewModel
      const title = meta?.title?.content
      if (typeof title === 'string') {
        const rows = meta?.metadata?.contentMetadataViewModel?.metadataRows
        const parts: string[] = []
        for (const row of Array.isArray(rows) ? rows : []) {
          for (const part of Array.isArray(row?.metadataParts) ? row.metadataParts : []) {
            const t = partText(part)
            if (t) parts.push(t.trim())
          }
        }
        const viewsPart = parts.find((p) => /views?$/i.test(p))
        const viewsText = viewsPart ? viewsPart.replace(/\s*views?$/i, '').trim() : null
        const sources = lockup.contentImage?.thumbnailViewModel?.image?.sources
        const thumbnail =
          Array.isArray(sources) && sources.length > 0
            ? sources.reduce((a: any, b: any) => ((b?.width ?? 0) > (a?.width ?? 0) ? b : a))?.url ?? null
            : null
        add({
          id: lockup.contentId,
          title,
          views: parseDisplayedCount(viewsText),
          viewsText,
          publishedAt: null, // page shows relative age ("3 days ago"), not a date
          thumbnail: typeof thumbnail === 'string' ? thumbnail : null,
        })
      }
      return
    }

    const renderer = obj.videoRenderer ?? obj.gridVideoRenderer
    if (renderer && typeof renderer.videoId === 'string') {
      const title =
        renderer.title?.simpleText ??
        (Array.isArray(renderer.title?.runs)
          ? renderer.title.runs.map((r: any) => r?.text ?? '').join('')
          : null)
      if (typeof title === 'string' && title) {
        const viewTextRaw =
          renderer.viewCountText?.simpleText ??
          (Array.isArray(renderer.viewCountText?.runs)
            ? renderer.viewCountText.runs.map((r: any) => r?.text ?? '').join('')
            : null)
        const viewsText =
          typeof viewTextRaw === 'string' ? viewTextRaw.replace(/\s*views?$/i, '').trim() : null
        const thumbs = renderer.thumbnail?.thumbnails
        const thumbnail =
          Array.isArray(thumbs) && thumbs.length > 0
            ? thumbs.reduce((a: any, b: any) => ((b?.width ?? 0) > (a?.width ?? 0) ? b : a))?.url ?? null
            : null
        add({
          id: renderer.videoId,
          title,
          views: parseDisplayedCount(viewsText),
          viewsText,
          publishedAt: null,
          thumbnail: typeof thumbnail === 'string' ? thumbnail : null,
        })
      }
    }
  })

  return [...byId.values()]
}
