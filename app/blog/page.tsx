import React from 'react'
import Link from '@/components/ui/NativeLink';
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { getAllPosts } from '@/lib/blog'
import AdSlot from '@/components/ads/AdSlot'
import { getToolBySlug } from '@/lib/tools'
import RelatedToolsInline from '@/components/blog/RelatedToolsInline'
import { TOOL_COUNT } from '@/lib/constants'

// ISR: cache blog listing at the CDN edge for 1 hour
// This is the primary fix for the /blog RES 83 score → targets TTFB reduction
export const revalidate = 3600

export async function generateMetadata({ searchParams }: { searchParams: { page?: string, jpage?: string } }) {
 const isTauri = process.env.TAURI_ENV === 'true'
 const page = isTauri ? '1' : (searchParams?.page || '1')
 const jpage = isTauri ? '1' : (searchParams?.jpage || '1')
 
 let url = 'https://wtkpro.site/blog/'
 const params = []
 if (page !== '1') params.push(`page=${page}`)
 if (jpage !== '1') params.push(`jpage=${jpage}`)
 
 if (params.length > 0) {
 url += `?${params.join('&')}`
 }

 const pageSuffix = page !== '1' ? ` - Page ${page}` : '';
 const title = `Web Dev Tutorials, SEO Guides & Cases${pageSuffix} | WebToolkit Pro`;
 const description = `Master modern web development with free expert tutorials, technical guides, and performance case studies. Learn secure workflows, CSS, and technical SEO.${pageSuffix ? ' ' + pageSuffix.trim() : ''}`;

 return {
 title: title,
 description: description,
 keywords: 'web development blog, developer tutorials, coding tips, programming guides, web development best practices',
 alternates: {
 canonical: url,
 },
 openGraph: {
 title: title,
 description: description,
 url: url,
 siteName: 'WebToolkit Pro',
 images: [
 {
 url: 'https://wtkpro.site/blog-og-image.jpg',
 width: 1200,
 height: 630,
 alt: 'WebToolkit Pro Developer Blog',
 },
 ],
 type: 'website',
 locale: 'en_US',
 },
 twitter: {
 card: 'summary_large_image',
 title: title,
 description: description,
 site: '@WebToolkitPro',
 images: ['https://wtkpro.site/blog-og-image.jpg'],
 },
 }
}


function Pagination({ currentPage, totalItems, limit, paramName }: { currentPage: number, totalItems: number, limit: number, paramName: string }) {
 const totalPages = Math.ceil(totalItems / limit)
 if (totalPages <= 1) return null

 const pages = []
 for (let i = 1; i <= totalPages; i++) pages.push(i)

 return (
 <div className="flex items-center justify-center gap-2 mt-12 mb-8">
 {currentPage > 1 && (
 <Link 
 href={currentPage - 1 === 1 ? '/blog' : `/blog?${paramName}=${currentPage - 1}`}
 aria-label="Previous Page"
 className="p-2 rounded-lg bg-[var(--panel)] border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:border-[var(--foreground)]/50 transition-all"
 >
 <ChevronLeft className="w-5 h-5" />
 </Link>
 )}
 
 {pages.map(page => (
 <Link
 key={page}
 href={page === 1 ? '/blog' : `/blog?${paramName}=${page}`}
 aria-label={`Page ${page}`}
 className={`w-10 h-10 flex items-center justify-center rounded-md border text-[13px] font-medium transition-colors ${
 page === currentPage 
 ? 'bg-[var(--foreground)] border-[var(--foreground)] text-[var(--primary-foreground)]' 
 : 'bg-card border-border text-muted-foreground hover:border-[var(--foreground)]/50'
 }`}
 >
 {page}
 </Link>
 ))}

 {currentPage < totalPages && (
 <Link 
 href={`/blog?${paramName}=${currentPage + 1}`}
 aria-label="Next Page"
 className="p-2 rounded-lg bg-elevated border border-border text-muted-foreground hover:text-[var(--foreground)] hover:border-[var(--foreground)]/50 transition-all"
 >
 <ChevronRight className="w-5 h-5" />
 </Link>
 )}
 </div>
 )
}

export default function BlogPage({ searchParams }: { searchParams: { page?: string, jpage?: string } }) {
 const isTauri = process.env.TAURI_ENV === 'true'
 const allPosts = getAllPosts()
 const blogs = allPosts.filter(p => p.type === 'blog')
 const journals = allPosts.filter(p => p.type === 'journal')

 const blogPage = isTauri ? 1 : parseInt(searchParams?.page || '1')
 const journalPage = isTauri ? 1 : parseInt(searchParams?.jpage || '1')
 const limit = isTauri ? 1000 : 30

 const blogStart = (blogPage - 1) * limit
 const currentBlogs = blogs.slice(blogStart, blogStart + limit)

 const journalStart = (journalPage - 1) * limit
 const currentJournals = journals.slice(journalStart, journalStart + limit)

 return (
 <>
 <div className="dynamic-padding max-w-[1200px] mx-auto min-h-screen px-4 sm:px-6">
 {/* Hero Section */}
 <div className="mb-12 pt-10 max-w-[760px]">
 <span className="badge-pill mb-5">Blog</span>
 <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-4 tracking-[-0.03em] leading-[1.15]">
 Developer Blog &amp; Case Studies
 </h1>
 <p className="text-[15px] text-muted-foreground max-w-[760px] leading-relaxed">
 Expert web development insights to level up your skills. From performance research to CSS architecture.
 </p>
 </div>

 {/* Featured Tools Strip (Breaking the Blog Silo) */}
 {blogPage === 1 && (
 <div className="mb-16">
 <RelatedToolsInline tools={[
 getToolBySlug('jwt-decoder-generator'),
 getToolBySlug('json-yaml-jsonl-converter'),
 getToolBySlug('regex-tester'),
 getToolBySlug('site-audit-pro'),
 getToolBySlug('password-entropy-tester'),
 getToolBySlug('css-generators'),
 ].filter((t): t is NonNullable<typeof t> => t !== undefined)} />
 </div>
 )}

 {/* Blogs Section */}
 <section className="mb-16">
 <div className="flex items-center justify-between mb-8 border-b border-[var(--border)] pb-5">
 <div>
 <h2 className="text-[22px] font-semibold text-foreground tracking-[-0.02em]">Technical Blogs</h2>
 <p className="text-sm text-muted-foreground mt-1">Tutorials, news, and deep dives for daily development.</p>
 </div>
 <div className="badge-pill">
 {blogs.length} Articles
 </div>
 </div>

 <div className="hairline-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
 {currentBlogs.map((post) => (
 <Link key={post.slug} href={`/blog/${post.slug}`} className="group block h-full">
 <article className="p-6 h-full flex flex-col">
  <div className="flex items-center justify-between mb-4">
 <span className="badge-pill">
 {post.category}
 </span>
 <span className="text-[12px] text-muted-foreground">
 {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
 </span>
 </div>
 <h3 className="text-[16px] font-medium text-foreground mb-2 leading-snug">{post.title}</h3>
 <p className="text-[13.5px] text-muted-foreground leading-relaxed mb-6 flex-grow line-clamp-3">{post.description}</p>
 <div className="flex items-center justify-between pt-4 border-t border-[var(--border)]">
 <span className="text-[13px] font-medium flex items-center gap-1">Read article <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.5} /></span>
 <span className="text-[12px] text-muted-foreground">{post.readTime}</span>
 </div>
 </article>
 </Link>
 ))}
 </div>

 <Pagination currentPage={blogPage} totalItems={blogs.length} limit={limit} paramName="page" />
 </section>

 {/* Ad Slot - Middle */}
 <AdSlot minHeight="90px" className="mb-16" />

 {/* Journals Section */}
 <section className="mb-16">
 <div className="flex items-center justify-between mb-8 border-b border-[var(--border)] pb-5">
 <div>
 <h2 className="text-[22px] font-semibold text-foreground tracking-[-0.02em]">Case Studies</h2>
 <p className="text-sm text-muted-foreground mt-1">Technical Guides & Performance Case Studies.</p>
 </div>
 <div className="badge-pill">
 {journals.length} Papers
 </div>
 </div>

 <div className="hairline-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
 {currentJournals.map((post) => (
 <Link key={post.slug} href={`/blog/${post.slug}`} className="group block h-full">
 <article className="p-6 h-full flex flex-col">
  <div className="flex items-center justify-between mb-4">
 <span className="badge-pill">
 {post.category}
 </span>
 <span className="text-[12px] text-muted-foreground">
 Case study
 </span>
 </div>
 <h3 className="text-[16px] font-medium text-foreground mb-2 leading-snug">{post.title}</h3>
 <p className="text-[13.5px] text-muted-foreground leading-relaxed mb-6 flex-grow line-clamp-3">{post.description}</p>
 <div className="flex items-center justify-between pt-4 border-t border-[var(--border)]">
 <span className="text-[13px] font-medium">Read case study</span>
 <span className="text-[12px] text-muted-foreground">{post.readTime}</span>
 </div>
 </article>
 </Link>
 ))}
 </div>

 <Pagination currentPage={journalPage} totalItems={journals.length} limit={limit} paramName="jpage" />
 </section>
 {/* SEO Content Block (Resolves Thin Content Penalty) */}
 <section className="mt-16 pt-10 border-t border-[var(--border)] article-prose">
 <h2>About the WebToolkit Pro Developer Blog</h2>
 <p>
 Welcome to the official WebToolkit Pro Developer Blog. In the rapidly evolving landscape of modern software engineering, mastering your toolbelt is just as critical as mastering your programming languages. We built this technical resource center to bridge the gap between theoretical knowledge and practical, daily execution for frontend engineers, backend architects, and technical SEO specialists.
 </p>
 <p>
 Our editorial philosophy strictly avoids generic, high-level fluff. Instead, we publish granular, actionable tutorials and rigorous case studies. Whether you are learning how to securely parse authentication payloads using our <Link href="/tools/jwt-decoder-generator/" >JWT Decoder</Link>, formatting massive API responses with our <Link href="/tools/json-to-code-generator/" >JSON utilities</Link>, or deep-diving into the nuances of Core Web Vitals, every article is engineered to solve specific friction points in your development workflow.
 </p>
 <p>
 By pairing these technical guides directly with our suite of {TOOL_COUNT} zero-knowledge, client-side web developer tools, we aim to provide an unmatched educational ecosystem. You don&apos;t just read about how cryptographic hashes or Regular Expressions work—you immediately apply those concepts using our offline utilities, ensuring absolute data privacy and zero latency. Bookmark this page, as our engineering team publishes new performance studies and technical deep-dives on a weekly basis to keep you at the cutting edge of web development.
 </p>
 </section>

 {/* Ad Slot - Bottom */}
 <AdSlot minHeight="250px" className="mt-16" />
 </div>

 {/* JSON-LD Structured Data */}
 <script
 type="application/ld+json"
 dangerouslySetInnerHTML={{
 __html: JSON.stringify({
 '@context': 'https://schema.org',
 '@type': 'Blog',
 'name': 'WebToolkit Pro Developer Blog & Case Studies',
 'description': 'Expert web development tips, tutorials, and research papers.',
 'url': 'https://wtkpro.site/blog',
 'publisher': {
 '@type': 'Organization',
 'name': 'WebToolkit Pro',
 'url': 'https://wtkpro.site/',
 'logo': {
 '@type': 'ImageObject',
 'url': 'https://wtkpro.site/logo-high-res.png'
 },
 'sameAs': [
 'https://github.com/WebToolkit-Pro',
 'https://twitter.com/WebToolKitPro',
 'https://producthunt.com/products/webtoolkit-pro'
 ]
 },

 'blogPost': allPosts.map((post) => ({
 '@type': 'BlogPosting',
 'headline': post.title,
 'description': post.description,
 'datePublished': post.date,
 'author': {
 '@type': 'Organization',
 'name': post.author,
 },
 'url': `https://wtkpro.site/blog/${post.slug}`,
 })),
 }),
 }}
 />
 <script
 type="application/ld+json"
 dangerouslySetInnerHTML={{
 __html: JSON.stringify({
 '@context': 'https://schema.org',
 '@type': 'BreadcrumbList',
 'itemListElement': [
 {
 '@type': 'ListItem',
 'position': 1,
 'name': 'Home',
 'item': 'https://wtkpro.site/',
 },
 {
 '@type': 'ListItem',
 'position': 2,
 'name': 'Blog',
 'item': 'https://wtkpro.site/blog/',
 },
 ],
 }),
 }}
 />
 </>
 )
}
