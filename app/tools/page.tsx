import React, { Suspense } from 'react'
import type { Metadata } from 'next'
import ToolsClient from './ToolsClient'
import { getTools } from '@/lib/tools'
import { TOOL_COUNT } from '@/lib/constants'
import PersonalizationDashboard from '@/components/tools/PersonalizationDashboard'

export const metadata: Metadata = {
  title: 'Developer Tools Directory | WebToolkit Pro',
  description: `Browse our complete directory of ${TOOL_COUNT} professional developer tools. Secure, client-side utilities for JSON, SEO, Security, and Performance.`,
  keywords: 'developer tools directory, web utilities list, professional coding tools, secure online tools',
  alternates: { canonical: 'https://wtkpro.site/tools/' },
  openGraph: {
    title: 'Developer Tools Directory | WebToolkit Pro',
    description: `Browse our complete directory of ${TOOL_COUNT} professional developer tools. Secure, client-side utilities for JSON, SEO, Security, and Performance.`,
    url: 'https://wtkpro.site/tools/',
    siteName: 'WebToolkit Pro',
    images: [{ url: 'https://wtkpro.site/og-image.jpg?v=6', width: 1200, height: 630, alt: `WebToolkit Pro - ${TOOL_COUNT} Professional Developer Tools` }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Developer Tools Directory | WebToolkit Pro',
    description: `Browse our complete directory of ${TOOL_COUNT} professional developer tools. Secure, client-side utilities for JSON, SEO, Security, and Performance.`,
    images: ['https://wtkpro.site/og-image.jpg?v=6'],
    site: '@WebToolkitPro',
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
}

export default function ToolsPage() {
  const all = getTools().filter((t) => !t.isComingSoon)

  /* Minimal fields only: full ToolConfig objects inlined every tool's
     content/FAQ into the HTML (~1.47MB). Budget: /tools/ ≤120KB. */
  const tools = all.map((t) => ({
    slug: t.slug,
    name: t.name,
    category: t.category,
    description: (t.function?.primary || t.content?.description || '').slice(0, 140),
    priority: t.priority,
    tags: (t.tags || []).slice(0, 6),
  }))

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    numberOfItems: tools.length,
    itemListElement: tools.map((tool, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: tool.name,
      url: `https://wtkpro.site/tools/${tool.slug}/`,
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="max-w-[1200px] mx-auto px-6">
        <h1 className="text-3xl font-semibold tracking-[-0.02em] pt-10 pb-2">Developer Tools Directory — All {tools.length} Tools</h1>
        <p className="text-[15px] text-muted-foreground max-w-[720px] pb-6">
          Every tool below runs in your browser unless the tool page says it checks a live URL.
          Search, filter by category, or browse the full directory by category at the bottom of this page.
        </p>
        <PersonalizationDashboard allTools={tools.map((t) => ({ slug: t.slug, name: t.name }))} />
      </div>
      <Suspense>
        <ToolsClient initialTools={tools} />
      </Suspense>
      {/* Server-rendered full directory: ToolsClient paginates at 60 and
          needs JS, so without this only a fraction of tool pages get a
          crawlable internal link from /tools/. Plain anchors, grouped by
          category, every tool linked exactly once. */}
      <nav aria-label="All tools by category" className="max-w-[1200px] mx-auto px-6 pb-16">
        <h2 className="text-xl font-semibold mb-4">All {tools.length} tools by category</h2>
        {Array.from(new Set(tools.map((t) => t.category))).map((category) => (
          <section key={category} className="mb-6">
            <h3 className="text-sm font-semibold uppercase tracking-wide mb-2">{category}</h3>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {tools
                .filter((t) => t.category === category)
                .map((t) => (
                  <li key={t.slug}>
                    <a href={`/tools/${t.slug}/`} className="underline-offset-2 hover:underline">
                      {t.name}
                    </a>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </nav>
    </>
  )
}
