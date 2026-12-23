import React from 'react'
import { Clock, Mail, CheckCircle2 } from 'lucide-react'
import Link from '@/components/ui/NativeLink';
import RelatedToolsInline from '@/components/blog/RelatedToolsInline'
import BlogToolCTA from '@/components/blog/BlogToolCTA'
import AdSlot from '@/components/ads/AdSlot'
import { BlogPost } from '@/lib/blog'

interface JournalLayoutProps {
 post: BlogPost
 allPosts: BlogPost[]
 relatedPosts: BlogPost[]
 relatedTools: any[]
 toolCTA: any
 formattedDate: string
 formattedLastUpdated: string
 categoryColors: { [k: string]: string }
}

export default function JournalLayout({
 post,
 allPosts,
 relatedPosts,
 relatedTools,
 toolCTA,
 formattedDate,
 formattedLastUpdated,
 categoryColors
}: JournalLayoutProps) {
 return (
 <>
 <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css" precedence="default" />
 <article className="min-h-screen">
 
 {/* Header */}
 <header className="border-b border-[var(--border)] pt-10 pb-10 px-4 sm:px-6">
 {/* Subtle Grid Background */}

 <div className="max-w-[960px] mx-auto">
 <div className="mb-5"><span className="badge-pill">{post.category}</span></div>

 <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-4 leading-[1.15] tracking-[-0.03em] max-w-[760px]">
 {post.title}
 </h1>

 <p className="text-[15px] text-muted-foreground leading-relaxed max-w-[760px] mb-6">
 {post.description}
 </p>

 <div className="article-meta flex flex-wrap items-center gap-x-3 gap-y-1">
 <div className="flex items-center gap-2">
 <Clock className="w-3.5 h-3.5" strokeWidth={1.5} /> {post.readTime}
 </div>
 <div className="hidden sm:block w-1 h-1 rounded-full bg-[var(--border)]" />
 <div>Published {formattedDate}</div>
 <div className="hidden sm:block w-1 h-1 rounded-full bg-[var(--border)]" />
 <div>{post.author}</div>
 </div>
 </div>
 </header>

 <div className="max-w-[960px] mx-auto px-4 sm:px-6 py-12">
 
 {/* Executive TLDR */}
 {post.tldr && (
 <div className="mb-12 rounded-[10px] border border-[var(--border)] bg-[var(--panel)] p-6 max-w-[760px]">
<div className="badge-pill mb-4">Summary</div>
<p className="text-[15px] text-foreground leading-relaxed">
 &quot;{post.tldr}&quot;
 </p>
 </div>
 )}

 {/* Article Content */}
 <div
 className="article-prose"
 dangerouslySetInnerHTML={{ __html: post.htmlContent || '' }}
 />

 {/* Expert Technical Directives */}
 {post.expertTips && post.expertTips.length > 0 && (
 <div className="mt-14 border border-[var(--border)] bg-[var(--panel)] rounded-[10px] max-w-[760px] p-6">
 <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-foreground mb-5">Key takeaways</h3>
<div>
 <ul className="space-y-4">
 {post.expertTips.map((tip, idx) => (
 <li key={idx} className="flex items-start gap-4">
 <CheckCircle2 className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" strokeWidth={1.5} />
 <span className="text-[14px] text-muted-foreground leading-relaxed">{tip}</span>
 </li>
 ))}
 </ul>
 </div>
 </div>
 )}

 {/* ── PRIMARY TOOL CTA (blog → tool conversion) ── */}
 <div>
 <BlogToolCTA cta={toolCTA} />
 </div>

 <RelatedToolsInline tools={relatedTools} />

 {/* Tags + author */}
 <div className="mt-16 pt-10 border-t border-[var(--border)]">
 <div className="flex flex-wrap gap-3 mb-12">
 {post.tags.map((tag) => (
 <span
 key={tag}
 className="article-chip"
 >
 {tag}
 </span>
 ))}
 </div>

 <div className="bg-[var(--panel)] border border-[var(--border)] p-6 rounded-[10px]">
 <div className="badge-pill mb-5">Author</div>
 <div className="flex items-start gap-6">
 <div className="w-12 h-12 rounded-full border border-[var(--border)] bg-[var(--background)] flex items-center justify-center text-foreground text-[15px] font-medium shrink-0">
 {post.author.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
 </div>
 <div>
 <h3 className="text-[16px] font-medium text-foreground tracking-[-0.01em] mb-1">{post.author}</h3>
 <p className="text-sm text-[var(--muted-foreground)] leading-relaxed max-w-lg mb-4">
 Founder, Netizen Labs. Builds and runs WebToolkit Pro and the other Netizen Labs sites and channels.
 </p>
 <a href="mailto:contact@wtkpro.site" className="text-[13px] font-medium hover:underline underline-offset-4 flex items-center gap-1.5">
 <Mail className="w-4 h-4" /> contact@wtkpro.site
 </a>
 </div>
 </div>
 </div>
 </div>

 <AdSlot minHeight="250px" className="mt-16" />
 </div>
 </article>
 </>
 )
}
