import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import rehypeStringify from 'rehype-stringify'
import gfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'

const INTERNAL_LINKS = [
 // Developer Tools
 { keyword: 'JSON Formatter', url: '/tools/json-formatter/' },
 { keyword: 'format JSON', url: '/tools/json-formatter/' },
 { keyword: 'validate JSON', url: '/tools/json-formatter/' },
 { keyword: 'Password Generator', url: '/tools/password-generator/' },
 { keyword: 'secure passwords', url: '/tools/password-generator/' },
 { keyword: 'strong passwords', url: '/tools/password-generator/' },
 { keyword: 'password entropy', url: '/tools/password-generator/' },
 { keyword: 'RegEx Tester', url: '/tools/regex-tester/' },
 { keyword: 'Regular Expressions', url: '/tools/regex-tester/' },
 { keyword: 'RegEx patterns', url: '/tools/regex-tester/' },
 { keyword: 'JWT Decoder', url: '/tools/jwt-decoder-generator/' },
 { keyword: 'JSON Web Tokens', url: '/tools/jwt-decoder-generator/' },
 { keyword: 'decode JWT', url: '/tools/jwt-decoder-generator/' },
 { keyword: 'Hash Generator', url: '/tools/hash-generator/' },
 { keyword: 'Base64 encode', url: '/tools/base64-encoder-decoder/' },
 { keyword: 'XML formatter', url: '/tools/xml-beautifier/' },
 
 // SEO & Network
 { keyword: 'Redirect Checker', url: '/tools/redirect-checker/' },
 { keyword: 'What is my IP', url: '/tools/what-is-my-ip/' },
 { keyword: 'XML Sitemap Validator', url: '/tools/sitemap-validator/' },
 { keyword: 'Robots.txt Generator', url: '/tools/robots-txt-toolkit/' },
 { keyword: 'Meta Tag Generator', url: '/tools/meta-tag-generator/' },
 
 // Broad Hubs
 { keyword: 'developer tools', url: '/tools/hub/developer-tools/' },
 
 // Blogs & Architecture
 { keyword: 'Edge Computing', url: '/guides/devops/' },
 { keyword: 'Edge Functions', url: '/guides/devops/' },
 { keyword: 'JSON formatting', url: '/guides/json/' },
 { keyword: 'technical SEO', url: '/guides/seo/' },
 { keyword: 'structured data', url: '/guides/seo/' },
 { keyword: 'meta tags', url: '/guides/seo/' },
 { keyword: 'Trust Network', url: '/about/' },
 { keyword: 'RFC 8259', url: '/guides/json/' },
 { keyword: 'JSON-LD', url: '/tools/schema-markup-generator/' },
 { keyword: 'Edge Runtime', url: '/guides/devops/' },
 { keyword: 'TTFB', url: '/guides/performance/' },
 
 // External Authored

 { keyword: 'Abu Sufyan', url: 'https://abusufyan.xyz' },
]

export function getRelatedToolsForPost(postTags: string[], limit: number = 3) {
 // Safe dynamic import to avoid circular dependencies if getTools is imported here directly
 const { getTools } = require('./tools')
 const allTools = getTools()
 
 const related = allTools.map((tool: any) => {
 let score = 0
 const tagOverlap = tool.tags.filter((tag: string) => postTags.includes(tag)).length
 score += tagOverlap * 10
 return { tool, score }
 })
 .filter((item: any) => item.score > 0)
 .sort((a: any, b: any) => b.score - a.score)
 .slice(0, limit)
 .map((item: any) => item.tool)
 
 return related
}

function applySmartLinks(htmlString: string): string {
 // The blog layout renders the post title as the page H1; demote any
 // markdown H1 in the body so posts have exactly one H1.
 let processedHtml = htmlString.replace(/<h1(\s[^>]*)?>/gi, '<h2$1>').replace(/<\/h1>/gi, '</h2>');
 
 INTERNAL_LINKS.forEach(({ keyword, url }) => {
 // Safely skip <a> tags and other HTML tags to prevent nested links or malformed attributes
 const regex = new RegExp(`(<a\\b[^>]*>.*?<\\/a>)|(<[^>]+>)|\\b(${keyword})\\b`, 'gi');
 processedHtml = processedHtml.replace(regex, (match, aTag, otherTag, kw) => {
 if (aTag) return aTag;
 if (otherTag) return otherTag;
 return `<a href="${url}" class="text-foreground dark:text-foreground font-bold hover:underline transition-all decoration-current">${kw}</a>`;
 });
 });

 // Tool Path Auto-Linker
 // Matches /tools/slug/ and converts to a styled link. 
 // Safely ignores <a> tags, HTML tags, and absolute URLs to prevent issues like https://wtkpro.site<a href=...
 const toolRegex = /(<a\b[^>]*>.*?<\/a>)|(<[^>]+>)|(https?:\/\/[^\s<"']+)|(\/tools\/([a-z0-9-]+)\/?)/gi;
 processedHtml = processedHtml.replace(toolRegex, (match, aTag, otherTag, fullUrl, toolPath, slug) => {
 if (aTag) return aTag;
 if (otherTag) return otherTag;
 if (fullUrl) return fullUrl;

 // Format the slug into a readable name (e.g., json-formatter -> Json Formatter)
 const name = slug.split('-').map((word: string) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
 return `<a href="/tools/${slug}/" class="text-[var(--foreground)] font-bold hover:underline transition-all decoration-[var(--foreground)]/30">${name}</a>`;
 });

 return processedHtml;
}

function applyPremiumStyles(htmlString: string): string {
 let processedHtml = htmlString;
 
 // Transform [x] into premium checkmark
 processedHtml = processedHtml.replace(/\[x\]/g, `
 <span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[var(--foreground)]/20 border border-[var(--foreground)]/40 mr-2 transform translate-y-0.5">
 <svg class="w-3 h-3 text-[var(--foreground)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
 </svg>
 </span>
 `);

 // Transform [ ] into empty checkmark
 processedHtml = processedHtml.replace(/\[ \]/g, `
 <span class="inline-flex items-center justify-center w-5 h-5 rounded-full border border-[var(--border)] mr-2 transform translate-y-0.5"></span>
 `);

 // Detect "AIO Checklist" and wrap in premium block
 const checklistRegex = /(<h3>.*AIO Checklist.*<\/h3>)\s*<ul>([\s\S]*?)<\/ul>/gi;
 processedHtml = processedHtml.replace(checklistRegex, (match, header, list) => {
 return `
 <div class="my-12 p-8 bg-[var(--panel)] border border-[var(--border)] rounded-[10px] relative overflow-hidden group">
 <div class="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
 <svg class="w-16 h-16 text-[var(--foreground)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
 </svg>
 </div>
 <div class="relative z-10">
 <div class="flex items-center gap-2 mb-6">
 <span class="w-8 h-8 rounded-lg from-[var(--foreground)] to-[var(--foreground)] flex items-center justify-center">
 <svg class="w-4 h-4 text-[var(--background)]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
 </span>
 <span class="text-[10px] font-bold text-[var(--foreground)] uppercase tracking-widest">Authority Signals</span>
 </div>
 ${header}
 <div class="mt-4 prose-ul:list-none prose-li:pl-0">
 <ul class="space-y-3">
 ${list}
 </ul>
 </div>
 </div>
 </div>
 `;
 });

 return processedHtml;
}

export interface BlogPost {
 slug: string
 title: string
 description: string
 date: string
 lastUpdated: string
 category: string
 tags: string[]
 keywords: string[]
 readTime: string
 tldr?: string
 author: string
 image: string
 imageAlt: string
 seoTitle?: string
 content: string
 htmlContent?: string
 faqs?: { q: string; a: string }[]
 expertTips?: string[]
 steps?: { name: string; text: string }[]
 type: 'blog' | 'journal'
}


function normalizeAuthor(author?: string): string {
  if (!author || /webtoolkit pro (team|engineering)/i.test(author)) return 'Abu Sufyan'
  return author
}

// Posts repeat an authorship/freshness line in the body; the layout already
// renders one quiet meta line, so strip the in-body duplicate.
function stripBodyMetaLine(content: string): string {
  return content.replace(/^\*?Published\b[^\n]*\bBy\b[^\n]*\*?\s*$/gim, '')
}

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog')

// Older posts use an article:/meta- frontmatter dialect with no category,
// tags, keywords or faqs fields. Derive them so those posts still get a
// real category, related tools, keywords and FAQPage schema instead of
// silently falling back to "General" with no structured data.
function splitList(value: unknown): string[] {
 if (Array.isArray(value)) return value.map(String)
 if (typeof value === 'string') return value.split(',').map(s => s.trim()).filter(Boolean)
 return []
}

function extractBodyFaqs(content: string): { q: string; a: string }[] {
 const section = content.match(/##\s+(?:Comprehensive FAQ|Frequently asked questions|FAQ)\s*\n([\s\S]*?)(?=\n##\s|$)/i)
 if (!section) return []
 const faqs: { q: string; a: string }[] = []
 const parts = section[1].split(/\n###\s+/).slice(1)
 for (const part of parts) {
 const nl = part.indexOf('\n')
 if (nl === -1) continue
 const q = part.slice(0, nl).trim()
 const a = part.slice(nl + 1).replace(/\[[^\]]*\]\([^)]*\)/g, m => m.slice(1, m.indexOf(']')))
 .replace(/[*_`>#]/g, '').replace(/\s+/g, ' ').trim()
 if (q.endsWith('?') && a.length > 20) faqs.push({ q, a: a.slice(0, 600) })
 }
 return faqs.slice(0, 6)
}

function postFields(data: Record<string, any>, content: string) {
 const category = data.category || data['article:section'] || 'General'
 return {
 category,
 tags: splitList(data.tags).length ? splitList(data.tags) : splitList(data['article:tag']),
 keywords: splitList(data.keywords).length ? splitList(data.keywords) : splitList(data['meta-keywords']),
 faqs: Array.isArray(data.faqs) && data.faqs.length ? data.faqs : extractBodyFaqs(content),
 image: data.image || (typeof data['og:image'] === 'string' ? data['og:image'].replace('https://wtkpro.site', '') : ''),
 type: (['Research', 'Engineering'].includes(category) ? 'journal' : 'blog') as 'blog' | 'journal',
 }
}

let cachedPosts: BlogPost[] | null = null
const cachedPostsBySlug: Record<string, BlogPost> = {}

export function getAllPosts(): BlogPost[] {
 if (process.env.NODE_ENV === 'production' && cachedPosts) {
 return cachedPosts
 }

 if (!fs.existsSync(BLOG_DIR)) return []

 const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith('.md') && !f.startsWith('_'))

 const posts = files.map((filename) => {
 const slug = filename.replace(/\.md$/, '')
 const filePath = path.join(BLOG_DIR, filename)
 const fileContent = fs.readFileSync(filePath, 'utf-8')
 const { data, content } = matter(fileContent)
 const fields = postFields(data, content)
 return {
 slug,
 title: data.title || '',
 description: data.description || data['meta-description'] || '',
 date: data.date || data['article:published_time'] || new Date().toISOString(),
 lastUpdated: data.lastUpdated || data['article:modified_time'] || data.date || data['article:published_time'] || new Date().toISOString(),
 category: fields.category,
 tags: fields.tags,
 keywords: fields.keywords,
 readTime: data.readTime || '5 min read',
 tldr: data.tldr || '',
 author: normalizeAuthor(data.author || data['article:author']),
 image: fields.image,
 imageAlt: data.imageAlt || data.title || '',
 seoTitle: data.seoTitle || '',
 content,
 faqs: fields.faqs,
 expertTips: data.expertTips || [],
 steps: data.steps || [],
 type: fields.type,
 } as BlogPost
 });

 const now = new Date().getTime();
 const validPosts = posts.filter(post => {
 const postDate = new Date(post.date).getTime();
 return !isNaN(postDate) && postDate <= now;
 });

 // Safe sort with date validation
 const sorted = validPosts.sort((a, b) => {
 const dateA = new Date(a.date).getTime()
 const dateB = new Date(b.date).getTime()
 return (isNaN(dateB) ? 0 : dateB) - (isNaN(dateA) ? 0 : dateA)
 })

 if (process.env.NODE_ENV === 'production') {
 cachedPosts = sorted
 }

 return sorted
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
 if (process.env.NODE_ENV === 'production' && cachedPostsBySlug[slug]) {
 return cachedPostsBySlug[slug]
 }

 const filePath = path.join(BLOG_DIR, `${slug}.md`)
 if (!fs.existsSync(filePath)) return null

 const fileContent = fs.readFileSync(filePath, 'utf-8')
 const { data, content } = matter(fileContent)

 const processedContent = await unified()
 .use(remarkParse)
 .use(gfm)
 .use(remarkMath)
 .use(remarkRehype, { allowDangerousHtml: true })
 .use(rehypeKatex)
 .use(rehypeStringify, { allowDangerousHtml: true })
 .process(stripBodyMetaLine(content))
 const rawHtml = processedContent.toString()
 const step1 = applySmartLinks(rawHtml)
 const htmlContent = applyPremiumStyles(step1)

 const fields = postFields(data, content)
 const post: BlogPost = {
 slug,
 title: data.title || '',
 description: data.description || data['meta-description'] || '',
 date: data.date || data['article:published_time'] || new Date().toISOString(),
 lastUpdated: data.lastUpdated || data['article:modified_time'] || data.date || data['article:published_time'] || new Date().toISOString(),
 category: fields.category,
 tags: fields.tags,
 keywords: fields.keywords,
 readTime: data.readTime || '5 min read',
 tldr: data.tldr || '',
 author: normalizeAuthor(data.author || data['article:author']),
 image: fields.image,
 imageAlt: data.imageAlt || data.title || '',
 seoTitle: data.seoTitle || '',
 content,
 htmlContent,
 faqs: fields.faqs,
 expertTips: data.expertTips || [],
 steps: data.steps || [],
 type: fields.type,
 }

 if (process.env.NODE_ENV === 'production') {
 cachedPostsBySlug[slug] = post
 }

 return post
}

export function getAllSlugs(): string[] {
 if (!fs.existsSync(BLOG_DIR)) return []
 return fs
 .readdirSync(BLOG_DIR)
 .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
 .map((f) => f.replace(/\.md$/, ''))
}

export function getRelatedPostsForTool(toolTags: string[], toolCategory: string, limit: number = 2): BlogPost[] {
 const allPosts = getAllPosts()
 
 const related = allPosts.map(post => {
 let score = 0
 
 // Check for tag overlap (Highest Priority for Topical Clustering)
 const tagOverlap = post.tags.filter(tag => toolTags.includes(tag)).length
 score += tagOverlap * 10

 // Check for category similarity
 if (post.category.toLowerCase() === toolCategory.toLowerCase()) {
 score += 5
 }

 // Check for keyword overlap in title
 const toolKeywords = toolTags.map(t => t.toLowerCase())
 const titleWords = post.title.toLowerCase().split(' ')
 const keywordOverlap = titleWords.filter(word => toolKeywords.includes(word)).length
 score += keywordOverlap * 2

 return { post, score }
 })
 .filter(item => item.score >= 10) // STRICT REQUIREMENT: Must share at least 1 exact tag
 .sort((a, b) => b.score - a.score)
 .slice(0, limit)
 .map(item => item.post)

 return related
}
