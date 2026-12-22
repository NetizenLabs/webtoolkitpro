import React from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from '@/components/ui/NativeLink'
import { GUIDES_DATA } from '@/lib/guides-data'
import { getToolBySlug } from '@/lib/tools'
import { getPostBySlug } from '@/lib/blog'
import RelatedToolsInline from '@/components/blog/RelatedToolsInline'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import { BookOpen, CheckCircle2, ChevronRight, Zap } from 'lucide-react'
import AdSlot from '@/components/ads/AdSlot'

interface GuidePageProps {
  params: {
    topic: string
  }
}

export async function generateStaticParams() {
  return GUIDES_DATA.map((guide) => ({
    topic: guide.slug,
  }))
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const guide = GUIDES_DATA.find((g) => g.slug === params.topic)
  if (!guide) return {}

  const url = `https://wtkpro.site/guides/${guide.slug}/`

  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      url: url,
      type: 'article',
    }
  }
}

export default async function GuidePage({ params }: GuidePageProps) {
  const guide = GUIDES_DATA.find((g) => g.slug === params.topic)
  if (!guide) notFound()

  // Resolve tools
  const tools = guide.toolSlugs
    .map(tSlug => getToolBySlug(tSlug))
    .filter((t): t is NonNullable<typeof t> => t !== undefined && t !== null)

  // Resolve articles
  const articles = await Promise.all(
    guide.articleSlugs.map(async (slug) => {
      const post = await getPostBySlug(slug)
      return post
    })
  )
  const validArticles = articles.filter((a): a is NonNullable<typeof a> => a !== undefined && a !== null)

  // Generate FAQ Schema
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a
      }
    }))
  }

  return (
    <div className="guide-prose min-h-screen pt-10 pb-20">
      <BreadcrumbSchema name={guide.title} slug={`guides/${guide.slug}`} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-[960px] mx-auto px-4 sm:px-6">
        
        {/* Back Link */}
        <Link href="/guides/" className="inline-flex items-center gap-2 min-h-11 text-[13px] text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <BookOpen className="w-4 h-4" /> All Hubs
        </Link>

        {/* Hero Section */}
        <div className="mb-12 max-w-[760px]">
          <div className="badge-pill mb-5">
            Last Updated: {new Date(guide.lastUpdated).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </div>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] mb-4 leading-[1.15]">
            {guide.title}
          </h1>
          <p className="text-[15px] text-muted-foreground leading-relaxed max-w-3xl">
            {guide.leadAnswer ?? guide.description}
          </p>
          {guide.author && (
            <p className="mt-4 text-[13px] text-muted-foreground">
              By <Link href="/author/" className="underline">{guide.author}</Link>
              {' · '}Reviewed {new Date(guide.lastUpdated).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
          )}
          {guide.sections && guide.sections.length > 0 && (
            <nav aria-label="Table of contents" className="mt-8">
              <ul className="space-y-1 text-sm">
                {guide.sections.map((section) => (
                  <li key={section.heading}>
                    <a href={`#${section.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} className="inline-flex items-center min-h-10 text-muted-foreground hover:text-foreground underline underline-offset-4">
                      {section.heading}
                    </a>
                  </li>
                ))}
                <li><a href="#articles" className="inline-flex items-center min-h-10 text-muted-foreground hover:text-foreground underline underline-offset-4">Core Concepts &amp; Tutorials</a></li>
                <li><a href="#tools" className="inline-flex items-center min-h-10 text-muted-foreground hover:text-foreground underline underline-offset-4">Practical Tools</a></li>
                <li><a href="#faq" className="inline-flex items-center min-h-10 text-muted-foreground hover:text-foreground underline underline-offset-4">Frequently Asked Questions</a></li>
              </ul>
            </nav>
          )}
        </div>

        {guide.sections?.map((section) => (
          <section key={section.heading} id={section.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')} className="mb-12 max-w-3xl">
            <h2 className="text-[22px] font-semibold tracking-[-0.02em] mb-4">{section.heading}</h2>
            {section.body.map((paragraph, idx) => (
              <p key={idx} className="text-[15px] text-muted-foreground leading-relaxed mb-4">{paragraph}</p>
            ))}
          </section>
        ))}

        {/* What You'll Learn */}
        <div className="rounded-[10px] border border-[var(--border)] bg-[var(--panel)] p-6 md:p-8 mb-14">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] mb-6">What you&apos;ll learn in this guide</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {guide.whatYouWillLearn.map((item, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <CheckCircle2 className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" strokeWidth={1.5} />
                <span className="text-[14px] leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Ad Slot - Top */}
        <AdSlot minHeight="90px" className="mb-14" />

        {/* Article Cluster */}
        <div className="mb-16" id="articles">
          <h2 className="text-[22px] font-semibold tracking-[-0.02em] mb-6 flex items-center gap-3">
            <span className="text-[13px] font-mono text-muted-foreground">01</span>
            Core Concepts & Tutorials
          </h2>
          <div className="hairline-grid grid-cols-1 md:grid-cols-2">
            {validArticles.map((article, idx) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}/`}
                className="group flex flex-col p-6 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="badge-pill">
                    Part {idx + 1}
                  </span>
                  <span className="text-[12px] font-mono text-muted-foreground">
                    {article.readTime}
                  </span>
                </div>
                <h3 className="text-[16px] font-medium tracking-[-0.01em] mb-2 leading-snug">
                  {article.title}
                </h3>
                <p className="text-[13.5px] text-muted-foreground leading-relaxed mb-6 flex-grow">
                  {article.description}
                </p>
                <div className="mt-auto flex items-center text-[13px] font-medium gap-1.5">
                  Read Article <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Tools Section */}
        <div className="mb-16" id="tools">
          <h2 className="text-[22px] font-semibold tracking-[-0.02em] mb-6 flex items-center gap-3">
            <span className="text-[13px] font-mono text-muted-foreground">02</span>
            Practical Tools
          </h2>
          <p className="text-[15px] text-muted-foreground leading-relaxed mb-6 max-w-2xl">
            Apply what you&apos;ve learned. These client-side tools are relevant to this topic cluster and process all data securely in your browser.
          </p>
          <RelatedToolsInline tools={tools} />
        </div>

        {/* Ad Slot - Middle */}
        <AdSlot minHeight="90px" className="mb-14" />

        {/* Quick Reference Table */}
        <div className="mb-16">
          <h2 className="text-[22px] font-semibold tracking-[-0.02em] mb-6 flex items-center gap-3">
            <span className="text-[13px] font-mono text-muted-foreground">03</span>
            Quick Reference
          </h2>
          <div className="border border-[var(--border)] rounded-[10px] overflow-hidden">
            <div className="bg-[var(--panel)] px-5 py-4 border-b border-[var(--border)]">
              <h3 className="text-[14px] font-medium">{guide.quickReference.title}</h3>
            </div>
            <div className="divide-y divide-[var(--border)]">
              {guide.quickReference.rows.map((row, idx) => (
                <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 px-5 py-4 transition-colors hover:bg-[var(--panel)]">
                  <div className="font-mono text-[13px] mb-1.5 sm:mb-0 sm:pr-4 flex items-center min-w-0">
                    {row.key}
                  </div>
                  <div className="sm:col-span-2 text-[13.5px] text-muted-foreground flex items-center min-w-0">
                    {row.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-14" id="faq">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] mb-6">Frequently Asked Questions</h2>
          <div className="border-t border-[var(--border)]">
            {guide.faqs.map((faq, idx) => (
              <div key={idx} className="py-6 border-b border-[var(--border)]">
                <h3 className="font-medium text-[16px] tracking-[-0.01em] mb-2 flex items-start gap-3">
                  <span className="text-muted-foreground font-mono text-[13px] mt-0.5">Q.</span>
                  {faq.q}
                </h3>
                <div className="text-muted-foreground text-[14px] leading-relaxed flex items-start gap-3">
                  <span className="text-muted-foreground font-mono text-[13px] mt-0.5">A.</span>
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
          {guide.sources && guide.sources.length > 0 && (
            <p className="mt-8 text-[13px] text-muted-foreground">Sources: {guide.sources.join(' · ')}</p>
          )}
        </div>

      </div>
    </div>
  )
}
