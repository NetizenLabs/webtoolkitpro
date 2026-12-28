'use client'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import {
  AlertCircle,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Eye,
  Flame,
  Globe,
  Loader2,
  Play,
  RotateCcw,
  Share2,
  Sparkles,
  Trophy,
  Users,
  Video,
} from 'lucide-react'
import { toPng } from 'html-to-image'

/**
 * YouTube Wrapped (slug: youtube-wrapped, category: Content Utilities)
 *
 * Data comes from GET /api/youtube-wrapped?channel=<input>. Numbers are
 * rendered exactly as returned (text form preferred, numeric form as a
 * fallback) and missing values show as "—" — nothing is estimated here.
 * Unofficial tool: no YouTube logo or trade dress is used.
 */

const TOOL_URL = 'https://wtkpro.site/tools/youtube-wrapped'
// Placeholder sponsor contact — replace with the real inbox before selling the slot.
const SPONSOR_MAILTO =
  'mailto:sponsor@wtkpro.site?subject=Sponsoring%20the%20YouTube%20Wrapped%20tool'

type WrappedSource = 'youtube-api' | 'public-page'

interface WrappedVideo {
  id: string
  title: string
  views: number | null
  viewsText?: string | null
  publishedAt?: string | null
  thumbnail?: string | null
}

interface WrappedData {
  source: WrappedSource
  channel: {
    id: string
    title: string
    handle?: string | null
    avatar?: string | null
    subscribers: number | null
    subscribersText?: string | null
    views: number | null
    viewsText?: string | null
    videos: number | null
    videosText?: string | null
    createdAt?: string | null
    country?: string | null
  }
  topVideo: WrappedVideo | null
  recentVideos: WrappedVideo[]
  archetype: { name: string; tagline: string } | null
  generatedAt?: string | null
}

const EXAMPLES = ['@MrBeast', '@mkbhd', '@veritasium', '@lofigirl']
const STEP_LABELS = ['Intro', 'Subscribers', 'Views & videos', 'Top video', 'Archetype', 'Share card']
const STEP_GRADIENTS = [
  'from-red-600 via-rose-800 to-zinc-950',
  'from-zinc-950 via-red-950 to-red-700',
  'from-orange-600 via-red-800 to-zinc-950',
  'from-zinc-950 via-zinc-900 to-red-950',
  'from-violet-700 via-fuchsia-800 to-zinc-950',
  'from-zinc-950 via-zinc-900 to-red-950',
]

/* ---------------------------------- helpers --------------------------------- */

function compactNumber(value: number | null | undefined): string {
  if (value == null || !Number.isFinite(value)) return '—'
  return new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(value)
}

function fullNumber(value: number | null | undefined): string | null {
  if (value == null || !Number.isFinite(value)) return null
  return value.toLocaleString('en-US')
}

/** Prefer the API's own text form; fall back to formatting the number. */
function statText(text: string | null | undefined, value: number | null | undefined): string {
  const trimmed = text?.trim()
  if (trimmed) return trimmed
  return compactNumber(value)
}

function formatDate(value: string | null | undefined, withDay = false): string | null {
  if (!value) return null
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return null
  return date.toLocaleDateString('en-US', {
    month: withDay ? 'short' : 'long',
    ...(withDay ? { day: 'numeric' as const } : {}),
    year: 'numeric',
  })
}

function initials(title: string): string {
  const words = title.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return '?'
  return words
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('')
}

async function fetchWrapped(input: string): Promise<WrappedData> {
  const res = await fetch(`/api/youtube-wrapped?channel=${encodeURIComponent(input.trim())}`)
  let data: any = null
  try {
    data = await res.json()
  } catch {
    data = null
  }
  if (!res.ok || !data || data.error) {
    throw new Error(
      (data && typeof data.error === 'string' && data.error) ||
        `Could not load that channel (HTTP ${res.status}). Check the handle or URL and try again.`
    )
  }
  if (!data.channel) throw new Error('The response did not include channel data. Please try again.')
  return data as WrappedData
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Clipboard API can be unavailable (permissions / insecure context).
    try {
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      const ok = document.execCommand('copy')
      document.body.removeChild(textarea)
      return ok
    } catch {
      return false
    }
  }
}

function shareTextFor(data: WrappedData): string {
  const { channel, topVideo, archetype } = data
  const lines = [
    `My YouTube Wrapped: ${channel.title}${channel.handle ? ` (${channel.handle})` : ''}`,
    `${statText(channel.subscribersText, channel.subscribers)} subscribers · ` +
      `${statText(channel.viewsText, channel.views)} total views · ` +
      `${statText(channel.videosText, channel.videos)} videos`,
  ]
  if (topVideo) {
    lines.push(`Top video: "${topVideo.title}" (${statText(topVideo.viewsText, topVideo.views)} views)`)
  }
  if (archetype?.name) lines.push(`Archetype: ${archetype.name}${archetype.tagline ? ` — ${archetype.tagline}` : ''}`)
  lines.push(`Make yours: ${TOOL_URL}`)
  return lines.join('\n')
}

/* --------------------------------- fragments -------------------------------- */

function SourceBadge({ source }: { source: WrappedSource }) {
  const isApi = source === 'youtube-api'
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest ${
        isApi
          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300'
          : 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300'
      }`}
      title={
        isApi
          ? 'Numbers returned by the YouTube Data API.'
          : 'Numbers read from the channel’s public page, so they may be rounded or approximate.'
      }
    >
      <span className={`h-1.5 w-1.5 rounded-full ${isApi ? 'bg-emerald-500' : 'bg-amber-500'}`} />
      {isApi ? 'Live via YouTube API' : 'Public page data — approximate'}
    </span>
  )
}

function ChannelAvatar({
  src,
  title,
  className,
  textClassName,
}: {
  src?: string | null
  title: string
  className: string
  textClassName: string
}) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return (
      <div
        aria-hidden="true"
        className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-rose-800 font-black text-white ${className} ${textClassName}`}
      >
        {initials(title)}
      </div>
    )
  }
  return (
    // Plain <img> (not next/image): the avatar host varies and html-to-image
    // needs a real img node. crossOrigin lets the PNG export embed it when
    // the host sends CORS headers; onError falls back to initials.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={`${title} channel avatar`}
      crossOrigin="anonymous"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`shrink-0 rounded-full object-cover ${className}`}
    />
  )
}

function ErrorBox({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700 dark:border-red-900/40 dark:bg-red-900/10 dark:text-red-300"
    >
      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
      <span>{message}</span>
    </div>
  )
}

function SponsorSlot() {
  return (
    <div className="rounded-3xl border-2 border-dashed border-gray-300 bg-gray-50/60 p-6 text-center dark:border-slate-700 dark:bg-slate-900/40">
      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-slate-500">
        Sponsor slot · placeholder
      </p>
      <p className="mt-2 text-base font-bold text-gray-700 dark:text-slate-200">
        Your brand here — sponsor this tool
      </p>
      <p className="mx-auto mt-1 max-w-md text-sm text-gray-500 dark:text-slate-400">
        Reach creators checking their channel stats. This box is a placeholder until a sponsor is booked.
      </p>
      <a
        href={SPONSOR_MAILTO}
        className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-red-600 dark:bg-white dark:text-gray-900 dark:hover:bg-red-500 dark:hover:text-white"
      >
        <Share2 className="h-4 w-4" /> Sponsor this tool
      </a>
    </div>
  )
}

/* --------------------------------- component -------------------------------- */

export default function YouTubeWrapped() {
  const [mode, setMode] = useState<'wrapped' | 'compare'>('wrapped')

  // Single-channel Wrapped
  const [input, setInput] = useState('')
  const [data, setData] = useState<WrappedData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [step, setStep] = useState(0)
  const shareCardRef = useRef<HTMLDivElement | null>(null)
  const [downloading, setDownloading] = useState(false)
  const [downloadNote, setDownloadNote] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  // Compare (/vs)
  const [inputA, setInputA] = useState('')
  const [inputB, setInputB] = useState('')
  const [dataA, setDataA] = useState<WrappedData | null>(null)
  const [dataB, setDataB] = useState<WrappedData | null>(null)
  const [compareLoading, setCompareLoading] = useState(false)
  const [compareError, setCompareError] = useState<string | null>(null)
  const [compareCopied, setCompareCopied] = useState(false)

  const runWrapped = useCallback(async (raw: string) => {
    const value = raw.trim()
    if (!value) {
      setError('Enter a channel @handle, channel URL, or UC… channel ID first.')
      return
    }
    setLoading(true)
    setError(null)
    setDownloadNote(null)
    try {
      const result = await fetchWrapped(value)
      setData(result)
      setStep(0)
    } catch (e) {
      setData(null)
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  const runCompare = useCallback(async () => {
    if (!inputA.trim() || !inputB.trim()) {
      setCompareError('Enter both channels to compare them.')
      return
    }
    setCompareLoading(true)
    setCompareError(null)
    const [a, b] = await Promise.allSettled([fetchWrapped(inputA), fetchWrapped(inputB)])
    if (a.status === 'fulfilled') setDataA(a.value)
    else setDataA(null)
    if (b.status === 'fulfilled') setDataB(b.value)
    else setDataB(null)
    const failures: string[] = []
    if (a.status === 'rejected') failures.push(`First channel: ${a.reason?.message || 'could not be loaded.'}`)
    if (b.status === 'rejected') failures.push(`Second channel: ${b.reason?.message || 'could not be loaded.'}`)
    setCompareError(failures.length ? failures.join(' ') : null)
    setCompareLoading(false)
  }, [inputA, inputB])

  const switchMode = (next: 'wrapped' | 'compare') => {
    setMode(next)
    if (next === 'compare' && !inputA.trim() && input.trim()) setInputA(input)
  }

  const goToStep = useCallback((next: number) => {
    setStep(Math.min(STEP_LABELS.length - 1, Math.max(0, next)))
  }, [])

  // Arrow-key navigation through the story (ignored while typing).
  useEffect(() => {
    if (mode !== 'wrapped' || !data) return
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return
      if (e.key === 'ArrowRight') goToStep(step + 1)
      if (e.key === 'ArrowLeft') goToStep(step - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mode, data, step, goToStep])

  const handleStoryTap = (e: React.MouseEvent<HTMLDivElement>) => {
    // Tapping the left/right edge moves through the story, like a story UI.
    // Clicks on real controls (links/buttons inside the card) are left alone.
    if ((e.target as HTMLElement).closest('button, a')) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    if (x < 0.3) goToStep(step - 1)
    else if (x > 0.55) goToStep(step + 1)
  }

  const downloadShareCard = async () => {
    if (!data || downloading) return
    setDownloading(true)
    setDownloadNote(null)
    try {
      // The PNG is rendered from the final card, so make sure it is on screen.
      if (step !== STEP_LABELS.length - 1) {
        setStep(STEP_LABELS.length - 1)
        // Wait for the final card to render and its fade-in to settle.
        await new Promise((r) => setTimeout(r, 650))
      }
      const node = shareCardRef.current
      if (!node) throw new Error('Share card is not ready yet.')
      // The ref is the whole story card (so the PNG keeps the gradient and
      // padding); story chrome marked data-export-hide stays out of the image.
      const exportFilter = (excludeImages: boolean) => (n: HTMLElement) =>
        n.dataset?.exportHide !== 'true' && (!excludeImages || n.tagName !== 'IMG')
      const slug =
        (data.channel.handle || data.channel.title)
          .replace(/^@/, '')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '') || 'channel'
      let dataUrl: string
      let withoutImages = false
      try {
        dataUrl = await toPng(node, {
          pixelRatio: 2,
          cacheBust: true,
          backgroundColor: '#09090b',
          filter: exportFilter(false),
        })
      } catch {
        // Avatar/thumbnail hosts can block canvas export (CORS). Retry
        // without <img> nodes so the user still gets a clean card.
        dataUrl = await toPng(node, {
          pixelRatio: 2,
          cacheBust: true,
          backgroundColor: '#09090b',
          filter: exportFilter(true),
        })
        withoutImages = true
      }
      const link = document.createElement('a')
      link.download = `${slug}-youtube-wrapped.png`
      link.href = dataUrl
      link.click()
      setDownloadNote(
        withoutImages
          ? 'Downloaded — without the channel artwork, which blocked image export. The stats are all there.'
          : 'Downloaded your share card as a PNG.'
      )
    } catch {
      setDownloadNote(
        'PNG export failed in this browser (the channel artwork may be blocking it). Take a screenshot of the final card, or use “Copy share text” instead.'
      )
    } finally {
      setDownloading(false)
    }
  }

  const copyShareText = async () => {
    if (!data) return
    const ok = await copyText(shareTextFor(data))
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } else {
      setDownloadNote('Copy failed in this browser — the share text is: ' + shareTextFor(data))
    }
  }

  const inputClass =
    'w-full flex-grow rounded-2xl bg-gray-50 px-6 py-4 text-base outline-none ring-red-500 transition-shadow placeholder:text-gray-400 focus:ring-2 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500'
  const primaryButtonClass =
    'flex items-center justify-center gap-2 rounded-2xl bg-red-600 px-8 py-4 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60'

  return (
    <div className="space-y-8">
      {/* Mode toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-2">
        <div className="flex rounded-xl border border-gray-200 bg-white p-1 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <button
            onClick={() => switchMode('wrapped')}
            aria-pressed={mode === 'wrapped'}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-all ${
              mode === 'wrapped' ? 'bg-red-600 text-white shadow-md' : 'text-gray-500 dark:text-slate-400'
            }`}
          >
            <Sparkles className="h-4 w-4" /> My Wrapped
          </button>
          <button
            onClick={() => switchMode('compare')}
            aria-pressed={mode === 'compare'}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-all ${
              mode === 'compare' ? 'bg-red-600 text-white shadow-md' : 'text-gray-500 dark:text-slate-400'
            }`}
          >
            <Trophy className="h-4 w-4" /> Compare /vs
          </button>
        </div>
        <p className="text-[11px] font-medium text-gray-400 dark:text-slate-500">
          Unofficial, not affiliated with YouTube.
        </p>
      </div>

      {mode === 'wrapped' ? (
        <>
          {/* Input */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-600 text-white">
                <Play className="h-5 w-5 fill-current" />
              </span>
              <div>
                <p className="text-base font-black text-gray-900 dark:text-white">YouTube Wrapped</p>
                <p className="text-sm text-gray-500 dark:text-slate-400">
                  Turn any channel into a tap-through story and a shareable card.
                </p>
              </div>
            </div>
            <form
              className="flex flex-col gap-4 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault()
                runWrapped(input)
              }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="@handle, youtube.com/@channel, or UC… channel ID"
                aria-label="Channel handle, URL, or ID"
                autoComplete="off"
                spellCheck={false}
                className={inputClass}
              />
              <button type="submit" disabled={loading} className={primaryButtonClass}>
                {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
                {loading ? 'Making…' : 'Make my Wrapped'}
              </button>
            </form>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-slate-500">
                Try
              </span>
              {EXAMPLES.map((example) => (
                <button
                  key={example}
                  onClick={() => {
                    setInput(example)
                    runWrapped(example)
                  }}
                  disabled={loading}
                  className="rounded-full border border-gray-200 px-3 py-1 text-xs font-bold text-gray-600 transition-colors hover:border-red-300 hover:text-red-600 disabled:opacity-60 dark:border-slate-700 dark:text-slate-300 dark:hover:border-red-800 dark:hover:text-red-400"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>

          {error && <ErrorBox message={error} />}

          {loading && !data && (
            <div
              aria-live="polite"
              className="mx-auto flex min-h-[420px] w-full max-w-xl flex-col items-center justify-center gap-4 rounded-[2rem] bg-gradient-to-br from-zinc-900 to-red-950 p-8 text-center text-white"
            >
              <Loader2 className="h-10 w-10 animate-spin" />
              <p className="text-sm font-bold uppercase tracking-widest text-white/70">
                Fetching channel stats…
              </p>
            </div>
          )}

          {data && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <SourceBadge source={data.source} />
                {formatDate(data.generatedAt, true) && (
                  <span className="text-xs font-medium text-gray-400 dark:text-slate-500">
                    Generated {formatDate(data.generatedAt, true)}
                  </span>
                )}
              </div>

              {/* Story card */}
              <div
                ref={shareCardRef}
                onClick={handleStoryTap}
                className={`relative mx-auto flex min-h-[560px] w-full max-w-xl cursor-pointer select-none flex-col overflow-hidden rounded-[2rem] bg-gradient-to-br text-white shadow-2xl sm:min-h-[600px] ${STEP_GRADIENTS[step]}`}
              >
                {/* Progress segments (excluded from the PNG export) */}
                <div
                  data-export-hide="true"
                  className="absolute inset-x-5 top-5 z-10 flex gap-1.5"
                  aria-hidden="true"
                >
                  {STEP_LABELS.map((label, i) => (
                    <span
                      key={label}
                      className={`h-1 flex-1 rounded-full transition-colors ${i <= step ? 'bg-white' : 'bg-white/30'}`}
                    />
                  ))}
                </div>

                <div key={step} className="animate-fade-in flex flex-1 flex-col px-7 pb-8 pt-14 sm:px-10">
                  {step === 0 && (
                    <div className="flex flex-1 flex-col items-center justify-center text-center">
                      <p className="text-xs font-black uppercase tracking-[0.3em] text-white/70">
                        Your YouTube Wrapped
                      </p>
                      <ChannelAvatar
                        key={data.channel.avatar || data.channel.id}
                        src={data.channel.avatar}
                        title={data.channel.title}
                        className="mt-8 h-32 w-32 ring-4 ring-white/40"
                        textClassName="text-4xl"
                      />
                      <h3 className="mt-6 break-words text-4xl font-black leading-tight sm:text-5xl">
                        {data.channel.title}
                      </h3>
                      {data.channel.handle && (
                        <p className="mt-2 text-lg font-bold text-white/80">{data.channel.handle}</p>
                      )}
                      <div className="mt-6 flex flex-wrap justify-center gap-2 text-xs font-bold">
                        {formatDate(data.channel.createdAt) && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5">
                            <Calendar className="h-3.5 w-3.5" /> On YouTube since {formatDate(data.channel.createdAt)}
                          </span>
                        )}
                        {data.channel.country && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5">
                            <Globe className="h-3.5 w-3.5" /> {data.channel.country}
                          </span>
                        )}
                      </div>
                      <p className="mt-10 text-sm font-bold uppercase tracking-widest text-white/60">
                        Tap to begin →
                      </p>
                    </div>
                  )}

                  {step === 1 && (
                    <div className="flex flex-1 flex-col items-center justify-center text-center">
                      <Users className="h-12 w-12 text-white/80" />
                      <p className="mt-6 text-xs font-black uppercase tracking-[0.3em] text-white/70">
                        Subscribers
                      </p>
                      <p className="mt-3 break-all text-6xl font-black leading-none sm:text-7xl">
                        {statText(data.channel.subscribersText, data.channel.subscribers)}
                      </p>
                      {fullNumber(data.channel.subscribers) &&
                        statText(data.channel.subscribersText, data.channel.subscribers) !==
                          fullNumber(data.channel.subscribers) && (
                          <p className="mt-3 text-base font-bold text-white/70">
                            {fullNumber(data.channel.subscribers)} people hit subscribe
                          </p>
                        )}
                      <p className="mt-8 max-w-sm text-base font-medium text-white/80">
                        {data.channel.subscribers == null
                          ? 'Subscriber count was not available in the data returned for this channel.'
                          : `That is the audience ${data.channel.title} has built, one subscribe at a time.`}
                      </p>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="flex flex-1 flex-col justify-center">
                      <p className="text-center text-xs font-black uppercase tracking-[0.3em] text-white/70">
                        The catalogue
                      </p>
                      <div className="mt-8 space-y-4">
                        <div className="rounded-3xl bg-white/10 p-6 text-center backdrop-blur-sm">
                          <Eye className="mx-auto h-8 w-8 text-white/80" />
                          <p className="mt-3 break-all text-5xl font-black leading-none sm:text-6xl">
                            {statText(data.channel.viewsText, data.channel.views)}
                          </p>
                          <p className="mt-2 text-xs font-black uppercase tracking-widest text-white/70">
                            Total views
                          </p>
                          {fullNumber(data.channel.views) &&
                            statText(data.channel.viewsText, data.channel.views) !== fullNumber(data.channel.views) && (
                              <p className="mt-1 text-sm font-bold text-white/60">{fullNumber(data.channel.views)}</p>
                            )}
                        </div>
                        <div className="rounded-3xl bg-white/10 p-6 text-center backdrop-blur-sm">
                          <Video className="mx-auto h-8 w-8 text-white/80" />
                          <p className="mt-3 break-all text-5xl font-black leading-none sm:text-6xl">
                            {statText(data.channel.videosText, data.channel.videos)}
                          </p>
                          <p className="mt-2 text-xs font-black uppercase tracking-widest text-white/70">
                            Videos published
                          </p>
                          {fullNumber(data.channel.videos) &&
                            statText(data.channel.videosText, data.channel.videos) !==
                              fullNumber(data.channel.videos) && (
                              <p className="mt-1 text-sm font-bold text-white/60">{fullNumber(data.channel.videos)}</p>
                            )}
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="flex flex-1 flex-col justify-center">
                      <p className="flex items-center justify-center gap-2 text-center text-xs font-black uppercase tracking-[0.3em] text-white/70">
                        <Flame className="h-4 w-4" /> Top video
                      </p>
                      {data.topVideo ? (
                        <>
                          {data.topVideo.thumbnail ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={data.topVideo.thumbnail}
                              alt={`Thumbnail for ${data.topVideo.title}`}
                              crossOrigin="anonymous"
                              referrerPolicy="no-referrer"
                              className="mt-7 aspect-video w-full rounded-3xl object-cover ring-1 ring-white/20"
                            />
                          ) : (
                            <div className="mt-7 flex aspect-video w-full items-center justify-center rounded-3xl bg-white/10">
                              <Play className="h-14 w-14 fill-current text-white/70" />
                            </div>
                          )}
                          <h3 className="mt-6 line-clamp-3 text-center text-2xl font-black leading-snug sm:text-3xl">
                            {data.topVideo.title}
                          </h3>
                          <p className="mt-4 text-center text-5xl font-black leading-none">
                            {statText(data.topVideo.viewsText, data.topVideo.views)}
                          </p>
                          <p className="mt-2 text-center text-xs font-black uppercase tracking-widest text-white/70">
                            Views{formatDate(data.topVideo.publishedAt, true) ? ` · ${formatDate(data.topVideo.publishedAt, true)}` : ''}
                          </p>
                        </>
                      ) : (
                        <div className="mt-8 text-center">
                          <p className="text-6xl font-black">—</p>
                          <p className="mx-auto mt-4 max-w-sm text-base font-medium text-white/80">
                            No top video was included in the data returned for this channel, so there is nothing
                            honest to show here.
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {step === 4 && (
                    <div className="flex flex-1 flex-col items-center justify-center text-center">
                      <Sparkles className="h-12 w-12 text-white/80" />
                      <p className="mt-6 text-xs font-black uppercase tracking-[0.3em] text-white/70">
                        {data.channel.title} is…
                      </p>
                      <h3 className="mt-4 break-words text-5xl font-black leading-tight sm:text-6xl">
                        {data.archetype?.name || '—'}
                      </h3>
                      {data.archetype?.tagline && (
                        <p className="mt-5 max-w-md text-lg font-medium leading-relaxed text-white/85">
                          {data.archetype.tagline}
                        </p>
                      )}
                      <p className="mt-10 text-sm font-bold uppercase tracking-widest text-white/60">
                        One last card →
                      </p>
                    </div>
                  )}

                  {step === 5 && (
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-center gap-4">
                        <ChannelAvatar
                          key={data.channel.avatar || data.channel.id}
                          src={data.channel.avatar}
                          title={data.channel.title}
                          className="h-16 w-16 ring-2 ring-white/40"
                          textClassName="text-xl"
                        />
                        <div className="min-w-0">
                          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-red-400">
                            YouTube Wrapped
                          </p>
                          <h3 className="truncate text-2xl font-black leading-tight">{data.channel.title}</h3>
                          {data.channel.handle && (
                            <p className="truncate text-sm font-bold text-white/70">{data.channel.handle}</p>
                          )}
                        </div>
                      </div>

                      <div className="mt-7 grid grid-cols-2 gap-3">
                        {[
                          {
                            label: 'Subscribers',
                            value: statText(data.channel.subscribersText, data.channel.subscribers),
                          },
                          { label: 'Total views', value: statText(data.channel.viewsText, data.channel.views) },
                          { label: 'Videos', value: statText(data.channel.videosText, data.channel.videos) },
                          {
                            label: 'Top video views',
                            value: data.topVideo ? statText(data.topVideo.viewsText, data.topVideo.views) : '—',
                          },
                        ].map((stat) => (
                          <div key={stat.label} className="rounded-2xl bg-white/10 p-4">
                            <p className="break-all text-2xl font-black leading-none sm:text-3xl">{stat.value}</p>
                            <p className="mt-1.5 text-[10px] font-black uppercase tracking-widest text-white/60">
                              {stat.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      {data.topVideo && (
                        <p className="mt-5 line-clamp-2 text-sm font-bold text-white/85">
                          <Flame className="mr-1.5 inline h-4 w-4 text-red-400" />
                          {data.topVideo.title}
                        </p>
                      )}
                      {data.archetype?.name && (
                        <p className="mt-3 text-base font-medium text-white/85">
                          <Sparkles className="mr-1.5 inline h-4 w-4 text-fuchsia-300" />
                          <span className="font-black">{data.archetype.name}</span>
                          {data.archetype.tagline ? ` — ${data.archetype.tagline}` : ''}
                        </p>
                      )}

                      <div className="mt-auto pt-7">
                        <p className="text-xs font-bold text-white/60">
                          {data.source === 'youtube-api'
                            ? 'Live via YouTube API'
                            : 'Public page data — approximate'}
                          {formatDate(data.generatedAt, true) ? ` · ${formatDate(data.generatedAt, true)}` : ''}
                        </p>
                        <p className="mt-1 text-xs font-medium text-white/45">
                          wtkpro.site/tools/youtube-wrapped · Unofficial, not affiliated with YouTube
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Prev / dots / next */}
              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={() => goToStep(step - 1)}
                  disabled={step === 0}
                  aria-label="Previous card"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition-colors hover:border-red-300 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <div className="flex items-center gap-2">
                  {STEP_LABELS.map((label, i) => (
                    <button
                      key={label}
                      onClick={() => goToStep(i)}
                      aria-label={`Go to card ${i + 1}: ${label}`}
                      aria-current={i === step ? 'step' : undefined}
                      className={`h-2.5 rounded-full transition-all ${
                        i === step ? 'w-7 bg-red-600' : 'w-2.5 bg-gray-300 hover:bg-gray-400 dark:bg-slate-700'
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={() => goToStep(step + 1)}
                  disabled={step === STEP_LABELS.length - 1}
                  aria-label="Next card"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition-colors hover:border-red-300 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
              <p className="text-center text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-slate-500">
                {STEP_LABELS[step]} · {step + 1} of {STEP_LABELS.length}
              </p>

              {/* Actions */}
              <div className="flex flex-wrap justify-center gap-3">
                <button onClick={downloadShareCard} disabled={downloading} className={primaryButtonClass}>
                  {downloading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Download className="h-5 w-5" />}
                  {downloading ? 'Rendering…' : 'Download share card (PNG)'}
                </button>
                <button
                  onClick={copyShareText}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-700 transition-colors hover:border-red-300 hover:text-red-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  {copied ? <Check className="h-5 w-5 text-emerald-500" /> : <Copy className="h-5 w-5" />}
                  {copied ? 'Copied!' : 'Copy share text'}
                </button>
                <button
                  onClick={() => goToStep(0)}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-700 transition-colors hover:border-red-300 hover:text-red-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <RotateCcw className="h-5 w-5" /> Replay
                </button>
              </div>
              {downloadNote && (
                <p aria-live="polite" className="mx-auto max-w-xl text-center text-sm font-medium text-gray-500 dark:text-slate-400">
                  {downloadNote}
                </p>
              )}

              {/* Recent uploads, when the API returns them */}
              {data.recentVideos?.length > 0 && (
                <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <h3 className="text-sm font-black uppercase tracking-widest text-gray-900 dark:text-white">
                    Recent uploads
                  </h3>
                  <ul className="mt-4 divide-y divide-gray-100 dark:divide-slate-800">
                    {data.recentVideos.slice(0, 5).map((video) => (
                      <li key={video.id} className="flex items-center gap-4 py-3">
                        {video.thumbnail ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={video.thumbnail}
                            alt=""
                            crossOrigin="anonymous"
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            className="aspect-video w-24 shrink-0 rounded-xl object-cover"
                          />
                        ) : (
                          <span className="flex aspect-video w-24 shrink-0 items-center justify-center rounded-xl bg-gray-100 dark:bg-slate-800">
                            <Play className="h-5 w-5 text-gray-400" />
                          </span>
                        )}
                        <div className="min-w-0 flex-1">
                          <a
                            href={`https://www.youtube.com/watch?v=${encodeURIComponent(video.id)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="line-clamp-2 text-sm font-bold text-gray-900 hover:text-red-600 dark:text-white dark:hover:text-red-400"
                          >
                            {video.title}
                          </a>
                          <p className="mt-1 text-xs font-medium text-gray-500 dark:text-slate-400">
                            {statText(video.viewsText, video.views)} views
                            {formatDate(video.publishedAt, true) ? ` · ${formatDate(video.publishedAt, true)}` : ''}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </>
      ) : (
        <>
          {/* Compare inputs */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-600 text-white">
                <Trophy className="h-5 w-5" />
              </span>
              <div>
                <p className="text-base font-black text-gray-900 dark:text-white">Channel vs channel</p>
                <p className="text-sm text-gray-500 dark:text-slate-400">
                  Two @handles, URLs, or UC… IDs, side by side. Higher number takes the row.
                </p>
              </div>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                runCompare()
              }}
              className="space-y-4"
            >
              <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
                <input
                  type="text"
                  value={inputA}
                  onChange={(e) => setInputA(e.target.value)}
                  placeholder="First channel — @handle, URL, or UC… ID"
                  aria-label="First channel"
                  autoComplete="off"
                  spellCheck={false}
                  className={inputClass}
                />
                <span className="mx-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-xs font-black uppercase text-white dark:bg-white dark:text-zinc-950">
                  vs
                </span>
                <input
                  type="text"
                  value={inputB}
                  onChange={(e) => setInputB(e.target.value)}
                  placeholder="Second channel — @handle, URL, or UC… ID"
                  aria-label="Second channel"
                  autoComplete="off"
                  spellCheck={false}
                  className={inputClass}
                />
              </div>
              <button type="submit" disabled={compareLoading} className={`${primaryButtonClass} w-full sm:w-auto`}>
                {compareLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Trophy className="h-5 w-5" />}
                {compareLoading ? 'Comparing…' : 'Compare channels'}
              </button>
            </form>
          </div>

          {compareError && <ErrorBox message={compareError} />}

          {compareLoading && !dataA && !dataB && (
            <div
              aria-live="polite"
              className="flex min-h-[240px] flex-col items-center justify-center gap-4 rounded-3xl bg-gradient-to-br from-zinc-900 to-red-950 p-8 text-center text-white"
            >
              <Loader2 className="h-10 w-10 animate-spin" />
              <p className="text-sm font-bold uppercase tracking-widest text-white/70">Fetching both channels…</p>
            </div>
          )}

          {dataA && dataB && (
            <CompareTable
              a={dataA}
              b={dataB}
              copied={compareCopied}
              onCopy={async () => {
                const winner = (x: number | null, y: number | null) =>
                  x == null || y == null || x === y ? '' : x > y ? ` (${dataA.channel.title} leads)` : ` (${dataB.channel.title} leads)`
                const text = [
                  `${dataA.channel.title} vs ${dataB.channel.title} — YouTube Wrapped /vs`,
                  `Subscribers: ${statText(dataA.channel.subscribersText, dataA.channel.subscribers)} vs ${statText(dataB.channel.subscribersText, dataB.channel.subscribers)}${winner(dataA.channel.subscribers, dataB.channel.subscribers)}`,
                  `Total views: ${statText(dataA.channel.viewsText, dataA.channel.views)} vs ${statText(dataB.channel.viewsText, dataB.channel.views)}${winner(dataA.channel.views, dataB.channel.views)}`,
                  `Videos: ${statText(dataA.channel.videosText, dataA.channel.videos)} vs ${statText(dataB.channel.videosText, dataB.channel.videos)}${winner(dataA.channel.videos, dataB.channel.videos)}`,
                  `Compare yours: ${TOOL_URL}`,
                ].join('\n')
                if (await copyText(text)) {
                  setCompareCopied(true)
                  setTimeout(() => setCompareCopied(false), 2000)
                }
              }}
            />
          )}
        </>
      )}

      <SponsorSlot />

      <p className="px-2 text-center text-xs leading-relaxed text-gray-400 dark:text-slate-500">
        YouTube Wrapped is an unofficial fan tool and is not affiliated with, endorsed by, or sponsored by YouTube
        or Google. Stats come from the YouTube API or the channel’s public page, as labelled above; missing values
        are shown as “—” rather than estimated.
      </p>
    </div>
  )
}

/* ------------------------------- compare table ------------------------------ */

function winnerOf(a: number | null | undefined, b: number | null | undefined): 'a' | 'b' | null {
  if (a == null || b == null || !Number.isFinite(a) || !Number.isFinite(b) || a === b) return null
  return a > b ? 'a' : 'b'
}

function CompareTable({
  a,
  b,
  copied,
  onCopy,
}: {
  a: WrappedData
  b: WrappedData
  copied: boolean
  onCopy: () => void
}) {
  const rows: Array<{
    label: string
    aValue: React.ReactNode
    bValue: React.ReactNode
    winner: 'a' | 'b' | null
  }> = [
    {
      label: 'Subscribers',
      aValue: statText(a.channel.subscribersText, a.channel.subscribers),
      bValue: statText(b.channel.subscribersText, b.channel.subscribers),
      winner: winnerOf(a.channel.subscribers, b.channel.subscribers),
    },
    {
      label: 'Total views',
      aValue: statText(a.channel.viewsText, a.channel.views),
      bValue: statText(b.channel.viewsText, b.channel.views),
      winner: winnerOf(a.channel.views, b.channel.views),
    },
    {
      label: 'Videos',
      aValue: statText(a.channel.videosText, a.channel.videos),
      bValue: statText(b.channel.videosText, b.channel.videos),
      winner: winnerOf(a.channel.videos, b.channel.videos),
    },
    {
      label: 'Top video',
      aValue: a.topVideo ? (
        <span>
          <a
            href={`https://www.youtube.com/watch?v=${encodeURIComponent(a.topVideo.id)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="line-clamp-2 font-bold hover:text-red-600 dark:hover:text-red-400"
          >
            {a.topVideo.title}
          </a>
          <span className="mt-1 block text-xs font-bold text-gray-500 dark:text-slate-400">
            {statText(a.topVideo.viewsText, a.topVideo.views)} views
          </span>
        </span>
      ) : (
        '—'
      ),
      bValue: b.topVideo ? (
        <span>
          <a
            href={`https://www.youtube.com/watch?v=${encodeURIComponent(b.topVideo.id)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="line-clamp-2 font-bold hover:text-red-600 dark:hover:text-red-400"
          >
            {b.topVideo.title}
          </a>
          <span className="mt-1 block text-xs font-bold text-gray-500 dark:text-slate-400">
            {statText(b.topVideo.viewsText, b.topVideo.views)} views
          </span>
        </span>
      ) : (
        '—'
      ),
      winner: winnerOf(a.topVideo?.views, b.topVideo?.views),
    },
    {
      label: 'Archetype',
      aValue: a.archetype?.name || '—',
      bValue: b.archetype?.name || '—',
      winner: null,
    },
    {
      label: 'On YouTube since',
      aValue: formatDate(a.channel.createdAt) || '—',
      bValue: formatDate(b.channel.createdAt) || '—',
      winner: null,
    },
  ]

  const winsA = rows.filter((r) => r.winner === 'a').length
  const winsB = rows.filter((r) => r.winner === 'b').length
  const decided = winsA + winsB

  const headerCell = (data: WrappedData, wins: number) => (
    <th scope="col" className="w-[36%] px-4 py-5 align-top sm:px-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <ChannelAvatar
          key={data.channel.avatar || data.channel.id}
          src={data.channel.avatar}
          title={data.channel.title}
          className="h-16 w-16 ring-2 ring-red-100 dark:ring-red-900/40"
          textClassName="text-xl"
        />
        <span className="break-words text-base font-black leading-tight text-gray-900 dark:text-white">
          {data.channel.title}
        </span>
        {data.channel.handle && (
          <span className="text-xs font-bold text-gray-500 dark:text-slate-400">{data.channel.handle}</span>
        )}
        <SourceBadge source={data.source} />
        {decided > 0 && (
          <span className="text-[11px] font-black uppercase tracking-widest text-gray-400 dark:text-slate-500">
            {wins} of {decided} rows
          </span>
        )}
      </div>
    </th>
  )

  const valueCell = (value: React.ReactNode, isWinner: boolean) => (
    <td
      className={`px-4 py-4 align-top text-center text-base sm:px-6 ${
        isWinner
          ? 'bg-red-50 font-black text-red-700 dark:bg-red-900/15 dark:text-red-300'
          : 'font-medium text-gray-700 dark:text-slate-300'
      }`}
    >
      {isWinner && <Trophy className="mx-auto mb-1 h-4 w-4" aria-label="Higher" />}
      {value}
    </td>
  )

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-3xl border border-gray-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full min-w-[560px] border-collapse">
          <thead>
            <tr className="border-b border-gray-100 dark:border-slate-800">
              <th scope="col" className="w-[28%] px-4 py-5 text-left align-bottom sm:px-6">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-slate-500">
                  Head to head
                </span>
              </th>
              {headerCell(a, winsA)}
              {headerCell(b, winsB)}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-gray-50 last:border-0 dark:border-slate-800/60">
                <th
                  scope="row"
                  className="px-4 py-4 text-left align-top text-xs font-black uppercase tracking-widest text-gray-400 dark:text-slate-500 sm:px-6"
                >
                  {row.label}
                </th>
                {valueCell(row.aValue, row.winner === 'a')}
                {valueCell(row.bValue, row.winner === 'b')}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-center text-xs font-medium text-gray-400 dark:text-slate-500">
        A row is only highlighted when both channels returned a number for it — ties and missing values stay
        unhighlighted.
      </p>
      <div className="flex justify-center">
        <button
          onClick={onCopy}
          className="flex items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-gray-700 transition-colors hover:border-red-300 hover:text-red-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          {copied ? <Check className="h-5 w-5 text-emerald-500" /> : <Copy className="h-5 w-5" />}
          {copied ? 'Copied!' : 'Copy compare result'}
        </button>
      </div>
    </div>
  )
}
