import React from 'react'
import { Metadata } from 'next'
import Link from '@/components/ui/NativeLink';
import { getToolsByCategory, getCategories } from '@/lib/tools'
import { ArrowRight, Zap, Star, Shield, Code2 } from 'lucide-react'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import DynamicIcon from '@/components/ui/DynamicIcon'
import { CATEGORY_PILLARS, CATEGORY_MAP } from '@/lib/categories'

interface HubPageProps {
  params: {
    category: string
  }
}

export async function generateStaticParams() {
  const categories = Object.keys(CATEGORY_MAP)
  return categories.map((cat) => ({
    category: cat,
  }))
}

export async function generateMetadata({ params }: HubPageProps): Promise<Metadata> {
  const pillar = CATEGORY_PILLARS[params.category]
  const name = CATEGORY_MAP[params.category] || params.category
  
  const title = pillar?.title || `${name} Tools - Professional Developer Suite | WebToolkit Pro`
  const description = pillar?.description || `Access a professional suite of ${name} tools. Secure, client-side utilities for modern engineering workflows.`

  return {
    title,
    description,
    keywords: pillar?.keywords,
    alternates: {
      canonical: `https://wtkpro.site/tools/hub/${params.category}/`,
    }
  }
}

const HUB_FEATURED: Record<string, { name: string; href: string; desc: string }[]> = {
  'developer-tools': [
    { name: '.htaccess tester and generator', href: '/tools/htaccess-generator/', desc: 'Test RewriteRule and 301 redirect rules before you deploy them.' },
    { name: 'Base64 encoder and decoder', href: '/tools/base64-encoder-decoder/', desc: 'Encode and decode Base64 text and data URIs in your browser.' },
    { name: 'Diff checker', href: '/tools/diff-checker/', desc: 'Compare text and code side by side with a unified diff.' },
    { name: 'Cron expression generator', href: '/tools/cron-generator/', desc: 'Build and explain five-field crontab schedules.' },
    { name: 'CSV to JSON converter', href: '/tools/csv-json-xml-converter/', desc: 'Convert CSV, JSON and XML, including nested JSON flattened to columns.' },
  ],
  'seo-tools': [
    { name: 'Robots.txt validator and tester', href: '/tools/robots-txt-toolkit/', desc: 'Validate robots.txt syntax and test which URLs a crawler may fetch.' },
    { name: 'Redirect checker', href: '/tools/redirect-checker/', desc: 'Trace 301, 302 and 307 redirect chains hop by hop.' },
    { name: 'JSON-LD schema generator', href: '/tools/schema-markup-generator/', desc: 'Build FAQPage, BreadcrumbList and Organization structured data.' },
  ],
  'design-tools': [
    { name: 'Favicon generator', href: '/tools/favicon-generator/', desc: 'Generate favicon sizes 16, 32, 48, 180 and 512 from one image.' },
    { name: 'PX to REM converter', href: '/tools/px-rem-converter/', desc: 'Convert px to rem and back at any root font size; 16px = 1rem by default.' },
    { name: 'EXIF metadata viewer and stripper', href: '/tools/exif-metadata-viewer/', desc: 'View GPS and camera tags in a photo and download a clean copy.' },
  ],
  'content-utilities': [
    { name: 'Text case converter', href: '/tools/text-case-formatter/', desc: 'Convert text between upper, lower, title, sentence and other cases.' },
  ],
}

export default function HubPage({ params }: HubPageProps) {
  const name = CATEGORY_MAP[params.category] || params.category
  const tools = getToolsByCategory(params.category)

  const hubSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    'name': `${name} Tools Hub`,
    'description': `A specialized collection of ${name} utilities for web developers.`,
    'url': `https://wtkpro.site/tools/hub/${params.category}/`,
    'hasPart': tools.map(t => ({
      '@type': 'SoftwareApplication',
      'name': t.name,
      'url': `https://wtkpro.site/tools/${t.slug}/`
    }))
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8">
      <BreadcrumbSchema name={`${name} Hub`} slug={`hub/${params.category}`} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hubSchema) }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Hub Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#00D4B4] text-[#0D1117] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-6">
            <Zap className="w-4 h-4 fill-current" /> Topical Hub
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white mb-6 tracking-tight">
            The {name} Suite
          </h1>
          <p className="text-xl text-gray-500 dark:text-[#8A9BBE] max-w-2xl mx-auto leading-relaxed">
            A comprehensive cluster of professional-grade {name.toLowerCase()} utilities designed for speed, accuracy, and total privacy.
          </p>
        </div>

        {HUB_FEATURED[params.category] && (
          <nav aria-label="Start with these tools" className="mb-12 text-left">
            <h2 className="text-xl font-bold dark:text-white mb-4">Start with these {name.toLowerCase()}</h2>
            <ul className="space-y-2">
              {HUB_FEATURED[params.category].map((f) => (
                <li key={f.href} className="text-gray-600 dark:text-[#8A9BBE]">
                  <Link href={f.href} className="font-semibold text-gray-900 dark:text-white hover:underline">{f.name}</Link>
                  {' — '}{f.desc}
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map((tool) => {
            return (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}/`}
                className="group bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-gray-100 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:shadow-blue-500/5 hover:-translate-y-2 transition-all duration-300 flex flex-col items-start"
              >
                <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  <DynamicIcon name={tool.icon || 'Zap'} className="w-8 h-8 text-[#00D4B4]" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-[#00D4B4] transition-colors">
                  {tool.name}
                </h3>
                <p className="text-gray-500 dark:text-[#8A9BBE] text-sm leading-relaxed mb-8 line-clamp-2">
                  {tool.content?.description || tool.function?.primary}
                </p>
                <div className="mt-auto flex items-center gap-2 text-[#00D4B4] font-black uppercase tracking-widest text-xs">
                  Launch Tool <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            )
          })}
        </div>

        {/* Cluster Benefits */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-gray-100 dark:border-slate-800 pt-24">
           <div className="space-y-4">
              <div className="w-12 h-12 bg-[#00D4B4]/10 rounded-xl flex items-center justify-center">
                 <Shield className="w-6 h-6 text-[#00D4B4]" />
              </div>
              <h3 className="text-xl font-bold dark:text-white">Secure Processing</h3>
              <p className="text-sm text-gray-500 dark:text-[#8A9BBE] leading-relaxed">Most tools in the {name} suite process data locally in your browser; tools that must check a live URL or domain say so on the page.</p>
           </div>
           <div className="space-y-4">
              <div className="w-12 h-12 bg-amber-50 dark:bg-amber-900/10 rounded-xl flex items-center justify-center">
                 <Star className="w-6 h-6 text-amber-500" />
              </div>
              <h3 className="text-xl font-bold dark:text-white">V8 Optimized</h3>
              <p className="text-sm text-gray-500 dark:text-[#8A9BBE] leading-relaxed">Engineered for high-performance handling of large payloads with minimal latency.</p>
           </div>
           <div className="space-y-4">
              <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/10 rounded-xl flex items-center justify-center">
                 <Code2 className="w-6 h-6 text-indigo-500" />
              </div>
              <h3 className="text-xl font-bold dark:text-white">Developer First</h3>
              <p className="text-sm text-gray-500 dark:text-[#8A9BBE] leading-relaxed">Semantic output and keyboard-optimized interfaces for professional engineering workflows.</p>
           </div>
        </div>

        {/* SEO Content Block (Resolves Thin Content Penalty across all Hubs) */}
        <section className="mt-32 max-w-4xl mx-auto border-t border-gray-100 dark:border-slate-800 pt-16 pb-12 prose dark:prose-invert">
           <h2 className="text-3xl font-black text-center mb-12 dark:text-white uppercase tracking-tight">{name} Hub: Technical Guide & FAQ</h2>
           
           <div className="space-y-8">
              <div>
                 <h3 className="text-xl font-bold dark:text-white mb-3">What are the WebToolkit Pro {name} utilities?</h3>
                 <p className="text-gray-600 dark:text-[#8A9BBE] leading-relaxed">
                    The {name} suite is a curated collection of professional-grade developer tools engineered specifically for modern software architecture. As web development frameworks become increasingly complex, developers require immediate, offline access to data formatters, cryptographic validators, and network testing utilities. This hub centralizes the most critical {name.toLowerCase()} tools into a single, high-performance interface, allowing you to debug, convert, and analyze your payloads without ever leaving your browser.
                 </p>
              </div>

              <div>
                 <h3 className="text-xl font-bold dark:text-white mb-3">How does zero-knowledge processing work?</h3>
                 <p className="text-gray-600 dark:text-[#8A9BBE] leading-relaxed">
                    Most tools in the {name} hub process pasted input locally in your browser, so code, tokens and config files are not uploaded. The exceptions are tools that inherently check a live URL, domain or server response — those state it on the page before you run them. Local processing reduces exposure; it is not by itself a compliance certification.
                 </p>
              </div>

              <div>
                 <h3 className="text-xl font-bold dark:text-white mb-3">Are there file size limits or API rate limits?</h3>
                 <p className="text-gray-600 dark:text-[#8A9BBE] leading-relaxed">
                    Because the WebToolkit Pro {name} utilities do not rely on expensive backend servers for data processing, there are no artificial API rate limits, paywalls, or subscription tiers to worry about. You can run hundreds of concurrent data transformations without any throttling. Furthermore, since the computations run via your local CPU, you can process multi-megabyte JSON files, massive SQL dumps, or highly complex Regular Expressions instantaneously. The only limit is your device&apos;s available memory.
                 </p>
              </div>

              <div>
                 <h3 className="text-xl font-bold dark:text-white mb-3">How do I integrate these tools into my daily workflow?</h3>
                 <p className="text-gray-600 dark:text-[#8A9BBE] leading-relaxed">
                    We designed the {name} suite for maximum efficiency. Every tool features an intuitive, keyboard-first interface. You can rapidly paste your payload, let the V8 engine execute the transformation, and copy the results directly back to your IDE. For advanced users, we recommend bookmarking this specific hub so you always have immediate access to your preferred {name.toLowerCase()} utilities during your next debugging session.
                 </p>
              </div>
           </div>
        </section>
      </div>
    </div>
  )
}
