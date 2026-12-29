import React from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getToolBySlug, getTools, getRelatedTools } from '@/lib/tools'
import { getContract } from '@/lib/tool-contracts'
import { generateSoftwareSchema, generateFAQSchema, generateHowToSchema } from '@/lib/seo/schema'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import { CATEGORY_MAP } from '@/lib/categories'
import ShareToolButton from '@/components/tools/ShareToolButton'
import PilotToolLayout from '@/components/tools/PilotToolLayout'
import PilotInputBridge from '@/components/tools/PilotInputBridge'

interface ToolPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  // Exclude coming-soon tools: without a registry entry ToolRenderer renders
  // a "Failed to Load Component" box, so a static page for one is an
  // indexable broken page (live 2026-12-10: critical-css-gen,
  // local-business-schema, review-schema all 200 + index,follow + failure box).
  const tools = getTools().filter((tool) => !tool.isComingSoon)
  return tools.map((tool) => ({
    slug: tool.slug,
  }))
}

// Fully static: tool content only changes on deploy, so no ISR.
// Daily revalidation counted an ISR read on every crawler/bot hit and
// pushed the Vercel free team toward its ISR Reads limit (2026-12-29).
export const dynamic = 'force-static'

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const tool = getToolBySlug(params.slug)
  if (!tool) return {}

  const brandSuffix = ' | WTK Pro'
  // Exact-query title from the registry is used verbatim (Phase 1 data
  // contract). The old logic discarded it whenever title+suffix exceeded
  // 60 chars and fell back to the generic tool name, which is why enriched
  // titles from PR #11 never reached the <title> tag. Append the brand
  // suffix only when it fits; never replace the exact title.
  let title = tool.meta?.title || `${tool.name} | Professional Online ${tool.category}`
  if (!title.endsWith(brandSuffix) && (title.length + brandSuffix.length) <= 60) {
    title += brandSuffix
  }

  let description = tool.content?.description || `Free online ${tool.name}. Secure, private, and fast developer utility.`
  
  // Truncate description gracefully if necessary
  if (description.length > 155) {
    const truncated = description.substring(0, 155)
    let cut = truncated.slice(0, truncated.lastIndexOf(' ')).trim()
    // Don't end on a dangling dash/comma/semicolon/colon: the old code turned
    // "...copied out of a log —" into "...log —." on /tools/json-formatter/
    cut = cut.replace(/[\s,;:—–-]+$/, '')
    description = cut.endsWith('.') ? cut : `${cut}.`
  }
  
  // Use dedicated keywords if available, fallback to tags
  const keywords = tool.content?.keywords 
    ? (Array.isArray(tool.content.keywords) ? tool.content.keywords.join(', ') : tool.content.keywords)
    : tool.tags.join(', ')

  return {
    title,
    description,
    authors: [{ name: 'Abu Sufyan' }],
    alternates: {
      canonical: `https://wtkpro.site/tools/${tool.slug}/`,
    },
    keywords,
    openGraph: {
      title,
      description,
      url: `https://wtkpro.site/tools/${tool.slug}/`,
      siteName: 'WebToolkit Pro',
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: 'https://wtkpro.site/og-image.jpg?v=6',
          width: 1200,
          height: 630,
          alt: tool.name,
        }
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['https://wtkpro.site/og-image.jpg?v=6'],
    },

  }
}

import DeveloperToolLayout from '@/components/tools/layouts/DeveloperToolLayout'
import DefaultToolLayout from '@/components/tools/layouts/DefaultToolLayout'
import DesignToolLayout from '@/components/tools/layouts/DesignToolLayout'
import SEOToolLayout from '@/components/tools/layouts/SEOToolLayout'
import TextToolLayout from '@/components/tools/layouts/TextToolLayout'

export default function ToolPage({ params }: ToolPageProps) {
  const tool = getToolBySlug(params.slug)
  if (!tool) notFound()

  const categorySlug = Object.keys(CATEGORY_MAP).find(key => CATEGORY_MAP[key] === tool.category) || 'developer-tools'
  const softwareSchema = generateSoftwareSchema(tool)

  // Phase 3 pilot (2026-12-22): contract-complete tools use the pilot
  // template with minimal props. Everything else keeps its existing
  // category layout unchanged (plus the invisible pipeline receiver below).
  const contract = getContract(tool.slug)
  if (contract) {
    const resolveNames = (slugs: string[]) =>
      slugs
        .map((slug) => getToolBySlug(slug))
        .filter((t): t is NonNullable<typeof t> => Boolean(t) && !t.isComingSoon)
        .map((t) => ({ slug: t.slug, name: t.name }))
    return (
      <>
        <PilotInputBridge />
        <PilotToolLayout
          slug={tool.slug}
          name={tool.name}
          h1={tool.content?.title || tool.name}
          category={tool.category}
          categorySlug={categorySlug}
          contract={contract}
          faq={tool.content?.faq ?? []}
          related={resolveNames(contract.related)}
          sendTo={resolveNames(contract.io.sendTo)}
          softwareSchema={softwareSchema}
        />
      </>
    )
  }

  const relatedTools = getRelatedTools(tool)
  const faqSchema = tool.content?.faq?.length ? generateFAQSchema(tool.content.faq.map((f: any) => ({ question: f.question, answer: f.answer }))) : null;
  const howToSchema = generateHowToSchema(tool);

  const layoutProps = {
    tool,
    categorySlug,
    relatedTools,
    softwareSchema
  }

  // Dispatcher Pattern: Break the DOM footprint based on category
  const renderLayout = () => {
    switch (tool.category) {
      case 'Developer Tools':
      case 'Security Tools':
      case 'Network & Performance':
        return <DeveloperToolLayout {...layoutProps} />
      case 'Design Tools':
        return <DesignToolLayout {...layoutProps} />
      case 'SEO Tools':
        return <SEOToolLayout {...layoutProps} />
      case 'Text Tools':
        return <TextToolLayout {...layoutProps} />
      default:
        return <DefaultToolLayout {...layoutProps} />
    }
  }

  return (
    <>
      {/* Pipeline receiver: lets "Send output to…" from a pilot tool land
          here too. Renders nothing; no visual change. */}
      <PilotInputBridge />
      <BreadcrumbSchema name={tool.name} slug={`tools/${tool.slug}`} />
      <ShareToolButton slug={tool.slug} name={tool.name} />
      {renderLayout()}
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {howToSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
        />
      )}
    </>
  )
}
