import React, { Suspense } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getToolsByCategory } from '@/lib/tools'
import { CATEGORY_PILLARS, CATEGORY_MAP } from '@/lib/categories'
import ToolsClient from '../../ToolsClient'
import TOOL_FILES from '@/lib/tool-registry.json'

interface Props {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pillar = CATEGORY_PILLARS[params.slug]
  if (!pillar) return {}

  return {
    title: pillar.title,
    description: pillar.description,
    keywords: pillar.keywords,
    alternates: {
      canonical: `https://wtkpro.site/tools/category/${params.slug}/`,
    }
  }
}

export default function CategoryPillarPage({ params }: Props) {
  const categoryName = CATEGORY_MAP[params.slug]
  if (!categoryName) notFound()

  const tools = getToolsByCategory(categoryName).map(tool => ({
    ...tool,
    isComingSoon: !(TOOL_FILES as Record<string, string>)[tool.slug]
  }))

  return (
    <main className="min-h-screen pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 pt-12">
        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 tracking-tighter">
          {categoryName}
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
          {CATEGORY_PILLARS[params.slug].description}
        </p>
      </div>

      {/* ToolsClient reads useSearchParams (Phase 2 ?q= search); without a
          Suspense boundary, static generation of category pages fails with
          missing-suspense-with-csr-bailout and the whole deploy breaks. */}
      <Suspense>
        <ToolsClient
          initialTools={tools}
          isSubPage={true}
          title={`${categoryName} Suite`}
        />
      </Suspense>
    </main>
  )
}

export async function generateStaticParams() {
  return Object.keys(CATEGORY_MAP).map((slug) => ({
    slug: slug,
  }))
}
