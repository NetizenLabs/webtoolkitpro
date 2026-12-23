import React from 'react'
import { Metadata } from 'next'
import Link from '@/components/ui/NativeLink'
import { COMPARE_DATA } from '@/lib/compare-data'
import { Scale, ArrowRight, Shield, Zap, Search } from 'lucide-react'

export const metadata: Metadata = {
 title: 'Developer Tool Comparisons | WebToolkit Pro',
 description: 'Technical, side-by-side comparisons of popular web development tools, algorithms, and protocols. Find the best solution for your next project.',
 alternates: {
 canonical: 'https://wtkpro.site/compare/',
 }
}

export default function CompareIndexPage() {
 return (
 <div className="min-h-screen bg-white dark:bg-[var(--panel)] py-12 px-4 sm:px-6 lg:px-8">
 <div className="max-w-7xl mx-auto">
 {/* Header */}
 <div className="text-center mb-16 pt-12">
 <div className="inline-flex items-center gap-2 bg-accent text-foreground dark:bg-accent dark:text-foreground px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6 border border-border dark:border-border">
 <Scale className="w-4 h-4" /> Technical Comparisons
 </div>
 <h1 className="text-4xl md:text-6xl font-semibold text-gray-900 dark:text-white mb-6 tracking-tight">
 Compare Developer Tools
 </h1>
 <p className="text-xl text-gray-500 dark:text-[var(--muted-foreground)] max-w-2xl mx-auto leading-relaxed">
 Side-by-side technical breakdowns of algorithms, protocols, and developer utilities. 
 Make informed architecture decisions based on speed, security, and standards.
 </p>
 </div>

 {/* Feature Strip */}
 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20 max-w-4xl mx-auto">
 <div className="flex items-center gap-4 bg-gray-50 dark:bg-[var(--panel)]/50 p-6 rounded-[10px] border border-gray-100 dark:border-border">
 <div className="w-12 h-12 bg-accent dark:bg-accent rounded-full flex items-center justify-center shrink-0">
 <Zap className="w-6 h-6 text-foreground dark:text-foreground" />
 </div>
 <div>
 <h3 className="font-bold text-gray-900 dark:text-white text-sm uppercase tracking-wider">Performance First</h3>
 <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">Real-world speed metrics</p>
 </div>
 </div>
 <div className="flex items-center gap-4 bg-gray-50 dark:bg-[var(--panel)]/50 p-6 rounded-[10px] border border-gray-100 dark:border-border">
 <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center shrink-0">
 <Shield className="w-6 h-6 text-green-600 dark:text-green-400" />
 </div>
 <div>
 <h3 className="font-bold text-gray-900 dark:text-white text-sm uppercase tracking-wider">Security Audited</h3>
 <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">Vulnerability tradeoffs</p>
 </div>
 </div>
 <div className="flex items-center gap-4 bg-gray-50 dark:bg-[var(--panel)]/50 p-6 rounded-[10px] border border-gray-100 dark:border-border">
 <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center shrink-0">
 <Search className="w-6 h-6 text-amber-600 dark:text-amber-400" />
 </div>
 <div>
 <h3 className="font-bold text-gray-900 dark:text-white text-sm uppercase tracking-wider">SEO Optimized</h3>
 <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">Impact on search ranking</p>
 </div>
 </div>
 </div>

 {/* Grid */}
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
 {COMPARE_DATA.map((item) => (
 <Link
 key={item.slug}
 href={`/compare/${item.slug}/`}
 className="group flex flex-col bg-white dark:bg-[var(--panel)] rounded-[10px] p-8 border border-gray-100 dark:border-border hover: hover:-translate-y-1 transition-all duration-300"
 >
 <div className="flex items-center justify-between mb-6">
 <div className="w-12 h-12 bg-accent dark:bg-accent rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
 <Scale className="w-6 h-6 text-foreground dark:text-foreground" />
 </div>
 <div className="px-3 py-1 bg-gray-100 dark:bg-[var(--panel)] rounded-full text-[10px] font-bold font-mono uppercase tracking-widest text-gray-500 dark:text-slate-400">
 Winner: {item.winner}
 </div>
 </div>

 <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-foreground dark:group-hover:text-foreground transition-colors">
 {item.title}
 </h3>
 
 <p className="text-sm text-gray-500 dark:text-[var(--muted-foreground)] leading-relaxed mb-8 flex-grow">
 {item.description}
 </p>

 <div className="mt-auto flex items-center justify-between pt-6 border-t border-gray-100 dark:border-border">
 <span className="text-foreground dark:text-foreground font-bold uppercase tracking-widest text-[10px] md:text-xs flex items-center gap-2 group-hover:translate-x-1 transition-transform">
 Read Comparison <ArrowRight className="w-4 h-4" />
 </span>
 </div>
 </Link>
 ))}
 </div>

 {/* SEO Content Block (Resolves Thin Content Penalty) */}
 <section className="mt-24 pt-16 border-t border-gray-100 dark:border-border max-w-4xl mx-auto prose dark:prose-invert">
 <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Developer Tool Comparison Methodology</h2>
 <p className="text-gray-600 dark:text-[var(--muted-foreground)] leading-relaxed mb-4">
 Choosing the right tools for your web development stack can be the difference between a project shipping on time and a project collapsing under technical debt. At WebToolkit Pro, we take our technical comparisons incredibly seriously. We don&apos;t just regurgitate marketing copy; we execute deep, side-by-side performance audits of algorithms, desktop IDEs, and browser utilities to determine the absolute best solution for software engineers.
 </p>
 <p className="text-gray-600 dark:text-[var(--muted-foreground)] leading-relaxed mb-4">
 Our comparison methodology is built on three core pillars: <strong>Execution Speed</strong>, <strong>Data Privacy</strong>, and <strong>Standards Compliance</strong>. For example, when comparing Chrome DevTools to Firefox Developer Edition, we analyze the V8 Javascript engine&apos;s memory footprint against SpiderMonkey. When comparing JSON formatting engines like JQ versus browser-based parsers, we measure latency against multi-megabyte payloads. Most importantly, we evaluate the security posture of every tool, prioritizing zero-knowledge, client-side execution over cloud-based processing.
 </p>
 <p className="text-gray-600 dark:text-[var(--muted-foreground)] leading-relaxed">
 These technical breakdowns are designed to cut through the noise and provide you with actionable architectural guidance. Whether you are a Backend Engineer trying to decide between Argon2 and Bcrypt for password hashing, or a Frontend Developer optimizing CSS parsing, our comparison library will help you make decisions backed by empirical data and rigorous testing.
 </p>
 </section>
 </div>
 </div>
 )
}
