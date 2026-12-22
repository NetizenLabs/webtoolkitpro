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
        <PersonalizationDashboard allTools={tools.map((t) => ({ slug: t.slug, name: t.name }))} />
      </div>
      <Suspense>
        <ToolsClient initialTools={tools} />
      </Suspense>
    </>
  )
}
