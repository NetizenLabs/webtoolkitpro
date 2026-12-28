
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
 title: 'Local-First Processing', 
 desc: 'Most utilities execute entirely in your browser, so input is processed on your device. Tools that must check a live URL or domain say so on the page.' 
 },
 { 
 icon: Shield, 
 title: 'Privacy-First Architecture', 
 desc: 'For local tools, your input buffers, code snippets and credentials never leave your device. Server-check tools send only the URL or domain you ask them to check.' 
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
 <span className="inline-block px-4 py-1.5 bg-accent dark:bg-[var(--foreground)]/10 text-foreground dark:text-[var(--foreground)] text-sm font-bold font-mono uppercase tracking-[0.2em] rounded-full mb-6 border border-border dark:border-[var(--foreground)]/20">
 Platform Technical Architecture
 </span>
 <h1 className="text-4xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 tracking-tighter leading-[1.05]">
 Engineering the <br className="hidden sm:inline" />
 <span className=" dark:from-[var(--foreground)] dark:to-[var(--foreground)] ">Future of Web Tools</span>
 </h1>
 <p className="text-lg md:text-xl text-gray-600 dark:text-[var(--muted-foreground)] max-w-3xl mx-auto leading-relaxed">
 WebToolkit Pro is a suite of {TOOL_COUNT} developer utilities that run in your browser. Most process input locally; the few server-check tools say so on the page.
 </p>
 </header>

 {/* Overview Metric Cards */}
 <section aria-label="Key Performance Indicators" className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
 {[
 { metric: TOOL_COUNT, label: 'Technical Tools' },
 { metric: 'Local', label: 'Most Processing' },
 { metric: 'Free', label: 'No Account Needed' },
 { metric: 'A11y', label: 'Keyboard Friendly' }
 ].map((item, idx) => (
 <div key={idx} className="bg-card border border-border p-6 rounded-[10px] text-center relative overflow-hidden group">
 <div className="absolute inset-0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
 <div className="text-3xl md:text-4xl font-semibold text-foreground dark:text-[var(--foreground)] tracking-tight mb-1 relative z-10">{item.metric}</div>
 <div className="text-sm font-mono font-bold text-muted-foreground uppercase tracking-widest relative z-10">{item.label}</div>
 </div>
 ))}
 </section>

 {/* Technical Story & Mission Section */}
 <section aria-labelledby="mission-heading" className="bg-white dark:bg-[var(--panel)] rounded-[10px] border border-border p-8 md:p-12 mb-20 relative overflow-hidden ">
 <div className="absolute top-0 right-0 w-64 h-64 bg-accent dark:bg-[var(--foreground)]/5 hidden rounded-full translate-x-1/2 -translate-y-1/2" />
 <div className="relative z-10">
 <div className="flex items-center gap-3 mb-6">
 <div className="p-2 rounded-xl bg-accent dark:bg-[var(--foreground)]/10">
 <Terminal className="w-5 h-5 text-foreground dark:text-[var(--foreground)]" />
 </div>
 <h2 id="mission-heading" className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white tracking-tight">Our Mission & Security Promise</h2>
 </div>
 
 <p className="text-gray-600 dark:text-[var(--muted-foreground)] text-base md:text-lg leading-relaxed mb-8 font-medium">
 WebToolkit Pro is developed and maintained by <strong className="text-gray-900 dark:text-white">Netizen Labs</strong>, an independent studio run by Abu Sufyan in Lahore, Pakistan. It builds privacy-first technical utilities for developers.
 </p>

 {/* Structured Claims Box */}
 <div className="space-y-6 mb-8">
 <div className="p-6 bg-gray-50 dark:bg-[#111A2E] rounded-xl border border-border">
 <strong className="block text-foreground dark:text-[var(--foreground)] uppercase text-xs font-bold tracking-widest mb-1">Claim 1: Local Processing</strong>
 <h4 className="text-gray-900 dark:text-white font-bold mb-2">Most WebToolkit Pro tools process data locally in your browser.</h4>
 <p className="text-gray-600 dark:text-[var(--muted-foreground)] text-sm leading-relaxed">
 <strong>How to verify:</strong> Open your browser DevTools Network tab while using a local tool such as the JSON formatter or hash generator — processing happens on-device and no input payload is uploaded. Tools that check live URLs or domains are the exception and state it on the page.
 </p>
 </div>

 <div className="p-6 bg-gray-50 dark:bg-[#111A2E] rounded-xl border border-border">
 <strong className="block text-foreground dark:text-[var(--foreground)] uppercase text-xs font-bold tracking-widest mb-1">Claim 2: No Account, No Upload for Local Tools</strong>
 <h4 className="text-gray-900 dark:text-white font-bold mb-2">Local tools need no account and send no input to a server.</h4>
 <p className="text-gray-600 dark:text-[var(--muted-foreground)] text-sm leading-relaxed">
 <strong>How to verify:</strong> Load a local tool, switch your browser to offline mode in DevTools, and keep using it — formatting, conversion and generation continue because the work happens in the page. Live-check tools (redirects, headers, WHOIS and similar) need a connection by definition.
 </p>
 </div>
 </div>

 <p className="text-gray-600 dark:text-[var(--muted-foreground)] text-base md:text-lg leading-relaxed mb-6 font-medium">
 Most online utilities require you to copy-paste sensitive credentials, server logs, or corporate datasets directly onto cloud servers. This exposes your enterprise pipeline to hidden vulnerabilities and security compliance violations. For the many tasks that can be done locally, WebToolkit Pro keeps that data on your device instead.
 </p>

 {/* Machine-Extractable Comparative Spec Matrix */}
 <div className="my-8 border border-border rounded-xl overflow-hidden ">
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
 <tbody className="divide-y divide-border bg-white dark:bg-[var(--panel)]">
 <tr>
 <td className="p-4 font-medium text-gray-900 dark:text-white">Data Transit</td>
 <td className="p-4 text-foreground dark:text-foreground font-semibold">No input uploaded for local tools</td>
 <td className="p-4 text-gray-500 dark:text-[var(--muted-foreground)]">Full payload transmission via POST</td>
 <td className="p-4 text-gray-500 dark:text-[var(--muted-foreground)] font-mono">Check the Network tab</td>
 </tr>
 <tr>
 <td className="p-4 font-medium text-gray-900 dark:text-white">Processing Latency</td>
 <td className="p-4 text-foreground dark:text-foreground font-semibold">No server roundtrip for local tools</td>
 <td className="p-4 text-gray-500 dark:text-[var(--muted-foreground)]">A network roundtrip on every run</td>
 <td className="p-4 text-gray-500 dark:text-[var(--muted-foreground)] font-mono">Depends on your device</td>
 </tr>
 <tr>
 <td className="p-4 font-medium text-gray-900 dark:text-white">State Retention</td>
 <td className="p-4 text-foreground dark:text-foreground font-semibold">On-device (localStorage / IndexedDB)</td>
 <td className="p-4 text-gray-500 dark:text-[var(--muted-foreground)]">Centralized SQL/NoSQL Databases</td>
 <td className="p-4 text-gray-500 dark:text-[var(--muted-foreground)] font-mono">Zero-trust architecture validation</td>
 </tr>
 <tr>
 <td className="p-4 font-medium text-gray-900 dark:text-white">Compute Boundary</td>
 <td className="p-4 text-foreground dark:text-foreground font-semibold">{"Isolate Frontend Sandbox ('use client')"}</td>
 <td className="p-4 text-gray-500 dark:text-[var(--muted-foreground)]">Server-side runtime environments</td>
 <td className="p-4 text-gray-500 dark:text-[var(--muted-foreground)] font-mono">Security profile auditing</td>
 </tr>
 </tbody>
 </table>
 </div>
 </div>

 <p className="text-gray-600 dark:text-[var(--muted-foreground)] text-base md:text-lg leading-relaxed font-medium">
 Furthermore, we firmly believe that great engineering tools should not be gated behind expensive subscriptions. That is why our suite of {TOOL_COUNT} utilities is free to use. Whether you are validating massive JSON payloads, generating secure UUIDs, formatting XML structures, or testing regular expressions against a 10MB log file, WebToolkit Pro ensures you have the robust, locally-executing utilities required to get the job done instantly without worrying about latency or subscription limits. Running locally also means results do not wait on a server roundtrip, and your input stays on your machine for local tools.
 </p>
 </div>
 </section>

 {/* Core Engineering Values */}
 <section aria-labelledby="values-heading" className="mb-20">
 <div className="text-center mb-12">
 <h2 id="values-heading" className="text-2xl md:text-4xl font-semibold text-gray-900 dark:text-white tracking-tight">Core Engineering Values</h2>
 <p className="text-sm text-muted-foreground mt-2">The architecture parameters that power every single utility in our catalog.</p>
 </div>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
 {coreValues.map((pill) => (
 <div key={pill.title} className="group bg-card rounded-[10px] border border-border p-8 hover:border-border dark:hover:border-[var(--foreground)]/30 transition-all duration-300">
 <div className="w-12 h-12 dark:from-[var(--foreground)] dark:to-[var(--foreground)] rounded-[10px] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300 ">
 <pill.icon className="w-6 h-6 text-white dark:text-[var(--background)]" strokeWidth={1.5} aria-hidden="true" />
 </div>
 <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 tracking-tight">{pill.title}</h3>
 <p className="text-sm text-gray-600 dark:text-[var(--muted-foreground)] leading-relaxed font-medium">{pill.desc}</p>
 </div>
 ))}
 </div>
 </section>

 {/* Platform Evolution Timeline */}
 <section aria-labelledby="timeline-heading" className="bg-gray-50 dark:bg-[var(--panel)] rounded-[10px] border border-border p-8 md:p-12 mb-20 relative">
 <h2 id="timeline-heading" className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white tracking-tight mb-12 text-center">Platform Evolution Timeline</h2>
 <div className="relative border-l border-border pl-6 max-w-2xl mx-auto space-y-12">
 {timelineMilestones.map((milestone, idx) => (
 <div key={idx} className="relative group">
 <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-4 border-background bg-accent dark:bg-[var(--foreground)] group-hover:scale-125 transition-transform" aria-hidden="true" />
 <div className="text-sm font-mono font-bold text-foreground dark:text-[var(--foreground)] uppercase tracking-widest mb-1">{milestone.year}</div>
 <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{milestone.title}</h3>
 <p className="text-sm text-gray-600 dark:text-[var(--muted-foreground)] leading-relaxed font-medium">{milestone.desc}</p>
 </div>
 ))}
 </div>
 </section>

 {/* Verify It Yourself */}
 <section aria-labelledby="verify-heading" className="mb-20">
 <div className="text-center mb-12">
 <h2 id="verify-heading" className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white tracking-tight">Verify It Yourself</h2>
 <p className="text-sm text-muted-foreground mt-2">We do not publish benchmark numbers we cannot reproduce on your machine. Here is how to check the two claims that matter.</p>
 </div>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
 <div className="bg-card border border-border rounded-[10px] p-8">
 <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Privacy: watch the Network tab</h3>
 <p className="text-sm text-gray-600 dark:text-[var(--muted-foreground)] leading-relaxed font-medium">Open DevTools, select the Network tab, then use a local tool such as the JSON formatter, hash generator or UUID generator. Your input is processed in the page; no request carries it to a server. Tools that check a live URL or domain (redirects, headers, WHOIS, SSL and similar) do make a server request for the address you enter, and say so on the page.</p>
 </div>
 <div className="bg-card border border-border rounded-[10px] p-8">
 <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Speed: time it on your device</h3>
 <p className="text-sm text-gray-600 dark:text-[var(--muted-foreground)] leading-relaxed font-medium">Local tools have no server roundtrip, so speed depends on your device and input size rather than our infrastructure. Paste your largest real file into the relevant tool and time it there — that measurement, on your hardware with your data, is the only benchmark that should matter to you.</p>
 </div>
 </div>
 </section>

 {/* Transparency & Privacy Promise */}
 <section aria-labelledby="transparency-heading" className="bg-white dark:bg-[var(--panel)] rounded-[10px] border border-border p-8 md:p-12 mb-20 relative overflow-hidden">
 <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent dark:bg-[var(--foreground)]/5 hidden rounded-full -translate-x-1/2 translate-y-1/2" />
 <div className="relative z-10">
 <h2 id="transparency-heading" className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white tracking-tight mb-8">Full Transparency</h2>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
 <div className="space-y-5">
 <h3 className="font-bold text-gray-900 dark:text-white text-lg">What We Don&apos;t Do</h3>
 <ul className="space-y-3">
 {[
 'No account required to use the tools',
 'Local-tool input is not uploaded or stored',
 'No selling of user behavior data',
 'Ads and analytics are disclosed here and in the Privacy Policy',
 ].map((item) => (
 <li key={item} className="flex items-start gap-3 text-sm text-gray-600 dark:text-[var(--muted-foreground)] font-medium">
 <span className="w-5 h-5 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center shrink-0 mt-0.5">
 <span className="text-red-500 text-xs font-semibold">✕</span>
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
 'Google Analytics 4 with consent defaults, plus Google AdSense ads — see the Privacy Policy',
 'All tool code is inspectable via browser DevTools',
 'Published on Product Hunt and DEV.to publicly',
 'Full legal pages: Privacy Policy, Terms, Disclaimer',
 ].map((item) => (
 <li key={item} className="flex items-start gap-3 text-sm text-gray-600 dark:text-[var(--muted-foreground)] font-medium">
 <span className="w-5 h-5 rounded-full bg-accent dark:bg-accent flex items-center justify-center shrink-0 mt-0.5">
 <span className="text-foreground text-xs font-semibold">✓</span>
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
 <article className="p-8 bg-card border border-border rounded-[10px] relative group overflow-hidden">
 <div className="absolute top-0 right-0 p-6 opacity-5 dark:opacity-10 group-hover:opacity-15 transition-opacity" aria-hidden="true">
 <Sparkles className="w-12 h-12 text-foreground dark:text-[var(--foreground)]" />
 </div>
 <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">DEVHUB INDEX</h3>
 <p className="text-sm text-gray-600 dark:text-[var(--muted-foreground)] leading-relaxed mb-6 font-medium">
 Our high-velocity satellite hub dedicated to indexing technical documentation, API references, and emerging developer resources.
 </p>
 </article>

 <article className="p-8 bg-card border border-border rounded-[10px] relative group overflow-hidden">
 <div className="absolute top-0 right-0 p-6 opacity-5 dark:opacity-10 group-hover:opacity-15 transition-opacity" aria-hidden="true">
 <Zap className="w-12 h-12 text-amber-500 dark:text-[var(--foreground)]" />
 </div>
 <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">TradeConvert.pro</h3>
 <p className="text-sm text-gray-600 dark:text-[var(--muted-foreground)] leading-relaxed mb-6 font-medium">
 A specialized utility hub for the building trades, providing verified unit conversion and technical reference for construction engineers.
 </p>
 <a 
 href="https://tradeconvert.pro" 
 target="_blank" 
 rel="noopener noreferrer" 
 aria-label="Launch TradeConvert.pro (opens in a new tab)"
 className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 dark:text-[var(--foreground)] uppercase tracking-widest hover:gap-3 transition-all outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] rounded"
 >
 Launch Site <ArrowRight className="w-4 h-4" aria-hidden="true" />
 </a>
 </article>

 <article className="p-8 bg-card border border-border rounded-[10px] relative group overflow-hidden md:col-span-2 lg:col-span-1">
 <div className="absolute top-0 right-0 p-6 opacity-5 dark:opacity-10 group-hover:opacity-15 transition-opacity" aria-hidden="true">
 <ShieldCheck className="w-12 h-12 text-foreground dark:text-[var(--foreground)]" />
 </div>
 <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Severance Calculator</h3>
 <p className="text-sm text-gray-600 dark:text-[var(--muted-foreground)] leading-relaxed mb-6 font-medium">
 A precise, localized legal toolkit designed for navigating global labor law. Provides secure severance calculations for the USA, Canada, and the Philippines.
 </p>
 <a 
 href="https://severancecalculator.com" 
 target="_blank" 
 rel="noopener noreferrer" 
 aria-label="View Severance Calculator Toolkit (opens in a new tab)"
 className="inline-flex items-center gap-2 text-sm font-bold text-foreground dark:text-[var(--foreground)] uppercase tracking-widest hover:gap-3 transition-all outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] rounded"
 >
 View Toolkit <Shield className="w-4 h-4" aria-hidden="true" />
 </a>
 </article>

 <article className="p-8 bg-card border border-border rounded-[10px] relative group overflow-hidden">
 <div className="absolute top-0 right-0 p-6 opacity-5 dark:opacity-10 group-hover:opacity-15 transition-opacity" aria-hidden="true">
 <Coffee className="w-12 h-12 text-foreground dark:text-[var(--foreground)]" />
 </div>
 <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Engineering Leadership</h3>
 <p className="text-sm text-gray-600 dark:text-[var(--muted-foreground)] leading-relaxed mb-4 font-medium">
 Built and maintained by <a href="https://abusufyan.xyz" aria-label="Visit Abu Sufyan's personal profile (opens in a new tab)" target="_blank" rel="noopener noreferrer" className="text-gray-900 dark:text-white hover:text-foreground dark:hover:text-[var(--foreground)] transition-colors font-bold outline-none focus-visible:underline">Abu Sufyan</a> at Netizen Labs, WebToolkit Pro is a one-person project; corrections and bug reports are welcome via the contact page.
 </p>
 <div className="flex flex-wrap gap-4">
 <Link 
 href="/author/" 
 aria-label="Read Author Profile of Abu Sufyan"
 className="inline-flex items-center gap-2 text-sm font-bold text-foreground dark:text-[var(--foreground)] uppercase tracking-widest hover:gap-3 transition-all outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] rounded"
 >
 Author Profile <Users className="w-4 h-4" aria-hidden="true" />
 </Link>
 </div>
 </article>
 </div>
 </section>

 {/* CTA Section */}
 <section aria-labelledby="cta-heading" className="text-center py-20 border-t border-border">
 <h2 id="cta-heading" className="text-2xl md:text-4xl font-semibold text-gray-900 dark:text-white mb-8 tracking-tight">Ready to optimize your workflow?</h2>
 <Link 
 href="/tools/" 
 aria-label="Explore Developer Tools Directory Catalog"
 className="inline-flex items-center gap-3 bg-accent hover:bg-accent dark:from-[var(--foreground)] dark:to-[var(--foreground)] text-white dark:text-[var(--background)] px-10 py-4 rounded-[10px] font-bold text-sm uppercase tracking-widest active:scale-95 transition-all outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)]"
 >
 Explore Directory <Zap className="w-4 h-4 fill-current" aria-hidden="true" />
 </Link>
 </section>
 </main>
 )
}
