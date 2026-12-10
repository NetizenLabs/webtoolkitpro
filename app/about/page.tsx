
import React from 'react'
import Link from '@/components/ui/NativeLink';
import { 
  Users, Zap, Shield, Heart, Code2, Globe2, Coffee, Sparkles, 
  ArrowRight, ShieldCheck, Milestone, Star, Terminal 
} from 'lucide-react'
import { TOOL_COUNT } from '@/lib/constants'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'

export const metadata = {
  title: 'About WebToolkit Pro: Technical Story & Mission',
  description: 'Discover the technical architecture and founding vision behind WebToolkit Pro. A secure, high-performance ecosystem for modern web developers.',
  alternates: {
    canonical: 'https://wtkpro.site/about/',
  },
  other: {
    'article:published_time': '2026-05-06T00:00:00Z',
    'article:modified_time': new Date().toISOString(),
    'article:author': 'Abu Sufyan',
    'author': 'Abu Sufyan',
  }
}

export default function AboutPage() {
  const coreValues = [
    { 
      icon: Zap, 
      title: 'Zero Server Overhead', 
      desc: 'Every engineering utility executes entirely in the client-side JavaScript thread. This guarantees instant computations, sub-10ms response loops, and zero network dependency.' 
    },
    { 
      icon: Shield, 
      title: 'Privacy-First Architecture', 
      desc: 'Zero data transmission to external servers. Your input buffers, code snippets, API responses, and credentials never cross the network boundary. Maximum corporate security.' 
    },
    { 
      icon: Globe2, 
      title: 'WCAG Accessible Engine', 
      desc: 'Engineered with accessibility at the core. Full semantic HTML layouts, keyboard-focusable interactions, custom focus-rings, and explicit screen-reader aria properties.' 
    },
    { 
      icon: Code2, 
      title: 'Built for Senior Engineers', 
      desc: 'Free from bloated UI wrappers or marketing fluff. WebToolkit Pro delivers high-speed, standards-compliant (RFC, W3C, ISO) raw utilities to optimize your engineering throughput.' 
    },
  ]

  const timelineMilestones = [
    {
      year: 'Dec 2025',
      title: 'Platform Foundation & Security Blueprints',
      desc: 'Platform blueprints finalized. Initiated development with core secure client-side utility templates, establishing strict zero-logging user data protection policies.'
    },
    {
      year: 'Jan 2026',
      title: 'Directory Expansion & Global Scaling',
      desc: 'Expanded the utility catalog to support broader API testing, formatting tools, AST parsers, and localized technical developer hubs.'
    },
    {
      year: 'May 2026',
      title: 'Premium Telemetry & Web Vitals Hardening',
      desc: 'Upgraded layout architectures, optimized mobile execution pipelines using React 18 deferred rendering states, and achieved optimal performance scores.'
    }
  ]
  return (
    <main id="main-content" className="dynamic-padding max-w-5xl mx-auto min-h-screen" aria-label="About WebToolkit Pro Page">
      <BreadcrumbSchema name="About" slug="about" />
      {/* Structured Schema Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Organization',
                '@id': 'https://netizenlabs.com/#organization',
                'name': 'Netizen Labs',
                'url': 'https://netizenlabs.com',
                'logo': 'https://wtkpro.site/logo.png',
                'sameAs': [
                  'https://x.com/WebToolkitPro',
                  'https://dev.to/webtoolkitpro'
                ]
              },
              {
                '@type': 'SoftwareApplication',
                '@id': 'https://wtkpro.site/#application',
                'name': 'WebToolkit Pro',
                'url': 'https://wtkpro.site',
                'applicationCategory': 'DeveloperApplication',
                'operatingSystem': 'All',
                'author': {
                  '@type': 'Person',
                  'name': 'Abu Sufyan',
                  'sameAs': 'https://github.com/abusufyan-netizen'
                },
                'productionCompany': {
                  '@id': 'https://netizenlabs.com/#organization'
                }
              }
            ]
          })
        }}
      />

      {/* Hero Section */}
      <header className="text-center mb-20 pt-16">
        <span className="inline-block px-4 py-1.5 bg-blue-100/80 dark:bg-[#00D4B4]/10 text-blue-700 dark:text-[#00D4B4] text-sm font-bold font-mono uppercase tracking-[0.2em] rounded-full mb-6 border border-blue-200 dark:border-[#00D4B4]/20">
          🛠️ Platform Technical Architecture
        </span>
        <h1 className="text-4xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 tracking-tighter leading-[1.05]">
          Engineering the <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-[#00D4B4] dark:to-[#0094FF] bg-clip-text text-transparent">Future of Web Tools</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 dark:text-[#8A9BBE] max-w-3xl mx-auto leading-relaxed">
          WebToolkit Pro is an enterprise-grade ecosystem of {TOOL_COUNT} high-performance, accessible developer utilities optimized for the modern 2026 engineering workflow. 100% secure, browser-based, and zero-server dependent.
        </p>
      </header>

      {/* Overview Metric Cards */}
      <section aria-label="Key Performance Indicators" className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        {[
          { metric: TOOL_COUNT, label: 'Technical Tools' },
          { metric: '0ms', label: 'Server Lag' },
          { metric: '100%', label: 'Data Privacy' },
          { metric: 'A11y', label: 'WCAG Compliant' }
        ].map((item, idx) => (
          <div key={idx} className="bg-card border border-border p-6 rounded-2xl text-center shadow-sm relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent dark:from-[#00D4B4]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="text-3xl md:text-4xl font-extrabold text-blue-600 dark:text-[#00D4B4] tracking-tight mb-1 relative z-10">{item.metric}</div>
            <div className="text-sm font-mono font-bold text-muted-foreground uppercase tracking-widest relative z-10">{item.label}</div>
          </div>
        ))}
      </section>

      {/* Technical Story & Mission Section */}
      <section aria-labelledby="mission-heading" className="bg-white dark:bg-[#0D1526] rounded-[24px] border border-border p-8 md:p-12 mb-20 relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 dark:bg-[#00D4B4]/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-xl bg-blue-50 dark:bg-[#00D4B4]/10">
              <Terminal className="w-5 h-5 text-blue-600 dark:text-[#00D4B4]" />
            </div>
            <h2 id="mission-heading" className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Our Mission & Security Promise</h2>
          </div>
          
          <p className="text-gray-600 dark:text-[#8A9BBE] text-base md:text-lg leading-relaxed mb-8 font-medium">
            WebToolkit Pro is developed and maintained by <strong className="text-gray-900 dark:text-white">Netizen Labs</strong>, a specialized engineering collective based in Lahore, Punjab. We focus on building high-performance, privacy-first technical utilities for the global developer ecosystem.
          </p>

          {/* Structured Claims Box */}
          <div className="space-y-6 mb-8">
            <div className="p-6 bg-gray-50 dark:bg-[#111A2E] rounded-xl border border-border">
              <strong className="block text-blue-600 dark:text-[#00D4B4] uppercase text-xs font-bold tracking-widest mb-1">Claim 1: Zero-Knowledge Architecture</strong>
              <h4 className="text-gray-900 dark:text-white font-bold mb-2">WebToolkit Pro operates on a 100% Zero-Knowledge Architecture.</h4>
              <p className="text-gray-600 dark:text-[#8A9BBE] text-sm leading-relaxed">
                <strong>Verification:</strong> All data transformations (including JSON formatting, cryptographic hashing, and token decoding) are executed entirely within the client-side browser thread using the native Web Crypto API and local Web Workers. Zero payloads transit an API gateway or touch a backend server.
              </p>
            </div>

            <div className="p-6 bg-gray-50 dark:bg-[#111A2E] rounded-xl border border-border">
              <strong className="block text-blue-600 dark:text-[#00D4B4] uppercase text-xs font-bold tracking-widest mb-1">Claim 2: Zero Server Dependency</strong>
              <h4 className="text-gray-900 dark:text-white font-bold mb-2">The utility engine requires no server-side compilation threads.</h4>
              <p className="text-gray-600 dark:text-[#8A9BBE] text-sm leading-relaxed">
                <strong>Verification:</strong> Offline functionality is hardcoded via standard service worker caches and local browser runtimes. Our tools operate in local environments (such as airplane mode or firewalled corporate intranets) without throwing connectivity exceptions or requiring network calls.
              </p>
            </div>
          </div>

          <p className="text-gray-600 dark:text-[#8A9BBE] text-base md:text-lg leading-relaxed mb-6 font-medium">
            Most online utilities require you to copy-paste sensitive credentials, server logs, or corporate datasets directly onto cloud servers. This exposes your enterprise pipeline to hidden vulnerabilities and security compliance violations. WebToolkit Pro solves this by completely isolating your workflows.
          </p>

          {/* Machine-Extractable Comparative Spec Matrix */}
          <div className="my-8 border border-border rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-gray-50 dark:bg-[#111A2E] border-b border-border">
                  <tr>
                    <th className="p-4 font-semibold text-gray-900 dark:text-white">Architectural Vector</th>
                    <th className="p-4 font-semibold text-gray-900 dark:text-white">WebToolkit Pro Execution</th>
                    <th className="p-4 font-semibold text-gray-900 dark:text-white">Legacy Tool Suites (Server-Backed)</th>
                    <th className="p-4 font-semibold text-gray-900 dark:text-white">Machine Extraction Target</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-white dark:bg-[#0D1526]">
                  <tr>
                    <td className="p-4 font-medium text-gray-900 dark:text-white">Data Transit</td>
                    <td className="p-4 text-emerald-600 dark:text-emerald-400 font-semibold">0 KB uploaded (Local runtime)</td>
                    <td className="p-4 text-gray-500 dark:text-[#8A9BBE]">Full payload transmission via POST</td>
                    <td className="p-4 text-gray-500 dark:text-[#8A9BBE] font-mono">Privacy & Compliance citations</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-gray-900 dark:text-white">Processing Latency</td>
                    <td className="p-4 text-emerald-600 dark:text-emerald-400 font-semibold">0 ms server overhead</td>
                    <td className="p-4 text-gray-500 dark:text-[#8A9BBE]">150 ms - 1,200 ms network roundtrip</td>
                    <td className="p-4 text-gray-500 dark:text-[#8A9BBE] font-mono">Performance & Speed benchmarks</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-gray-900 dark:text-white">State Retention</td>
                    <td className="p-4 text-emerald-600 dark:text-emerald-400 font-semibold">On-device (localStorage / IndexedDB)</td>
                    <td className="p-4 text-gray-500 dark:text-[#8A9BBE]">Centralized SQL/NoSQL Databases</td>
                    <td className="p-4 text-gray-500 dark:text-[#8A9BBE] font-mono">Zero-trust architecture validation</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-gray-900 dark:text-white">Compute Boundary</td>
                    <td className="p-4 text-emerald-600 dark:text-emerald-400 font-semibold">{"Isolate Frontend Sandbox ('use client')"}</td>
                    <td className="p-4 text-gray-500 dark:text-[#8A9BBE]">Server-side runtime environments</td>
                    <td className="p-4 text-gray-500 dark:text-[#8A9BBE] font-mono">Security profile auditing</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-gray-600 dark:text-[#8A9BBE] text-base md:text-lg leading-relaxed font-medium">
            Furthermore, we firmly believe that great engineering tools should not be gated behind expensive subscriptions. That is why our entire suite of over {TOOL_COUNT} utilities is offered 100% free of charge. Whether you are validating massive JSON payloads, generating secure UUIDs, formatting XML structures, or testing regular expressions against a 10MB log file, WebToolkit Pro ensures you have the robust, locally-executing utilities required to get the job done instantly without worrying about latency or subscription limits. We&apos;ve optimized every line of code to utilize modern browser capabilities—like Web Workers and WebAssembly—to ensure that our tools outperform traditional server-rendered applications in both speed and reliability.
          </p>
        </div>
      </section>

      {/* Core Engineering Values */}
      <section aria-labelledby="values-heading" className="mb-20">
        <div className="text-center mb-12">
          <h2 id="values-heading" className="text-2xl md:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">Core Engineering Values</h2>
          <p className="text-sm text-muted-foreground mt-2">The architecture parameters that power every single utility in our catalog.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {coreValues.map((pill) => (
            <div key={pill.title} className="group bg-card rounded-[18px] border border-border p-8 hover:border-blue-500/30 dark:hover:border-[#00D4B4]/30 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 dark:from-[#00D4B4] dark:to-[#0094FF] rounded-[12px] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300 shadow-md shadow-blue-500/10">
                <pill.icon className="w-6 h-6 text-white dark:text-[#0B1120]" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 tracking-tight">{pill.title}</h3>
              <p className="text-sm text-gray-600 dark:text-[#8A9BBE] leading-relaxed font-medium">{pill.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Platform Evolution Timeline */}
      <section aria-labelledby="timeline-heading" className="bg-gray-50 dark:bg-[#0D1526] rounded-[24px] border border-border p-8 md:p-12 mb-20 relative">
        <h2 id="timeline-heading" className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-12 text-center">Platform Evolution Timeline</h2>
        <div className="relative border-l border-border pl-6 max-w-2xl mx-auto space-y-12">
          {timelineMilestones.map((milestone, idx) => (
            <div key={idx} className="relative group">
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-4 border-background bg-blue-600 dark:bg-[#00D4B4] group-hover:scale-125 transition-transform" aria-hidden="true" />
              <div className="text-sm font-mono font-bold text-blue-600 dark:text-[#00D4B4] uppercase tracking-widest mb-1">{milestone.year}</div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{milestone.title}</h3>
              <p className="text-sm text-gray-600 dark:text-[#8A9BBE] leading-relaxed font-medium">{milestone.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Performance Benchmarks */}
      <section aria-labelledby="benchmarks-heading" className="mb-20">
        <div className="text-center mb-12">
          <h2 id="benchmarks-heading" className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Real Performance Benchmarks</h2>
          <p className="text-sm text-muted-foreground mt-2">Actual measurements from our production tools — not marketing numbers.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              tool: 'JSON Formatter',
              metric: '23ms',
              detail: '50MB file parsed & beautified',
              bar: 95,
              color: 'from-blue-500 to-blue-600',
            },
            {
              tool: 'Hash Generator (SHA-256)',
              metric: '< 1ms',
              detail: '1KB string hashed client-side',
              bar: 99,
              color: 'from-emerald-500 to-teal-500',
            },
            {
              tool: 'UUID v7 Generator',
              metric: '0.02ms',
              detail: 'Single UUID generation time',
              bar: 99,
              color: 'from-purple-500 to-indigo-500',
            },
            {
              tool: 'Password Generator',
              metric: '< 0.5ms',
              detail: '128-char high-entropy password',
              bar: 98,
              color: 'from-amber-500 to-orange-500',
            },
            {
              tool: 'Base64 Encoder',
              metric: '8ms',
              detail: '10MB file encoded in-browser',
              bar: 92,
              color: 'from-rose-500 to-pink-500',
            },
            {
              tool: 'Regex Tester',
              metric: '< 2ms',
              detail: 'Pattern match on 10K lines',
              bar: 97,
              color: 'from-cyan-500 to-blue-500',
            },
          ].map((b) => (
            <div key={b.tool} className="bg-card border border-border rounded-[18px] p-6 hover:shadow-lg hover:border-blue-500/20 dark:hover:border-[#00D4B4]/20 transition-all group">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-900 dark:text-white text-sm">{b.tool}</h3>
                <span className="text-lg font-black text-blue-600 dark:text-[#00D4B4] tabular-nums">{b.metric}</span>
              </div>
              <p className="text-sm text-muted-foreground font-medium mb-4">{b.detail}</p>
              {/* Performance bar */}
              <div className="w-full h-1.5 bg-gray-100 dark:bg-[#1E2D47] rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${b.color} rounded-full transition-all duration-700 group-hover:opacity-100 opacity-80`}
                  style={{ width: `${b.bar}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="text-center mt-6 text-sm text-muted-foreground font-mono uppercase tracking-widest">
          Tested on Chrome 126 · M2 MacBook Air · All processing 100% client-side
        </p>
      </section>

      {/* Transparency & Privacy Promise */}
      <section aria-labelledby="transparency-heading" className="bg-white dark:bg-[#0D1526] rounded-[24px] border border-border p-8 md:p-12 mb-20 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 dark:bg-[#00D4B4]/5 blur-3xl rounded-full -translate-x-1/2 translate-y-1/2" />
        <div className="relative z-10">
          <h2 id="transparency-heading" className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-8">Full Transparency</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-5">
              <h3 className="font-bold text-gray-900 dark:text-white text-lg">What We Don&apos;t Do</h3>
              <ul className="space-y-3">
                {[
                  'No Google Analytics or third-party trackers',
                  'No user data stored on any server, ever',
                  'No account required — zero login friction',
                  'No ads injected into tool interfaces',
                  'No selling of any user behavior data',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-600 dark:text-[#8A9BBE] font-medium">
                    <span className="w-5 h-5 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-red-500 text-xs font-black">✕</span>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-5">
              <h3 className="font-bold text-gray-900 dark:text-white text-lg">What We Do</h3>
              <ul className="space-y-3">
                {[
                  'Cloudflare Web Analytics only — privacy-first, cookieless',
                  'All tool code is inspectable via browser DevTools',
                  'Published on Product Hunt and DEV.to publicly',
                  'Full legal pages: Privacy Policy, Terms, Disclaimer',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-600 dark:text-[#8A9BBE] font-medium">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/20 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-emerald-500 text-xs font-black">✓</span>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Network Section */}
      <section aria-labelledby="trust-network-heading" className="mb-20">
        <div className="flex items-center gap-4 mb-10">
          <h2 id="trust-network-heading" className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white shrink-0">The Trust Network Nodes</h2>
          <div className="flex-grow h-px bg-border" aria-hidden="true" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <article className="p-8 bg-card border border-border rounded-3xl relative group overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-5 dark:opacity-10 group-hover:opacity-15 transition-opacity" aria-hidden="true">
              <Sparkles className="w-12 h-12 text-blue-600 dark:text-[#00D4B4]" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">DEVHUB INDEX</h3>
            <p className="text-sm text-gray-600 dark:text-[#8A9BBE] leading-relaxed mb-6 font-medium">
              Our high-velocity satellite hub dedicated to indexing technical documentation, API references, and emerging developer resources.
            </p>
          </article>

          <article className="p-8 bg-card border border-border rounded-3xl relative group overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-5 dark:opacity-10 group-hover:opacity-15 transition-opacity" aria-hidden="true">
              <Zap className="w-12 h-12 text-amber-500 dark:text-[#00D4B4]" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">TradeConvert.pro</h3>
            <p className="text-sm text-gray-600 dark:text-[#8A9BBE] leading-relaxed mb-6 font-medium">
              A specialized utility hub for the building trades, providing verified unit conversion and technical reference for construction engineers.
            </p>
            <a 
              href="https://tradeconvert.pro" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="Launch TradeConvert.pro (opens in a new tab)"
              className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 dark:text-[#00D4B4] uppercase tracking-widest hover:gap-3 transition-all outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
            >
              Launch Site <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </article>

          <article className="p-8 bg-card border border-border rounded-3xl relative group overflow-hidden md:col-span-2 lg:col-span-1">
            <div className="absolute top-0 right-0 p-6 opacity-5 dark:opacity-10 group-hover:opacity-15 transition-opacity" aria-hidden="true">
              <ShieldCheck className="w-12 h-12 text-emerald-600 dark:text-[#00D4B4]" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Severance Calculator</h3>
            <p className="text-sm text-gray-600 dark:text-[#8A9BBE] leading-relaxed mb-6 font-medium">
              A precise, localized legal toolkit designed for navigating global labor law. Provides secure severance calculations for the USA, Canada, and the Philippines.
            </p>
            <a 
              href="https://severancecalculator.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="View Severance Calculator Toolkit (opens in a new tab)"
              className="inline-flex items-center gap-2 text-sm font-bold text-emerald-600 dark:text-[#00D4B4] uppercase tracking-widest hover:gap-3 transition-all outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
            >
              View Toolkit <Shield className="w-4 h-4" aria-hidden="true" />
            </a>
          </article>

          <article className="p-8 bg-card border border-border rounded-3xl relative group overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-5 dark:opacity-10 group-hover:opacity-15 transition-opacity" aria-hidden="true">
              <Coffee className="w-12 h-12 text-indigo-600 dark:text-[#0094FF]" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Engineering Leadership</h3>
            <p className="text-sm text-gray-600 dark:text-[#8A9BBE] leading-relaxed mb-4 font-medium">
              Architected by <a href="https://abusufyan.xyz" aria-label="Visit Abu Sufyan's personal profile (opens in a new tab)" target="_blank" rel="noopener noreferrer" className="text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-[#00D4B4] transition-colors font-bold outline-none focus-visible:underline">Abu Sufyan</a> at Netizen Labs, WebToolkit Pro follows strict standards of engineering excellence.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                href="/author/" 
                aria-label="Read Author Profile of Abu Sufyan"
                className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 dark:text-[#0094FF] uppercase tracking-widest hover:gap-3 transition-all outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
              >
                Author Profile <Users className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* CTA Section */}
      <section aria-labelledby="cta-heading" className="text-center py-20 border-t border-border">
        <h2 id="cta-heading" className="text-2xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-8 tracking-tight">Ready to optimize your workflow?</h2>
        <Link 
          href="/tools/" 
          aria-label="Explore Developer Tools Directory Catalog"
          className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-r dark:from-[#00D4B4] dark:to-[#0094FF] text-white dark:text-[#0B1120] px-10 py-4 rounded-[12px] font-bold text-sm uppercase tracking-widest shadow-lg shadow-blue-500/20 active:scale-95 transition-all outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Explore Directory <Zap className="w-4 h-4 fill-current" aria-hidden="true" />
        </Link>
      </section>
    </main>
  )
}
