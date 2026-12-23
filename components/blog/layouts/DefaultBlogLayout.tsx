import React from 'react'
import { ChevronRight, Clock, Mail, Terminal } from 'lucide-react'
import Link from '@/components/ui/NativeLink';
import RelatedToolsInline from '@/components/blog/RelatedToolsInline'
import BlogToolCTA from '@/components/blog/BlogToolCTA'
import AdSlot from '@/components/ads/AdSlot'
import { BlogPost } from '@/lib/blog'

interface DefaultBlogLayoutProps {
 post: BlogPost
 allPosts: BlogPost[]
 relatedPosts: BlogPost[]
 relatedTools: any[]
 toolCTA: any
 formattedDate: string
 formattedLastUpdated: string
 categoryColors: { [k: string]: string }
}

export default function DefaultBlogLayout({
 post,
 allPosts,
 relatedPosts,
 relatedTools,
 toolCTA,
 formattedDate,
 formattedLastUpdated,
 categoryColors
}: DefaultBlogLayoutProps) {
 return (
 <>
 <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css" precedence="default" />
 <article className="dynamic-padding max-w-[960px] mx-auto min-h-screen px-4 sm:px-6">
 {/* Breadcrumb Navigation */}
 <nav aria-label="Breadcrumb" className="mb-10 pt-10">
 <ol className="flex items-center flex-wrap gap-2 text-[13px] text-muted-foreground">
 <li>
 <Link href="/" className="hover:text-[var(--foreground)] transition-colors">
 Home
 </Link>
 </li>
 <li className="text-border">/</li>
 <li>
 <Link href="/blog/" className="hover:text-[var(--foreground)] transition-colors">
 Blog
 </Link>
 </li>
 <li className="text-border">/</li>
 <li>
 <span className="text-[var(--foreground)]">{post.title}</span>
 </li>
 </ol>
 </nav>

 {/* Post Header */}
 <header className="mb-12">
 <div className="flex items-center gap-4 mb-6">
 <span className="badge-pill">
 {post.category}
 </span>
 </div>

 <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-4 leading-[1.15] tracking-[-0.03em] max-w-[760px]">
 {post.title}
 </h1>
 <div className="article-meta flex items-center gap-1.5 mb-5"><Clock className="w-3.5 h-3.5" strokeWidth={1.5} /> {post.readTime}</div>

 <p className="text-[15px] text-muted-foreground leading-relaxed mb-8 max-w-[760px]">
 {post.description}
 </p>

 <div className="article-meta flex flex-wrap items-center gap-x-3 gap-y-1 pb-8 border-b border-[var(--border)] mb-10">
 <time dateTime={post.date} itemProp="datePublished">
 Published: {formattedDate}
 </time>
 <span className="text-border">•</span>
 <time dateTime={post.lastUpdated} itemProp="dateModified">
 Last Updated: {formattedLastUpdated}
 </time>
 <span className="text-border">•</span>
 <span itemProp="author" className="text-muted-foreground">{post.author}</span>
 </div>

 {/* TL;DR Section */}
 {post.tldr && (
 <div className="mb-12 rounded-[10px] border border-[var(--border)] bg-[var(--panel)] p-6 max-w-[760px]">
<div className="badge-pill mb-4">Summary</div>
<p className="text-[15px] text-foreground leading-relaxed">
 &quot;{post.tldr}&quot;
 </p>
 </div>
 )}

 {/* Latest 30 Posts Scroller */}
 <div className="mb-16">
 <div className="flex items-center justify-between mb-4 px-2">
 <h2 className="text-[13px] font-medium text-muted-foreground">More articles</h2>
 <Link href="/blog/" className="text-[13px] font-medium hover:underline underline-offset-4">View all</Link>
 </div>
 <div className="flex gap-4 overflow-x-auto pb-6 no-scrollbar snap-x">
 {allPosts.slice(0, 30).map((p) => (
 <Link 
 key={p.slug} 
 href={`/blog/${p.slug}`}
 className={`flex-shrink-0 w-[280px] p-5 rounded-[10px] border snap-start transition-all ${
 p.slug === post.slug 
 ? 'bg-[var(--panel)] border-[var(--border-strong)]' 
 : 'border-[var(--border)] hover:bg-[var(--panel)]'
 }`}
 >
 <div className="text-[11px] font-medium text-muted-foreground mb-2">{p.category}</div>
 <h3 className="text-[14px] font-medium text-foreground leading-snug line-clamp-2 mb-3">{p.title}</h3>
 <div className="flex items-center gap-1 text-[12px] font-medium">
 Read <ChevronRight className="w-3 h-3" strokeWidth={1.5} />
 </div>
 </Link>
 ))}
 </div>
 </div>
 </header>

 {/* Ad Slot - Top */}
 <AdSlot minHeight="90px" className="mb-12" />

 {/* Article Content */}
 <div
 className="article-prose"
 dangerouslySetInnerHTML={{ __html: post.htmlContent || '' }}
 />

 {/* ── PRIMARY TOOL CTA (blog → tool conversion) ── */}
 <BlogToolCTA cta={toolCTA} />

 {/* Expert Tips Section */}
 {post.expertTips && post.expertTips.length > 0 && (
 <div className="mt-14 p-6 border border-[var(--border)] bg-[var(--panel)] rounded-[10px] max-w-[760px]">
 <div className="relative z-10">
 <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-foreground mb-5">Key takeaways</h3>
 <ul className="space-y-4">
 {post.expertTips.map((tip, idx) => (
 <li key={idx} className="flex items-start gap-3 text-[14px] text-muted-foreground leading-relaxed">
 <span className="mt-0.5 text-muted-foreground font-mono text-[12px]">{idx + 1}.</span>
 {tip}
 </li>
 ))}
 </ul>
 </div>
 </div>
 )}

 {/* FAQ Section */}
 {post.faqs && post.faqs.length > 0 && (
 <section className="mt-16 max-w-[760px]">
 <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-foreground mb-6">Frequently Asked Questions</h2>
 <div className="border-t border-[var(--border)]">
 {post.faqs.map((faq, idx) => (
 <div key={idx} className="py-6 border-b border-[var(--border)]">
 <h3 className="font-medium text-[16px] tracking-[-0.01em] text-foreground mb-2 flex items-start gap-3">
 <span className="text-muted-foreground font-mono text-[13px] mt-0.5">Q.</span> {faq.q}
 </h3>
 <p className="text-[14px] text-muted-foreground leading-relaxed pl-7">
 {faq.a}
 </p>
 </div>
 ))}
 </div>
 </section>
 )}

 {/* Semantic Authority Loop: Related Tools Widget */}
 <RelatedToolsInline tools={relatedTools} />


 {/* Footer Meta */}
 <div className="mt-20 pt-12 border-t border-border">
 <div className="flex flex-wrap gap-3 mb-12">
 {post.tags.map((tag) => (
 <span
 key={tag}
 className="article-chip"
 >
 #{tag}
 </span>
 ))}
 </div>

 <div className="p-6 bg-[var(--panel)] rounded-[10px] border border-[var(--border)]">
 <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--foreground)]/5 hidden rounded-full translate-x-1/3 -translate-y-1/3 group-hover:bg-[var(--foreground)]/10 transition-colors duration-500" />
 <div className="absolute bottom-0 left-0 w-64 h-64 bg-[var(--foreground)]/5 hidden rounded-full -translate-x-1/3 translate-y-1/3" />
 
 <div className="relative z-10">
 <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
 <div className="flex items-center gap-6">
 <div className="w-12 h-12 rounded-full border border-[var(--border)] bg-[var(--background)] flex items-center justify-center font-medium text-foreground text-[15px] shrink-0">
 {post.author.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
 </div>
 </div>
 <div>
 <h3 className="text-[16px] font-medium text-foreground tracking-[-0.01em] mb-1">{post.author}</h3>
 <p className="text-[13px] text-muted-foreground mb-2">
 {post.author === 'Abu Sufyan' ? 'Founder, Netizen Labs' : 'Contributing Author'}
 </p>
 {post.author === 'Abu Sufyan' && (
 <p className="text-sm text-muted-foreground/90 leading-relaxed max-w-md">
 Abu Sufyan builds and runs WebToolkit Pro and the other Netizen Labs sites and channels.
 </p>
 )}
 </div>
 </div>

 <div className="flex flex-wrap gap-4 mt-4 md:mt-0">
 <a href="mailto:contact@wtkpro.site" className="text-[13px] font-medium hover:underline underline-offset-4 flex items-center gap-1.5">
 <Mail className="w-3.5 h-3.5" /> contact@wtkpro.site
 </a>
 <a href="https://dev.to/webtoolkitpro" target="_blank" rel="noopener noreferrer" className="text-[13px] text-muted-foreground hover:text-foreground flex items-center gap-1.5 transition-colors">
 <Terminal className="w-3.5 h-3.5" /> Dev.to/WebToolkitPro
 </a>
 </div>
 </div>


 </div>
 </div>
 </div>

 {/* Related Articles */}
 {relatedPosts.length > 0 && (
 <section className="mt-24 pt-16 border-t border-border" aria-label="Related articles">
 <div className="flex items-center justify-between mb-12">
 <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-foreground">Related articles</h2>
 <Link href="/blog/" className="text-[13px] font-medium hover:underline underline-offset-4">All articles</Link>
 </div>
 <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
 {relatedPosts.map((related) => (
 <Link
 key={related.slug}
 href={`/blog/${related.slug}`}
 className="group block"
 >
 <article className="rounded-[10px] border border-[var(--border)] p-5 hover:bg-[var(--panel)] transition-colors h-full">
 <span className="badge-pill">
 {related.category}
 </span>
 <h3 className="text-[15px] font-medium text-foreground mt-4 mb-2 leading-snug">
 {related.title}
 </h3>
 <span className="text-[12px] text-muted-foreground/50">{related.readTime}</span>
 </article>
 </Link>
 ))}
 </div>
 </section>
 )}

 {/* Ad Slot - Bottom */}
 <AdSlot minHeight="250px" className="mt-16" />
 </article>
 </>
 )
}
