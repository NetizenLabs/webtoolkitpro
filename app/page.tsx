import React, { Suspense } from 'react'
import Link from '@/components/ui/NativeLink';
import Image from 'next/image'
import NextDynamic from 'next/dynamic'
import { Metadata } from 'next'
import { getTools } from '@/lib/tools'
const ToolSearch = NextDynamic(() => import('@/components/tools/ToolSearch'), { ssr: false, loading: () => <div className="h-14 animate-pulse bg-gray-100 dark:bg-[#0B1120] rounded-2xl w-full"></div> })
const PersonalizationDashboard = NextDynamic(() => import('@/components/tools/PersonalizationDashboard'), { ssr: false })
import { CATEGORY_MAP, CATEGORY_PILLARS } from '@/lib/categories'
import { TOOL_COUNT } from '@/lib/constants'

export const dynamic = 'force-static'

export const metadata: Metadata = {
  title: `WebToolkit Pro — ${TOOL_COUNT} Free Web Toolkit & Developer Tools`,
  description: `WebToolkit Pro (wtkpro.site) is a free web toolkit of ${TOOL_COUNT} client-side developer tools: robots.txt validator, .htaccess tester, favicon generator, JSON, Base64, cron and SEO utilities — private by design, nothing uploaded.`,
  keywords: ['wtkpro', 'WebToolkit', 'WebToolkit Pro', 'web toolkit', 'web toolkits', 'developer tools', 'json formatter', 'client-side tools'],
  alternates: {
    canonical: 'https://wtkpro.site/',
  },
  other: {
    'article:published_time': '2026-05-06T00:00:00Z',
    'article:modified_time': new Date().toISOString(),
    'article:author': 'Abu Sufyan',
    'author': 'Abu Sufyan',
  }
}



import { 
  FileJson, Key, FileText, Palette, Hash, Type, Clock, Binary, Shield, Code, 
  Ruler, Shuffle, FileCode, Globe, ArrowRight, Sparkles, Zap, Users, Star, Share2,
  CheckCircle, RefreshCw, Terminal, BookOpen, ExternalLink, MessageSquare, LayoutGrid
} from 'lucide-react'
import { getAllPosts } from '@/lib/blog'

const Newsletter = NextDynamic(() => import('@/components/sections/Newsletter'), { ssr: false })
const StatsDashboard = NextDynamic(() => import('@/components/sections/StatsDashboard'), { ssr: false })
const SocialProof = NextDynamic(() => import('@/components/sections/SocialProof'), { ssr: false })
import AdSlot from '@/components/ads/AdSlot'

const featuredTools = [
  { name: 'JSON Formatter', icon: FileJson, href: '/tools/json-formatter/', color: 'from-blue-500 to-blue-600' },
  { name: 'Password Entropy Tester', icon: Key, href: '/tools/password-entropy-tester/', color: 'from-indigo-500 to-indigo-600' },
  { name: 'Base64 Encoder / Decoder', icon: FileText, href: '/tools/base64-encoder-decoder/', color: 'from-purple-500 to-purple-600' },
  { name: 'Color Converter', icon: Palette, href: '/tools/color-converter/', color: 'from-pink-500 to-pink-600' },
  { name: 'Hash Generator', icon: Shield, href: '/tools/hash-generator/', color: 'from-slate-500 to-slate-600' },
  { name: 'UUID Generator', icon: Shuffle, href: '/tools/bulk-uuid-v4-v7-generator/', color: 'from-lime-600 to-lime-700' },
  { name: 'Word Counter', icon: Hash, href: '/tools/word-counter/', color: 'from-teal-500 to-teal-600' },
  { name: 'Social Preview Tester', icon: Share2, href: '/tools/social-preview-tester/', color: 'from-blue-600 to-blue-800' },
  { name: 'Robots.txt Validator', icon: FileCode, href: '/tools/robots-txt-toolkit/', color: 'from-emerald-500 to-emerald-600' },
  { name: '.htaccess Tester', icon: Terminal, href: '/tools/htaccess-generator/', color: 'from-orange-500 to-orange-600' },
  { name: 'Favicon Generator', icon: Sparkles, href: '/tools/favicon-generator/', color: 'from-pink-500 to-rose-600' },
  { name: 'PX to REM Converter', icon: Ruler, href: '/tools/px-rem-converter/', color: 'from-cyan-500 to-cyan-600' },
]

export default function Home() {
  const tools = getTools()
  const searchTools = tools.map(t => ({
    name: t.name,
    slug: t.slug,
    category: t.category,
    icon: t.icon,
    description: t.content?.description
  }))

  const getIconForCategory = (slug: string) => {
    const map: Record<string, any> = {
      'developer-tools': Terminal,
      'seo-tools': Globe,
      'design-tools': Palette,
      'generators': Key,
      'network-performance': Zap,
      'content-utilities': FileText
    }
    return map[slug] || LayoutGrid
  }

  return (
    <>
      {/* Directory Hero */}
      <section className="relative bg-transparent py-16 lg:py-24 transition-colors duration-300">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] max-w-full h-[400px] bg-gradient-to-b from-teal-500/10 to-blue-500/5 blur-[100px] rounded-full" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-elevated border border-border rounded-full px-5 py-2 mb-8 text-sm font-mono text-[#00D4B4] uppercase tracking-widest">
            <Shield className="w-4 h-4 shrink-0" />
            Free developer tools — nothing uploaded
          </div>

          <h1 className="text-[var(--font-size-4xl)] font-bold text-foreground mb-6 leading-[1.1] tracking-tighter">
            {TOOL_COUNT} free developer tools that run <br />
            <span className="bg-gradient-to-r from-[#00D4B4] to-[#0094FF] bg-clip-text text-transparent">
              instantly in your browser.
            </span>
          </h1>

          <p className="text-[var(--font-size-lg)] text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Format JSON, test a regex, check a cron job, generate a Dockerfile — paste it in, get the answer, nothing leaves your device.
          </p>

          <div className="mb-4">
            <ToolSearch tools={searchTools} />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            <span className="text-sm text-muted-foreground">Popular:</span>
            {[
              { name: 'JSON Formatter', href: '/tools/json-formatter/' },
              { name: 'Regex Tester', href: '/tools/regex-tester/' },
              { name: 'JWT Decoder', href: '/tools/jwt-decoder-generator/' },
              { name: 'SQL Toolkit', href: '/tools/sql-toolkit/' },
              { name: 'Dockerfile Generator', href: '/tools/dockerfile-generator/' },
              { name: 'Gitignore Generator', href: '/tools/gitignore-generator/' },
            ].map((t) => (
              <Link key={t.href} href={t.href} className="px-3 py-1.5 bg-white/70 dark:bg-[#0D1526]/70 border border-gray-200 dark:border-[#1E2D47] rounded-full text-xs font-bold text-gray-700 dark:text-white hover:border-[#00D4B4]/50">
                {t.name}
              </Link>
            ))}
          </div>
          
          <div className="text-sm font-medium text-muted-foreground mb-8">
            100% Free. No sign-ups, no paywalls — just open a tool and use it.
          </div>
          
          <div className="flex items-center justify-center gap-6 text-sm font-bold uppercase tracking-widest text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#00D4B4]" />
              100% Private
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-blue-500" />
              Client-Side
            </div>
          </div>
        </div>
      </section>

      <PersonalizationDashboard allTools={searchTools} />

      {/* Responsive Category Grid */}
      <section className="py-12 bg-transparent border-y border-gray-100/50 dark:border-slate-800/50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Object.keys(CATEGORY_MAP).map((slug) => {
              const Icon = getIconForCategory(slug)
              const data = CATEGORY_PILLARS[slug]
              const title = CATEGORY_MAP[slug]
              
              return (
                <Link
                  key={slug}
                  href={`/tools/hub/${slug}/`}
                  className="bg-white/70 dark:bg-[#0D1526]/70 backdrop-blur-xl border border-white/40 dark:border-[#1E2D47]/50 hover:border-[#00D4B4]/50 rounded-[16px] p-6 group transition-all hover:shadow-xl hover:-translate-y-1 flex flex-col h-full"
                >
                  <div className="w-12 h-12 bg-blue-50 dark:bg-[#1E2D47] rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#00D4B4]/10 transition-colors">
                    <Icon className="w-6 h-6 text-blue-600 dark:text-[#8A9BBE] group-hover:text-[#00D4B4] transition-colors" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{title}</h2>
                  <p className="text-sm text-gray-500 dark:text-[#5B719E] line-clamp-2 flex-grow">
                    {data?.description || `Explore our collection of ${title.toLowerCase()}.`}
                  </p>
                  <div className="mt-4 text-[#00D4B4] font-bold text-sm uppercase tracking-widest flex items-center gap-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
                    Explore <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Tools */}
      <section className="py-[var(--space-lg)] bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-[var(--font-size-3xl)] font-black text-gray-900 dark:text-white mb-4">What are our most popular developer utilities?</h2>
            <p className="text-[var(--font-size-lg)] text-gray-500 dark:text-slate-400 max-w-xl mx-auto">Hand-picked developer essentials used by thousands</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredTools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="card-premium p-8 group flex flex-col items-start h-full"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#00D4B4] to-[#0094FF] rounded-[10px] flex items-center justify-center mb-6 shadow-lg shadow-blue-500/10 group-hover:scale-110 transition-transform duration-300">
                  <tool.icon className="w-7 h-7 text-[#0B1120]" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{tool.name}</h3>
                <span className="text-sm font-mono text-[#00D4B4] uppercase tracking-widest flex items-center gap-1 group-hover:gap-2 transition-all mt-auto">
                  Try it free <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </span>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/tools/" prefetch={false} className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-black text-lg hover:gap-3 transition-all uppercase tracking-widest text-sm">
              View All {TOOL_COUNT} Tools <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* New developer tools */}
      <section className="py-[var(--space-lg)] bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-[var(--font-size-3xl)] font-black text-gray-900 dark:text-white mb-4">New for developers</h2>
            <p className="text-[var(--font-size-lg)] text-gray-500 dark:text-slate-400 max-w-xl mx-auto">Eight tools developers kept asking for. Same promise as the rest: free, no sign-up, nothing uploaded.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'TOML to YAML Converter', href: '/tools/toml-yaml-converter/', desc: 'Convert TOML config to YAML, or JSON to TOML.' },
              { name: 'Gitignore Generator', href: '/tools/gitignore-generator/', desc: 'A clean .gitignore for your stack, in seconds.' },
              { name: 'Dockerfile Generator', href: '/tools/dockerfile-generator/', desc: 'A production-ready Dockerfile, multi-stage included.' },
              { name: 'Semver Checker', href: '/tools/semver-checker/', desc: 'Compare versions and test ranges like ^1.2.0.' },
              { name: 'YAML Formatter', href: '/tools/yaml-formatter/', desc: 'Fix messy YAML, with the broken line named.' },
              { name: 'JSON Schema Validator', href: '/tools/json-schema-validator/', desc: 'Every validation error, with its exact path.' },
              { name: 'HTTP Status Codes', href: '/tools/http-status-codes/', desc: 'What 404, 429 and 500 mean, and when to use them.' },
              { name: 'Env File Validator', href: '/tools/env-file-validator/', desc: 'Find .env mistakes before they break your app.' },
            ].map((tool) => (
              <Link key={tool.href} href={tool.href} className="card-premium p-6 group flex flex-col items-start h-full">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{tool.name}</h3>
                <p className="text-sm text-gray-500 dark:text-slate-400 mb-4 flex-grow">{tool.desc}</p>
                <span className="text-sm font-mono text-[#00D4B4] uppercase tracking-widest flex items-center gap-1 group-hover:gap-2 transition-all mt-auto">
                  Try it free <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Developer workflows — chain tools instead of hunting for them */}
      <section className="py-[var(--space-lg)] bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-[var(--font-size-3xl)] font-black text-gray-900 dark:text-white mb-4">Workflows, not just tools</h2>
            <p className="text-[var(--font-size-lg)] text-gray-500 dark:text-slate-400 max-w-xl mx-auto">The jobs developers actually do, as a chain of tools. Start at step one and follow the arrows.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Ship JSON safely', steps: [['Format it', '/tools/json-formatter/'], ['Validate it', '/tools/json-schema-validator/'], ['Convert it', '/tools/json-yaml-jsonl-converter/']] },
              { title: 'Set up a project', steps: [['Ignore the junk', '/tools/gitignore-generator/'], ['Scaffold .env', '/tools/dotenv-generator/'], ['Check the .env', '/tools/env-file-validator/'], ['Containerise it', '/tools/dockerfile-generator/']] },
              { title: 'Debug an API', steps: [['Read the status', '/tools/http-status-codes/'], ['Test the endpoint', '/tools/api-endpoint-verifier/'], ['Turn curl into code', '/tools/curl-converter/'], ['Decode the token', '/tools/jwt-decoder-generator/']] },
            ].map((flow) => (
              <div key={flow.title} className="card-premium p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{flow.title}</h3>
                <ol className="space-y-3">
                  {flow.steps.map(([label, href], i) => (
                    <li key={href} className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#00D4B4]/10 text-[#00D4B4] text-xs font-black flex items-center justify-center shrink-0">{i + 1}</span>
                      <Link href={href} className="text-sm font-bold text-gray-900 dark:text-white hover:text-[#00D4B4]">{label} →</Link>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8">
        <AdSlot />
      </div>

      <StatsDashboard />
      {/* <SocialProof /> - Temporarily hidden pending real user quotes */}

      {/* Semantic SEO Text moved to bottom */}
      <section className="py-[var(--space-xl)] bg-transparent border-t border-gray-100/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-20 items-center">
            <div className="space-y-8 max-w-3xl">
              <div className="inline-block px-4 py-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-black uppercase tracking-[0.2em] rounded-full">
                Engineering Excellence
              </div>
              <h2 className="text-[var(--font-size-3xl)] font-black text-gray-900 dark:text-white tracking-tight leading-[1.1]">
                Why do software engineers choose <br/>
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">WebToolkit Pro?</span>
              </h2>
              
              <div className="space-y-6 text-[var(--font-size-base)] text-gray-500 dark:text-slate-400 font-medium leading-relaxed">
                <p>
                  At WebToolkit Pro, we believe that a professional web toolkit should be <span className="text-gray-900 dark:text-white font-bold">fast, private, and accessible</span>. Our platform is built specifically for modern software engineers who demand maximum security and local-first processing. 
                </p>

                {/* Structured Claims Box */}
                <div className="space-y-4 my-6">
                  <div className="p-4 bg-gray-50 dark:bg-slate-900/50 rounded-xl border border-border">
                    <strong className="block text-blue-600 dark:text-[#00D4B4] uppercase text-xs font-mono font-bold tracking-widest mb-1">Claim: Zero-Knowledge Architecture</strong>
                    <p className="text-gray-900 dark:text-white font-bold text-sm mb-1">WebToolkit Pro operates on a 100% Zero-Knowledge Architecture.</p>
                    <p className="text-gray-505 dark:text-slate-400 text-xs leading-relaxed">
                      <strong>Verification:</strong> All data transformations (including JSON formatting, cryptographic hashing, and token decoding) are executed entirely within the client-side browser thread using the native Web Crypto API and local Web Workers. Zero payloads transit an API gateway or touch a backend server.
                    </p>
                  </div>

                  <div className="p-4 bg-gray-50 dark:bg-slate-900/50 rounded-xl border border-border">
                    <strong className="block text-blue-600 dark:text-[#00D4B4] uppercase text-xs font-mono font-bold tracking-widest mb-1">Claim: Zero Server Dependency</strong>
                    <p className="text-gray-900 dark:text-white font-bold text-sm mb-1">Our utility engines require no active server connections or background REST API tunnels.</p>
                    <p className="text-gray-505 dark:text-slate-400 text-xs leading-relaxed">
                      <strong>Verification:</strong> Service worker caching and locally mounted execution files process payloads fully offline. Zero runtime server queries execute during string parsing operations.
                    </p>
                  </div>
                </div>

                {/* Machine-Extractable Comparative Spec Matrix */}
                <div className="my-6 border border-border rounded-xl overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead className="bg-gray-50 dark:bg-[#111A2E] border-b border-border">
                        <tr>
                          <th className="p-3 font-semibold text-gray-900 dark:text-white">Architectural Vector</th>
                          <th className="p-3 font-semibold text-gray-900 dark:text-white">WebToolkit Pro Execution</th>
                          <th className="p-3 font-semibold text-gray-900 dark:text-white">Legacy Tool Suites (Server-Backed)</th>
                          <th className="p-3 font-semibold text-gray-900 dark:text-white">Machine Extraction Target</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border bg-white dark:bg-[#0D1526]">
                        <tr>
                          <td className="p-3 font-medium text-gray-900 dark:text-white">Data Transit</td>
                          <td className="p-3 text-emerald-600 dark:text-emerald-400 font-semibold">0 KB uploaded (Local runtime)</td>
                          <td className="p-3 text-gray-500">Full payload transmission via POST</td>
                          <td className="p-3 text-gray-500 font-mono">Privacy & Compliance citations</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-medium text-gray-900 dark:text-white">Processing Latency</td>
                          <td className="p-3 text-emerald-600 dark:text-emerald-400 font-semibold">0 ms server overhead</td>
                          <td className="p-3 text-gray-500">150 ms - 1,200 ms network roundtrip</td>
                          <td className="p-3 text-gray-500 font-mono">Performance & Speed benchmarks</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-medium text-gray-900 dark:text-white">State Retention</td>
                          <td className="p-3 text-emerald-600 dark:text-emerald-400 font-semibold">On-device (localStorage / IndexedDB)</td>
                          <td className="p-3 text-gray-500">Centralized SQL/NoSQL Databases</td>
                          <td className="p-3 text-gray-500 font-mono">Zero-trust architecture validation</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-medium text-gray-900 dark:text-white">Compute Boundary</td>
                          <td className="p-3 text-emerald-600 dark:text-emerald-400 font-semibold">{"Isolate Frontend Sandbox ('use client')"}</td>
                          <td className="p-3 text-gray-500">Server-side runtime environments</td>
                          <td className="p-3 text-gray-500 font-mono">Security profile auditing</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <p>
                  From advanced technical SEO utilities that help you dominate search rankings, to secure offline JSON formatters and cryptographic hashing tools, every single utility in our directory is optimized for high-performance and strict RFC compliance. We have engineered these tools to handle massive payloads—whether you are formatting a 50MB JSON file offline or transcoding thousands of Base64 images.
                </p>
                <p>
                  Beyond utilities, we serve as a dedicated technical research hub. We regularly publish deep-dive case studies into enterprise web performance, Core Web Vitals optimization, and modern generative search standards. Our mission is to provide you with both the tools to build the future of the web, and the knowledge required to master it.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      <Newsletter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [{
              "@type": "Question",
              "name": "Are the tools on WebToolkit Pro safe for enterprise use?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, WebToolkit Pro is built entirely on client-side execution using JS Workers. Your sensitive data, JSON payloads, and API keys never leave your local machine."
              }
            }, {
              "@type": "Question",
              "name": "Do the tools work completely offline?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, many of the core utilities in WebToolkit Pro utilize Progressive Web App (PWA) technologies and WebAssembly to run perfectly offline."
              }
            }, {
              "@type": "Question",
              "name": "Is WebToolkit Pro entirely free?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": `Yes, all ${TOOL_COUNT} developer tools in our directory are 100% free for everyone, free forever. There are no sign-ups, no paywalls, and no hidden subscriptions.`
              }
            }]
          })
        }}
      />
    </>
  )
}
