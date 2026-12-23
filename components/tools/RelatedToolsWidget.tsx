'use client'

import React from 'react'
import Link from '@/components/ui/NativeLink';
import { ArrowRight, Sparkles, Zap } from 'lucide-react'
import DynamicIcon, { ICON_MAP } from '@/components/ui/DynamicIcon'

interface ToolCard {
 href: string
 name: string
 desc: string
 icon: string
 badge?: string
}

interface RelatedToolsWidgetProps {
 featured: ToolCard
 cards: ToolCard[]
 pills: { name: string; href: string }[]
}

export default function RelatedToolsWidget({ featured, cards, pills }: RelatedToolsWidgetProps) {
 // Function to render icon dynamically if it's a lucide icon name, else return as is (emoji)
 const renderIcon = (iconName: string) => {
 if (ICON_MAP[iconName]) {
 return <DynamicIcon name={iconName} className="w-6 h-6" strokeWidth={1.5} />
 }
 return <span className="text-xl">{iconName}</span>
 }

 return (
 <section className="mt-20 mb-12" aria-label="Related tools">
 <div className="flex items-center justify-between mb-8">
 <div className="flex items-center gap-3">
 <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
 <Sparkles className="w-4 h-4 text-foreground" />
 </div>
 <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-[var(--muted-foreground)]">
 You might also need
 </h2>
 </div>
 <Link 
 className="text-xs font-bold text-foreground dark:text-[var(--foreground)] flex items-center gap-1.5 hover:gap-2 transition-all group" 
 href="/tools/"
 >
 Explore Registry <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
 </Link>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
 {/* Featured Card */}
 <Link 
 href={featured.href}
 className="group relative flex flex-col p-6 from-white dark:from-[var(--panel)] dark:to-[var(--background)] border-2 border-border dark:border-[var(--foreground)]/20 rounded-[10px] transition-all hover:scale-[1.02] hover: overflow-hidden"
 >
 <div className="absolute top-0 right-0 p-3">
 <div className="bg-accent dark:bg-[var(--foreground)] text-[10px] font-semibold text-white dark:text-[var(--background)] px-2 py-1 rounded-full uppercase tracking-tighter">
 {featured.badge || 'PRO'}
 </div>
 </div>
 
 <div className="w-12 h-12 rounded-[10px] bg-accent dark:bg-[var(--foreground)]/10 flex items-center justify-center mb-4 text-foreground dark:text-[var(--foreground)] group-hover:scale-110 transition-transform">
 {renderIcon(featured.icon)}
 </div>
 
 <h3 className="font-bold text-gray-900 dark:text-white mb-1 group-hover:text-foreground dark:group-hover:text-[var(--foreground)] transition-colors">
 {featured.name}
 </h3>
 <p className="text-xs text-gray-500 dark:text-[var(--muted-foreground)] leading-relaxed line-clamp-2 font-medium">
 {featured.desc}
 </p>
 
 <div className="mt-4 flex items-center text-[10px] font-bold text-foreground dark:text-[var(--foreground)] opacity-0 group-hover:opacity-100 transition-opacity">
 OPEN TOOL <ArrowRight className="ml-1 w-3 h-3" />
 </div>
 </Link>

 {/* Other Cards */}
 {cards.map((card, idx) => (
 <Link 
 key={idx} 
 href={card.href}
 className="group flex flex-col p-6 bg-white dark:bg-[var(--panel)] border border-gray-100 dark:border-[var(--border)] rounded-[10px] transition-all hover:border-border dark:hover:border-[var(--foreground)]/30 hover:"
 >
 <div className="w-12 h-12 rounded-[10px] bg-gray-50 dark:bg-[var(--background)] border border-gray-100 dark:border-[var(--border)] flex items-center justify-center mb-4 text-gray-600 dark:text-[var(--foreground)] group-hover:bg-accent dark:group-hover:bg-[var(--foreground)]/5 group-hover:text-foreground dark:group-hover:text-[var(--foreground)] transition-all">
 {renderIcon(card.icon)}
 </div>
 
 <h3 className="font-bold text-gray-900 dark:text-white mb-1 transition-colors">
 {card.name}
 </h3>
 <p className="text-xs text-gray-500 dark:text-[var(--muted-foreground)] leading-relaxed line-clamp-2 font-medium">
 {card.desc}
 </p>
 </Link>
 ))}
 </div>

 <div className="mt-12 pt-8 border-t border-gray-100 dark:border-[var(--border)]">
 <h4 className="text-[11px] font-bold text-gray-400 dark:text-[#4A6080] uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
 <Zap className="w-3 h-3" /> More tools in this category
 </h4>
 <div className="flex flex-wrap gap-2">
 {pills.map((pill, idx) => (
 <Link 
 key={idx} 
 href={pill.href}
 className="px-4 py-2 text-xs font-bold text-gray-600 dark:text-[var(--muted-foreground)] bg-gray-50 dark:bg-[var(--panel)] border border-gray-100 dark:border-[var(--border)] rounded-xl hover:bg-white dark:hover:bg-[var(--background)] hover:text-foreground dark:hover:text-[var(--foreground)] hover:border-border dark:hover:border-[var(--foreground)]/30 transition-all "
 >
 {pill.name}
 </Link>
 ))}
 </div>
 </div>
 </section>
 )
}
