
import React from 'react'
import Link from '@/components/ui/NativeLink';
import Image from 'next/image'
import { Github, Twitter, Mail, Linkedin, ExternalLink, Zap, Shield, Globe, Code2, ArrowRight, Award, Flame, UserCheck, BookOpen, ChevronRight, CheckCircle, FileText, Terminal } from 'lucide-react'
import LinkedInBadge from '@/components/ui/LinkedInBadge'
import { generatePersonSchema } from '@/lib/seo/schema'

export const metadata = {
 title: 'Abu Sufyan - Founder, Netizen Labs & Author | WebToolkit Pro',
 description: 'Abu Sufyan is the founder of Netizen Labs and the builder and author behind WebToolkit Pro, a suite of free browser-based developer tools.',
 alternates: {
 canonical: 'https://wtkpro.site/author/',
 },
}

export default function AuthorPage() {
 return (
 <div className="dynamic-padding max-w-4xl mx-auto min-h-screen">
 <script
 type="application/ld+json"
 dangerouslySetInnerHTML={{ __html: JSON.stringify(generatePersonSchema()) }}
 />
 {/* Header Section */}
 <div className="text-center mb-16 pt-12">
 {/* Placeholder Photo */}
 <div className="relative inline-block mb-8">
 <div className="w-28 h-28 rounded-[10px] overflow-hidden border-4 border-white dark:border-[var(--background)] ">
 <Image
 src="/author-placeholder.png"
 alt="Abu Sufyan — Founder, Netizen Labs"
 width={112}
 height={112}
 className="w-full h-full object-cover"
 priority
 />
 </div>
 </div>

 <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4 tracking-tighter">
 Abu <span className="text-[var(--foreground)]">Sufyan</span>
 </h1>
 <p className="text-sm font-mono font-bold text-[var(--foreground)] uppercase tracking-[0.3em] mb-6">
 Founder, Netizen Labs
 </p>

 {/* Skills / Expertise Tag Cloud */}
 <div className="flex flex-wrap justify-center gap-2 mb-8 max-w-2xl mx-auto">
 {[
 'Next.js 14', 'TypeScript', 'Edge Computing', 'Technical SEO',
 'Vercel ISR', 'Privacy-First Design', 'Web Crypto API',
 'Performance Optimization', 'JSON / REST', 'Client-Side Security'
 ].map((skill) => (
 <span
 key={skill}
 className="px-3 py-1 bg-gray-100 dark:bg-[var(--border)] text-gray-700 dark:text-[var(--muted-foreground)] text-[10px] font-bold font-mono rounded-full border border-gray-200 dark:border-[var(--border-strong)] hover:border-[var(--foreground)]/50 hover:text-[var(--foreground)] transition-colors"
 >
 {skill}
 </span>
 ))}
 </div>

 {/* Social Links */}
 <div className="flex justify-center gap-4 mb-12">
 <a href="https://abusufyan.xyz" target="_blank" rel="noopener noreferrer" className="p-3 bg-white dark:bg-[var(--panel)] border border-gray-100 dark:border-[var(--border)] rounded-[10px] text-gray-500 dark:text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:border-[var(--foreground)]/50 transition-all ">
 <ExternalLink className="w-5 h-5" />
 </a>
 <a href="https://github.com/abusufyan-netizen" target="_blank" rel="noopener noreferrer" className="p-3 bg-white dark:bg-[var(--panel)] border border-gray-100 dark:border-[var(--border)] rounded-[10px] text-gray-500 dark:text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:border-[var(--foreground)]/50 transition-all ">
 <Github className="w-5 h-5" />
 </a>
 <a href="https://pk.linkedin.com/in/abu-sufyan-b34571410" target="_blank" rel="noopener noreferrer" className="p-3 bg-white dark:bg-[var(--panel)] border border-gray-100 dark:border-[var(--border)] rounded-[10px] text-gray-500 dark:text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:border-[var(--foreground)]/50 transition-all " aria-label="LinkedIn Personal Profile">
 <Linkedin className="w-5 h-5" />
 </a>
 <a href="https://www.linkedin.com/in/abusufyan-wtkpro/" target="_blank" rel="noopener noreferrer" className="p-3 bg-white dark:bg-[var(--panel)] border border-gray-100 dark:border-[var(--border)] rounded-[10px] text-gray-500 dark:text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:border-[var(--foreground)]/50 transition-all " aria-label="LinkedIn WebToolkit Pro Profile">
 <Linkedin className="w-5 h-5" />
 </a>
 <a href="https://twitter.com/WebToolKitPro" target="_blank" rel="noopener noreferrer" className="p-3 bg-white dark:bg-[var(--panel)] border border-gray-100 dark:border-[var(--border)] rounded-[10px] text-gray-500 dark:text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:border-[var(--foreground)]/50 transition-all ">
 <Twitter className="w-5 h-5" />
 </a>
 <a href="mailto:hello@wtkpro.site" className="p-3 bg-white dark:bg-[var(--panel)] border border-gray-100 dark:border-[var(--border)] rounded-[10px] text-gray-500 dark:text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:border-[var(--foreground)]/50 transition-all ">
 <Mail className="w-5 h-5" />
 </a>
 </div>
 </div>

 {/* Bio Section */}
 <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
 <div className="md:col-span-2 space-y-6">
 <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Engineering Philosophy</h2>
 <p className="text-lg text-gray-600 dark:text-[var(--muted-foreground)] leading-relaxed font-medium">
 Abu Sufyan is a solo indie maker based in Lahore who builds and runs WebToolkit Pro under Netizen Labs. He is the author of the site&apos;s guides and articles and the builder of its tools.
 </p>
 <p className="text-gray-600 dark:text-[var(--muted-foreground)] leading-relaxed font-medium">
 Most tools process input locally in the browser, so the data never leaves the device. The few tools that must check a live URL or domain say so on the page, because those requests necessarily go through a server.
 </p>
 <div className="pt-8 grid grid-cols-2 gap-6">
 <div className="flex items-start gap-4">
 <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center shrink-0">
 <Zap className="w-5 h-5 text-foreground" />
 </div>
 <div>
 <h3 className="font-bold text-gray-900 dark:text-white text-sm">Edge Optimization</h3>
 <p className="text-xs text-gray-500 dark:text-[var(--muted-foreground)] mt-1">Builds and deploys the site on Next.js and Vercel.</p>
 </div>
 </div>
 <div className="flex items-start gap-4">
 <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center shrink-0">
 <Shield className="w-5 h-5 text-foreground" />
 </div>
 <div>
 <h3 className="font-bold text-gray-900 dark:text-white text-sm">Privacy-First Tools</h3>
 <p className="text-xs text-gray-500 dark:text-[var(--muted-foreground)] mt-1">Keeps tool input on-device wherever the tool allows it.</p>
 </div>
 </div>
 </div>
 <div className="pt-8">
 <div className="bg-gray-50 dark:bg-[var(--panel)] p-8 rounded-[10px] border border-gray-100 dark:border-[var(--border)] ">
 <h3 className="text-[10px] font-bold text-gray-400 dark:text-[var(--muted-foreground)] uppercase tracking-widest font-mono mb-6">Network Contributions</h3>
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
 {[
 { name: 'TradeConvert', desc: 'Trade Engineering Unit Lab', href: 'https://tradeconvert.pro' },
 { name: 'Severance Calc', desc: 'Global Labor Law Engine', href: 'https://www.severancecalculator.xyz/' },

 { name: 'Personal Portfolio', desc: 'Engineering Showcase', href: 'https://abusufyan.xyz' },
 ].map((site) => (
 <a key={site.href} href={site.href} target="_blank" rel="noopener noreferrer" className="group block">
 <div className="flex items-center justify-between text-gray-900 dark:text-white group-hover:text-[var(--foreground)] transition-colors mb-1 font-bold">
 {site.name} <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all" />
 </div>
 <p className="text-xs text-gray-500 dark:text-[var(--muted-foreground)] font-medium">{site.desc}</p>
 </a>
 ))}
 </div>
 </div>
 </div>
 </div>

 <div className="space-y-8">

 {/* LinkedIn Profiles Section */}
 <div>
 <h3 className="text-[10px] font-bold text-gray-400 dark:text-[var(--muted-foreground)] uppercase tracking-widest font-mono mb-4">LinkedIn Profiles</h3>
 <div className="grid grid-cols-1 gap-4">
 <div>
 <p className="text-[9px] font-bold text-gray-400 dark:text-[var(--muted-foreground)]/60 uppercase tracking-widest font-mono mb-2">Personal</p>
 <LinkedInBadge
 vanity="abu-sufyan-b34571410"
 profileUrl="https://pk.linkedin.com/in/abu-sufyan-b34571410"
 displayName="Abu Sufyan"
 />
 </div>
 <div>
 <p className="text-[9px] font-bold text-gray-400 dark:text-[var(--muted-foreground)]/60 uppercase tracking-widest font-mono mb-2">WebToolkit Pro</p>
 <LinkedInBadge
 vanity="abusufyan-wtkpro"
 profileUrl="https://www.linkedin.com/in/abusufyan-wtkpro/"
 displayName="Abu Sufyan · WTK Pro"
 />
 </div>
 </div>
 </div>
 </div>
 </div>

 {/* DEV.to Articles */}
 <div className="mb-20">
 <div className="flex items-center gap-4 mb-8">
 <Terminal className="w-5 h-5 text-[var(--foreground)]" />
 <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Published on DEV Community</h2>
 <div className="flex-grow h-px bg-gray-100 dark:bg-[var(--border)]" />
 <a href="https://dev.to/abusufyan909" target="_blank" rel="noopener noreferrer"
 className="text-[10px] font-bold text-[var(--foreground)] uppercase tracking-widest hover:underline font-mono flex items-center gap-1">
 All Articles <ChevronRight className="w-3 h-3" />
 </a>
 </div>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
 {[
 {
 title: 'UUID v4 vs v7 — Why Every Developer Should Switch in 2026',
 href: 'https://dev.to/abusufyan909/uuid-v4-vs-v7-why-every-developer-should-switch-in-2026-496i',
 tag: 'UUID / Security',
 color: 'text-foreground dark:text-foreground bg-accent dark:bg-accent border-border dark:border-border',
 },
 {
 title: 'How I Built & Deployed WebToolkit Pro — 40 Free Developer Tools, All Client-Side',
 href: 'https://dev.to/abusufyan909/how-i-built-and-deployed-webtoolkit-pro-40-free-developer-tools-all-client-side-56ph',
 tag: 'Build Story',
 color: 'text-foreground dark:text-[var(--foreground)] bg-accent dark:bg-[var(--foreground)]/10 border-border dark:border-[var(--foreground)]/20',
 },
 {
 title: 'Stop Settling for Slow Web Tools',
 href: 'https://dev.to/abusufyan909/stop-settling-for-slow-web-tools-3jkf',
 tag: 'Performance',
 color: 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 border-orange-100 dark:border-orange-800',
 },
 ].map((article) => (
 <a
 key={article.href}
 href={article.href}
 target="_blank"
 rel="noopener noreferrer"
 className="group flex items-start gap-4 p-6 bg-white dark:bg-[var(--panel)] border border-gray-100 dark:border-[var(--border)] rounded-[10px] hover:border-[var(--foreground)]/30 hover:-translate-y-0.5 transition-all"
 >
 <div className="w-9 h-9 rounded-[10px] bg-gray-100 dark:bg-[var(--border)] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
 <FileText className="w-4 h-4 text-gray-500 dark:text-[var(--muted-foreground)]" />
 </div>
 <div className="min-w-0 flex-1">
 <div className="mb-2">
 <span className={`inline-block px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest rounded border ${article.color} font-mono`}>
 {article.tag}
 </span>
 </div>
 <h3 className="font-bold text-gray-900 dark:text-white text-sm leading-snug group-hover:text-[var(--foreground)] transition-colors">
 {article.title}
 </h3>
 </div>
 <ExternalLink className="w-4 h-4 text-gray-300 dark:text-[#4A6080] shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity" />
 </a>
 ))}
 </div>
 </div>

 {/* Identity Panel */}
 <div className="mb-20 p-8 to-white dark:from-[var(--panel)] dark:to-[var(--background)] rounded-[10px] border border-gray-100 dark:border-[var(--border)] ">
 <div className="flex items-center gap-3 mb-6">
 <CheckCircle className="w-5 h-5 text-[var(--foreground)]" />
 <h2 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">Elsewhere on the web</h2>
 </div>
 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
 {[
 { label: 'DEV Community', sub: '3 Articles', href: 'https://dev.to/abusufyan909', icon: Terminal, color: 'text-[var(--foreground)]' },
 { label: 'GitHub', sub: 'abusufyan-netizen', href: 'https://github.com/abusufyan-netizen', icon: Code2, color: 'text-gray-700 dark:text-white' },
 { label: 'Product Hunt', sub: 'WTKPro Listed', href: 'https://www.producthunt.com/products/webtoolkit-pro', icon: Zap, color: 'text-[#DA552F]' },
 ].map((item) => (
 <a
 key={item.label}
 href={item.href}
 target="_blank"
 rel="noopener noreferrer"
 className="group flex flex-col items-center gap-2 p-5 bg-white dark:bg-[var(--background)] border border-gray-100 dark:border-[var(--border)] rounded-[10px] hover:border-[var(--foreground)]/40 transition-all text-center"
 >
 <item.icon className={`w-6 h-6 ${item.color} group-hover:scale-110 transition-transform`} />
 <div className="font-bold text-gray-900 dark:text-white text-sm">{item.label}</div>
 <div className="text-[10px] text-gray-400 dark:text-[#4A6080] font-mono">{item.sub}</div>
 </a>
 ))}
 </div>
 </div>



 {/* Technical Research Section */}
 <div className="mb-20">
 <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight mb-8">Technical Research</h2>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
 {[
 {
 title: 'The WebToolkit Pro Trust Network',
 desc: 'How WebToolkit Pro is built, how its tools handle your data, and who maintains it.',
 href: '/about/'
 },
 {
 title: 'LLM Latency & UX Impact',
 desc: 'A deep-dive into the performance standards required for the next generation of AI-driven web apps.',
 href: '/blog/llm-latency-ux-impact/'
 }
 ].map((post) => (
 <Link key={post.href} href={post.href} className="group p-8 bg-white dark:bg-[var(--panel)] border border-gray-100 dark:border-[var(--border)] rounded-[10px] hover:border-[var(--foreground)]/30 transition-all ">
 <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-[var(--foreground)] transition-colors">{post.title}</h3>
 <p className="text-xs text-gray-500 dark:text-[var(--muted-foreground)] leading-relaxed font-medium mb-4">{post.desc}</p>
 <span className="text-[10px] font-bold text-[var(--foreground)] uppercase tracking-widest flex items-center gap-1 group-hover:gap-2 transition-all">
 Read Publication <ArrowRight className="w-3 h-3" />
 </span>
 </Link>
 ))}
 </div>
 </div>
 {/* Stats / Badges */}
 <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
 {[
 { label: 'Free Tools', val: '160', icon: Code2 },
 { label: 'Guides', val: '20', icon: Globe },
 { label: 'Processing', val: 'In-browser*', icon: Shield },
 { label: 'Response', val: 'Instant', icon: Zap },
 ].map((stat) => (
 <div key={stat.label} className="bg-white dark:bg-[var(--panel)] p-6 rounded-[10px] border border-gray-100 dark:border-[var(--border)] text-center ">
 <stat.icon className="w-5 h-5 text-[var(--foreground)] mx-auto mb-3" strokeWidth={1.5} />
 <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.val}</div>
 <div className="text-[10px] font-bold text-gray-400 dark:text-[var(--muted-foreground)] uppercase tracking-widest font-mono">{stat.label}</div>
 </div>
 ))}
 </div>

 <p className="text-center text-xs text-gray-400 dark:text-[var(--muted-foreground)] -mt-14 mb-20">* Most tools run entirely in your browser. Tools that check a live URL or domain use a server request and say so on the page.</p>

 {/* CTA */}
 <div className="text-center py-20 border-t border-gray-100 dark:border-[var(--border)]">
 <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 tracking-tight uppercase">Collab with Abu Sufyan</h2>
 <div className="flex flex-wrap justify-center gap-4">
 <Link href="/contact/" className=" from-[var(--foreground)] to-[var(--foreground)] text-[var(--background)] px-8 py-4 rounded-[10px] font-bold text-xs uppercase tracking-widest hover: active:scale-95 transition-all">
 Direct Inquiry
 </Link>
 <a href="https://github.com/abusufyan-netizen" target="_blank" rel="noopener noreferrer" className="bg-white dark:bg-[var(--panel)] border border-gray-100 dark:border-[var(--border)] text-gray-900 dark:text-white px-8 py-4 rounded-[10px] font-bold text-xs uppercase tracking-widest hover:border-[var(--foreground)]/50 transition-all">
 View Source Code
 </a>
 <a href="https://pk.linkedin.com/in/abu-sufyan-b34571410" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-white dark:bg-[var(--panel)] border border-gray-100 dark:border-[var(--border)] text-gray-900 dark:text-white px-8 py-4 rounded-[10px] font-bold text-xs uppercase tracking-widest hover:border-[var(--foreground)]/50 hover:text-[var(--foreground)] dark:hover:text-[var(--foreground)] transition-all">
 <Linkedin className="w-4 h-4" /> Connect (Personal)
 </a>
 <a href="https://www.linkedin.com/in/abusufyan-wtkpro/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-white dark:bg-[var(--panel)] border border-gray-100 dark:border-[var(--border)] text-gray-900 dark:text-white px-8 py-4 rounded-[10px] font-bold text-xs uppercase tracking-widest hover:border-[var(--foreground)]/50 hover:text-[var(--foreground)] transition-all">
 <Linkedin className="w-4 h-4" /> Connect (WTK Pro)
 </a>
 </div>
 </div>
 </div>
 )
}
