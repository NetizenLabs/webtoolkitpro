import React from 'react'
import Link from '@/components/ui/NativeLink'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import type { ToolCTA } from '@/lib/blog-tool-cta-map'

interface BlogToolCTAProps {
 cta: ToolCTA
}

/**
 * BlogToolCTA — the primary conversion bridge between a blog article and its
 * most relevant WTKPro tool. Placed right after the article body, before tags.
 *
 * Design rationale (Emil Kowalski principles):
 * - Single focused action — no choice paralysis
 * - Quiet hairline panel matching article typography
 * - Arrow animates on hover (translate + opacity) for affordance
 */
export default function BlogToolCTA({ cta }: BlogToolCTAProps) {
 const href = cta.slug ? `/tools/${cta.slug}/` : '/tools/'

 return (
 <div className="my-14 rounded-[10px] border border-[var(--border)] bg-[var(--panel)] p-6 max-w-[760px]">

 <div className="flex flex-col md:flex-row items-start md:items-center gap-8">

 {/* Left: icon + text */}
 <div className="flex items-start gap-5 flex-grow min-w-0">
 {/* Tool mark */}
 <div className="shrink-0 w-10 h-10 rounded-md border border-[var(--border)] bg-[var(--background)] flex items-center justify-center text-[15px] font-medium select-none">
 W
 </div>

 <div className="min-w-0">
 {/* "Try the tool" label */}
 <div className="flex items-center gap-2 mb-2">
 <span className="badge-pill">Try the tool</span>
 {cta.badge && (
 <span className="article-chip">
 {cta.badge}
 </span>
 )}
 </div>

 {/* Tool name */}
 <h3 className="text-[17px] font-semibold text-foreground tracking-[-0.01em] mb-2 leading-snug">
 {cta.name}
 </h3>

 {/* Description */}
 <p className="text-sm text-muted-foreground leading-relaxed max-w-lg">
 {cta.description}
 </p>

 {/* Trust signals */}
 <div className="article-meta flex flex-wrap items-center gap-x-3 gap-y-1 mt-4">
 <span className="flex items-center gap-1.5">
 <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.5} />
 Runs in your browser
 </span>
 <span>·</span>
 <span>No sign-up</span>
 <span>·</span>
 <span>No data sent</span>
 </div>
 </div>
 </div>

 {/* Right: CTA button */}
 <div className="shrink-0 w-full md:w-auto">
 <Link
 href={href}
 className="btn-primary group gap-2 w-full md:w-auto px-5"
 >
 Open tool
 <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
 </Link>

 
 </div>
 </div>
 </div>
 )
}
