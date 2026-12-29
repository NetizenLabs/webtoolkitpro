import React from 'react'
import Link from '@/components/ui/NativeLink'
import { Metadata } from 'next'
import { getTools } from '@/lib/tools'
import { CATEGORY_MAP } from '@/lib/categories'
import { TOOL_COUNT } from '@/lib/constants'
import PersonalizationDashboard from '@/components/tools/PersonalizationDashboard'

export const dynamic = 'force-static'

export const metadata: Metadata = {
  title: `WebToolkit Pro — ${TOOL_COUNT} Free Developer Tools That Run in Your Browser`,
  description: `${TOOL_COUNT} free developer tools that run in your browser: robots.txt validator, .htaccess tester, favicon generator, JSON, Base64 and cron utilities.`,
  keywords: ['wtkpro', 'WebToolkit', 'WebToolkit Pro', 'web toolkit', 'web toolkits', 'developer tools', 'json formatter', 'client-side tools'],
  alternates: { canonical: 'https://wtkpro.site/' },
  other: {
    'article:published_time': '2026-05-06T00:00:00Z',
    'article:author': 'Abu Sufyan',
    author: 'Abu Sufyan',
  },
}

/* Query-cluster tools (PR #11) — featured first, real registry names. */
const CLUSTER_SLUGS = [
  'robots-txt-toolkit',
  'htaccess-generator',
  'favicon-generator',
  'csv-json-xml-converter',
  'schema-markup-generator',
  'base64-encoder-decoder',
  'px-rem-converter',
  'diff-checker',
  'cron-generator',
  'redirect-checker',
  'json-formatter',
  'jwt-decoder-generator',
]

const POPULAR = [
  { name: 'JSON Formatter', href: '/tools/json-formatter/' },
  { name: 'JWT Decoder', href: '/tools/jwt-decoder-generator/' },
  { name: 'Regex Tester', href: '/tools/regex-tester/' },
  { name: 'Robots.txt Validator', href: '/tools/robots-txt-toolkit/' },
]

export default function Home() {
  const tools = getTools().filter((t) => !t.isComingSoon)
  const bySlug = new Map(tools.map((t) => [t.slug, t]))
  const featured = CLUSTER_SLUGS.map((s) => bySlug.get(s)).filter(Boolean) as typeof tools
  const categoryCounts = new Map<string, number>()
  for (const t of tools) categoryCounts.set(t.category, (categoryCounts.get(t.category) || 0) + 1)

  return (
    <div className="max-w-[1200px] mx-auto px-6">
      {/* Hero: search first */}
      <section className="pt-[72px] pb-10 max-w-[760px]">
        <p className="text-[12px] uppercase tracking-[0.08em] text-muted-foreground font-medium mb-4">
          {TOOL_COUNT} tools · Runs locally
        </p>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-[-0.035em] leading-[1.08] text-foreground mb-4">
          Developer tools that run in your browser.
        </h1>
        <p className="text-[17px] leading-relaxed text-muted-foreground mb-7 max-w-[640px]">
          Formatters, converters, validators and generators for everyday development
          work. Most tools process input on your device; server-check tools say so on the page.
        </p>
        <form action="/tools/" method="get" role="search" className="max-w-[560px]">
          <label htmlFor="home-search" className="sr-only">Search tools</label>
          <div className="flex items-center gap-2.5 h-11 px-3 rounded-lg border border-[#a1a1aa] bg-[#fafafa] dark:border-[#3F3F46] dark:bg-[#18181B] focus-within:border-[var(--focus)]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground shrink-0" aria-hidden="true">
              <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" />
            </svg>
            <input
              id="home-search"
              name="q"
              type="search"
              placeholder="Search tools — try “json”, “jwt”, “robots”"
              className="flex-1 min-w-0 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
            />
            <span className="kbd hidden sm:inline">Ctrl K</span>
          </div>
        </form>
        <div className="flex flex-wrap items-center gap-2 text-[13px] text-muted-foreground mt-3">
          <span>Popular:</span>
          {POPULAR.map((t) => (
            <Link key={t.href} href={t.href} className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--panel)] px-2.5 py-1 font-medium text-foreground hover:border-[var(--focus)]">{t.name}</Link>
          ))}
        </div>
      </section>

      <PersonalizationDashboard allTools={tools.map((t) => ({ slug: t.slug, name: t.name }))} />

      {/* Frequently used: query-cluster tools */}
      <section className="py-10 border-t border-[var(--border)]" aria-labelledby="frequently-used">
        <div className="flex items-baseline justify-between mb-5">
          <h2 id="frequently-used" className="text-xl font-semibold tracking-[-0.02em]">Frequently used</h2>
          <Link href="/tools/" prefetch={false} className="text-[13px] text-muted-foreground hover:text-foreground">
            All {TOOL_COUNT} tools →
          </Link>
        </div>
        <div className="hairline-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((tool) => (
            <Link key={tool.slug} href={`/tools/${tool.slug}/`} className="block p-[18px] min-h-[112px]">
              <div className="text-[11px] uppercase tracking-[0.07em] text-muted-foreground mb-2.5">{tool.category}</div>
              <h3 className="text-sm font-medium tracking-[-0.01em] mb-1.5">{tool.name}</h3>
              <p className="text-[13px] leading-normal text-muted-foreground line-clamp-2">
                {tool.function?.primary || tool.content?.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Categories from the registry */}
      <section className="py-10 border-t border-[var(--border)]" aria-labelledby="categories">
        <h2 id="categories" className="text-xl font-semibold tracking-[-0.02em] mb-5">Categories</h2>
        <div className="hairline-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(CATEGORY_MAP).map(([slug, title]) => (
            <Link key={slug} href={`/tools/hub/${slug}/`} className="flex items-baseline justify-between p-[18px]">
              <span className="text-sm font-medium">{title}</span>
              <span className="text-[12px] text-muted-foreground font-mono">{categoryCounts.get(title) ?? ''}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Pipelines */}
      <section id="pipelines" className="py-10 border-t border-[var(--border)]" aria-labelledby="pipelines-h">
        <div className="flex items-baseline justify-between mb-5">
          <h2 id="pipelines-h" className="text-xl font-semibold tracking-[-0.02em]">Pipelines</h2>
          <span className="text-[13px] text-muted-foreground hidden sm:inline">Send output from one tool to the next</span>
        </div>
        <p className="text-[15px] text-muted-foreground max-w-[680px] mb-6 leading-relaxed">
          A three-step job stays in one tab instead of three copy-paste cycles:
          decode a token, format its claims, diff them against the previous one.
        </p>
        <ol className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-3 items-stretch list-none p-0 m-0">
          {[
            { step: 'Step 1', name: 'Base64 Decoder', href: '/tools/base64-encoder-decoder/', sample: 'eyJhbGciOiJIUzI1NiIs…' },
            { step: 'Step 2', name: 'JSON Formatter', href: '/tools/json-formatter/', sample: '{ "sub": "1234567890", … }' },
            { step: 'Step 3', name: 'Diff Checker', href: '/tools/diff-checker/', sample: 'Compare claims against the previous token.' },
          ].map((s, i) => (
            <React.Fragment key={s.href}>
              {i > 0 && <li aria-hidden="true" className="hidden md:grid place-items-center text-muted-foreground">→</li>}
              <li className="border border-[var(--border)] rounded-lg p-4 bg-[var(--panel)]">
                <div className="text-[11px] uppercase tracking-[0.07em] text-muted-foreground mb-2">{s.step}</div>
                <Link href={s.href} className="text-sm font-medium hover:underline">{s.name}</Link>
                <p className="text-[13px] text-muted-foreground mt-1 font-mono break-all [text-wrap:pretty]">{s.sample}</p>
              </li>
            </React.Fragment>
          ))}
        </ol>
        <div className="flex flex-wrap gap-x-6 gap-y-2 border border-[var(--border)] rounded-lg px-4 py-3.5 mt-4 bg-[var(--panel)] text-[13px] text-muted-foreground" role="status">
          <span><span aria-hidden="true" className="inline-block w-[7px] h-[7px] rounded-full bg-[#3fb68b] mr-2" />Processing: <b className="text-foreground font-mono text-[12.5px] font-medium">local</b></span>
          <span>Bytes uploaded: <b className="text-foreground font-mono text-[12.5px] font-medium">0</b></span>
          <span>Account required: <b className="text-foreground font-mono text-[12.5px] font-medium">no</b></span>
          <span>Price: <b className="text-foreground font-mono text-[12.5px] font-medium">free</b></span>
        </div>
      </section>

      {/* Guides: pillar internal links */}
      <section className="py-10 border-t border-[var(--border)]" aria-labelledby="guides-h">
        <div className="flex items-baseline justify-between mb-5">
          <h2 id="guides-h" className="text-xl font-semibold tracking-[-0.02em]">Guides</h2>
          <Link href="/guides/" prefetch={false} className="text-[13px] text-muted-foreground hover:text-foreground">
            All guides →
          </Link>
        </div>
        <div className="hairline-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['JSON', '/guides/json/', 'Formatting, validation and conversion'],
            ['JWT', '/guides/jwt/', 'Structure, decoding vs verification, expiry'],
            ['Regex', '/guides/regex/', 'Flags, multiline matching and debugging'],
            ['SEO', '/guides/seo/', 'Meta tags, sitemaps and structured data'],
            ['Cron', '/guides/cron/', 'Schedules, dialects and silent failures'],
            ['Favicon', '/guides/favicon/', 'Sizes, formats and cache traps'],
          ].map(([name, href, desc]) => (
            <Link key={href} href={href} className="block p-[18px] min-h-[96px]">
              <h3 className="text-sm font-medium tracking-[-0.01em] mb-1.5">{name} guide</h3>
              <p className="text-[13px] leading-normal text-muted-foreground">{desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Plain-language SEO copy, kept honest */}
      <section className="py-10 border-t border-[var(--border)]" aria-labelledby="about-wtk">
        <h2 id="about-wtk" className="text-xl font-semibold tracking-[-0.02em] mb-4">What is WebToolkit Pro?</h2>
        <div className="max-w-[760px] space-y-4 text-[15px] leading-relaxed text-muted-foreground">
          <p>
            WebToolkit Pro (wtkpro.site) is a free web toolkit of {TOOL_COUNT} developer
            tools that run in your browser: formatters, converters, validators,
            generators and SEO utilities such as the{' '}
            <Link href="/tools/robots-txt-toolkit/" className="underline underline-offset-2">robots.txt validator</Link>,{' '}
            <Link href="/tools/htaccess-generator/" className="underline underline-offset-2">.htaccess tester</Link> and{' '}
            <Link href="/tools/favicon-generator/" className="underline underline-offset-2">favicon generator</Link>.
            Most processing is client-side, so pasted JSON, tokens and config files are
            not sent to a server; tools that check a live URL say so on the page.
          </p>
          <p>
            Each tool page documents what it does with worked examples and answers to
            common questions. Start from a workflow: convert values with the{' '}
            <Link href="/tools/px-rem-converter/" className="underline underline-offset-2">px to rem converter</Link>,
            decode a payload in the{' '}
            <Link href="/tools/base64-encoder-decoder/" className="underline underline-offset-2">Base64 encoder and decoder</Link>,
            compare versions in the{' '}
            <Link href="/tools/diff-checker/" className="underline underline-offset-2">diff checker</Link>,
            build a schedule with the{' '}
            <Link href="/tools/cron-generator/" className="underline underline-offset-2">cron expression generator</Link>,
            trace hops with the{' '}
            <Link href="/tools/redirect-checker/" className="underline underline-offset-2">redirect checker</Link>,
            add structured data with the{' '}
            <Link href="/tools/schema-markup-generator/" className="underline underline-offset-2">JSON-LD schema generator</Link>,
            or turn a spreadsheet export into objects with the{' '}
            <Link href="/tools/csv-json-xml-converter/" className="underline underline-offset-2">CSV to JSON converter</Link>.
          </p>
        </div>
      </section>

      {/* LaunchNest badge (homepage only) */}
      <section className="py-10 border-t border-[var(--border)]" aria-label="Featured on LaunchNest">
        <p className="text-[11px] uppercase tracking-[0.07em] text-muted-foreground mb-3">Featured on</p>
        <a href="https://launchnest.io/p/webtoolkit-pro" target="_blank" rel="noopener" className="inline-block max-w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://launchnest.io/badge/webtoolkit-pro.svg?variant=featured&theme=light" alt="WebToolkit Pro on LaunchNest" width="220" height="56" className="block max-w-full h-auto dark:hidden" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://launchnest.io/badge/webtoolkit-pro.svg?variant=featured" alt="WebToolkit Pro on LaunchNest" width="220" height="56" className="hidden max-w-full h-auto dark:block" />
        </a>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'Are the tools on WebToolkit Pro free?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: `Yes, all ${TOOL_COUNT} developer tools are free with no sign-up required.`,
                },
              },
              {
                '@type': 'Question',
                name: 'Is my data uploaded when I use a tool?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Most tools process input locally in your browser. Tools that must check a live URL or domain say so on the page before you run them.',
                },
              },
            ],
          }),
        }}
      />
    </div>
  )
}
