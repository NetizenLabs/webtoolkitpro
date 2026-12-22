import React from 'react'
import { Metadata } from 'next'
import Link from '@/components/ui/NativeLink'
import { GUIDES_DATA } from '@/lib/guides-data'
import { BookOpen, ArrowRight, Shield, Zap, Search, TerminalSquare, LineChart, Key, Braces } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Developer Guides & Technical Topic Hubs | WebToolkit Pro',
  description: 'Comprehensive developer guides covering JSON, JWT, Regex, Technical SEO, and Web Security. Master modern web development with our expert topic hubs.',
  alternates: {
    canonical: 'https://wtkpro.site/guides/',
  }
}

// Map string icons from config to Lucide components
const IconMap: Record<string, React.ElementType> = {
  Key: Key,
  Braces: Braces,
  TerminalSquare: TerminalSquare,
  LineChart: LineChart,
  Shield: Shield
}

export default function GuidesIndexPage() {
  return (
    <div className="guide-prose min-h-screen py-10 px-4 sm:px-6">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="mb-12 pt-6 max-w-[760px]">
          <div className="badge-pill mb-5">
            <BookOpen className="w-3.5 h-3.5 mr-1.5" strokeWidth={1.5} /> Technical Hubs
          </div>
          <h1 className="text-3xl md:text-4xl font-semibold mb-4 tracking-[-0.03em] leading-[1.15]">
            Comprehensive Topic Guides
          </h1>
          <p className="text-[15px] text-muted-foreground max-w-2xl leading-relaxed">
            Master complex web development concepts. Our topic hubs aggregate the best tutorials, tools, and technical deep-dives into structured learning paths.
          </p>
        </div>

        {/* Feature Strip */}
        <div className="hairline-grid grid-cols-1 md:grid-cols-3 mb-14">
          <div className="flex items-center gap-4 p-5">
            <div className="w-10 h-10 rounded-md border border-[var(--border)] flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="font-medium text-[14px]">Curated Paths</h3>
              <p className="text-[13px] text-muted-foreground mt-0.5">Structured learning flows</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-5">
            <div className="w-10 h-10 rounded-md border border-[var(--border)] flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="font-medium text-[14px]">Integrated Tools</h3>
              <p className="text-[13px] text-muted-foreground mt-0.5">Practice with live utilities</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-5">
            <div className="w-10 h-10 rounded-md border border-[var(--border)] flex items-center justify-center shrink-0">
              <Search className="w-5 h-5 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="font-medium text-[14px]">Quick References</h3>
              <p className="text-[13px] text-muted-foreground mt-0.5">Cheat sheets & core concepts</p>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="hairline-grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
          {GUIDES_DATA.map((guide) => {
            const Icon = IconMap[guide.icon] || BookOpen
            return (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}/`}
                className="group flex flex-col p-6 transition-colors"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-md border border-[var(--border)] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-muted-foreground" strokeWidth={1.5} />
                  </div>
                  <div className="badge-pill">
                    {guide.articleSlugs.length} Articles
                  </div>
                </div>

                <h3 className="text-[17px] font-medium tracking-[-0.01em] mb-2">
                  {guide.title}
                </h3>
                
                <p className="text-[13.5px] text-muted-foreground leading-relaxed mb-6 flex-grow">
                  {guide.description}
                </p>

                <div className="mt-auto flex items-center justify-between pt-4 border-t border-[var(--border)]">
                  <span className="text-[13px] font-medium flex items-center gap-1.5">
                    Explore Topic Hub <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>

        {/* SEO Content Block (Resolves Thin Content Penalty) */}
        <section className="mt-16 pt-10 border-t border-[var(--border)] max-w-3xl">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] mb-4">Why We Built These Technical Developer Guides</h2>
          <p className="text-[15px] text-muted-foreground leading-relaxed mb-4">
            In modern web development, it is dangerously easy to rely entirely on abstraction layers. We use libraries to parse JSON, middleware to decode JWTs, and visual generators to construct Regular Expressions. However, when those abstraction layers inevitably break in production, developers who lack foundational knowledge of the underlying protocols are left stranded. Our Technical Topic Hubs were engineered to solve this exact problem.
          </p>
          <p className="text-[15px] text-muted-foreground leading-relaxed mb-4">
            Instead of publishing isolated, fragmented blog posts, we aggregate our most rigorous tutorials into structured curriculums. For instance, our JSON Guide doesn&apos;t just teach you the syntax—it walks you through the performance implications of parsing multi-megabyte payloads in JavaScript versus Go. Our Web Security Hub breaks down the cryptographic math behind bcrypt and Argon2 hashing algorithms so you can architect secure, scalable database architectures.
          </p>
          <p className="text-[15px] text-muted-foreground leading-relaxed">
            Most importantly, every guide is heavily integrated with the WebToolkit Pro utility suite. When you learn about the internal structure of a JSON Web Token, you can immediately jump into our offline JWT Decoder to interactively inspect live tokens without compromising security. We believe that combining deep theoretical engineering concepts with instantaneous, client-side tools is the most efficient way to master modern software architecture.
          </p>
        </section>
      </div>
    </div>
  )
}
