'use client'

import React, { useMemo, useState } from 'react'
import Link from '@/components/ui/NativeLink'
import { useSearchParams } from 'next/navigation'
import { CATEGORY_MAP } from '@/lib/categories'
import { usePersonalization } from '@/hooks/usePersonalization'

/**
 * Minimal tool shape for the index. The server passes only these fields
 * (see app/tools/page.tsx) so the /tools/ HTML stays within budget —
 * previously the full ToolConfig for 160 tools was inlined (~1.47MB).
 * Full ToolConfig objects from category pages remain assignable.
 */
export interface ToolListItem {
  slug: string
  name: string
  category: string
  description?: string
  priority?: number
  tags?: string[]
  content?: { description?: string }
  function?: { primary?: string }
}

interface ToolsClientProps {
  initialTools: ToolListItem[]
  title?: string
  isSubPage?: boolean
}

const PAGE_SIZE = 60

export default function ToolsClient({ initialTools, title, isSubPage }: ToolsClientProps) {
  const params = useSearchParams()
  const [search, setSearch] = useState(params?.get('q') || '')
  const [activeCategory, setActiveCategory] = useState('All')
  const [shown, setShown] = useState(PAGE_SIZE)
  const { favorites } = usePersonalization()

  const categories = useMemo(() => {
    const counts = new Map<string, number>()
    for (const t of initialTools) counts.set(t.category, (counts.get(t.category) || 0) + 1)
    const known = Object.values(CATEGORY_MAP).filter((c) => counts.has(c))
    const rest = [...counts.keys()].filter((c) => !known.includes(c)).sort()
    return [...known, ...rest].map((name) => ({ name, count: counts.get(name) || 0 }))
  }, [initialTools])

  const filtered = useMemo(() => {
    const terms = search.trim().toLowerCase().split(/\s+/).filter(Boolean)
    const score = (t: ToolListItem) => {
      if (terms.length === 0) return 0
      const name = t.name.toLowerCase()
      const slug = t.slug.toLowerCase()
      let n = 0
      for (const term of terms) {
        if (name.startsWith(term) || slug.startsWith(term)) n += 4
        else if (name.includes(term) || slug.includes(term)) n += 3
        else if ((t.tags || []).some((tag) => tag.toLowerCase().includes(term))) n += 2
        else n += 1
      }
      return n
    }
    return [...initialTools]
      .filter((t) => {
        if (activeCategory === 'Favorites') {
          if (!favorites.includes(t.slug)) return false
        } else if (activeCategory !== 'All' && t.category !== activeCategory) return false
        if (terms.length === 0) return true
        const desc = t.description || t.content?.description || t.function?.primary || ''
        const haystack = `${t.name} ${t.slug} ${t.category} ${desc} ${(t.tags || []).join(' ')}`.toLowerCase()
        return terms.every((term) => haystack.includes(term))
      })
      .sort((a, b) => score(b) - score(a) || (a.priority || 10) - (b.priority || 10) || a.name.localeCompare(b.name))
  }, [initialTools, search, activeCategory, favorites])

  const visible = filtered.slice(0, shown)

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-10">
      {!isSubPage && (
        <div className="max-w-[760px] mb-8">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] mb-3">
            {title || 'Developer tools'}
          </h1>
          <p className="text-[15px] text-muted-foreground leading-relaxed">
            {initialTools.length} free tools that run in your browser. Search, or
            filter by category. Most tools never upload what you paste.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-10 items-start">
        {/* Category sidebar (chips on mobile) */}
        <aside className="lg:sticky lg:top-20">
          <h2 className="text-[12px] uppercase tracking-[0.07em] text-muted-foreground font-medium mb-2.5">
            Categories
          </h2>
          <div className="flex lg:flex-col gap-1.5 overflow-x-auto no-scrollbar pb-1 lg:pb-0" role="list">
            {[{ name: 'All', count: initialTools.length }, ...(favorites.length > 0 ? [{ name: 'Favorites', count: favorites.length }] : []), ...categories].map((c) => {
              const on = activeCategory === c.name
              return (
                <button
                  key={c.name}
                  onClick={() => { setActiveCategory(c.name); setShown(PAGE_SIZE) }}
                  aria-pressed={on}
                  className={`flex items-center justify-between gap-3 whitespace-nowrap min-h-11 lg:min-h-9 px-3 lg:px-2.5 py-1.5 rounded-md text-[13.5px] text-left transition-colors ${
                    on
                      ? 'bg-[var(--accent)] text-foreground font-medium'
                      : 'text-muted-foreground hover:bg-[var(--accent)] hover:text-foreground'
                  }`}
                >
                  <span>{c.name}</span>
                  <span className="text-[12px] text-muted-foreground font-mono">{c.count}</span>
                </button>
              )
            })}
          </div>
        </aside>

        <div>
          <div className="mb-4">
            <label htmlFor="tools-search" className="sr-only">Search tools</label>
            <div className="flex items-center gap-2.5 h-11 px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--panel)] focus-within:border-[var(--focus)]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground shrink-0" aria-hidden="true">
                <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" />
              </svg>
              <input
                id="tools-search"
                type="search"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setShown(PAGE_SIZE) }}
                placeholder="Search tools — try “json format”, “jwt decode”, “robots”"
                className="flex-1 min-w-0 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
              />
              <span className="text-[12px] text-muted-foreground font-mono" aria-live="polite">
                {filtered.length}
              </span>
            </div>
          </div>

          {visible.length === 0 ? (
            <p className="text-muted-foreground py-10">No tools match that search.</p>
          ) : (
            <div className="hairline-grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((tool) => (
                <Link key={tool.slug} href={`/tools/${tool.slug}/`} className="block p-[18px] min-h-[104px]">
                  <div className="text-[11px] uppercase tracking-[0.07em] text-muted-foreground mb-2.5">
                    {tool.category}{favorites.includes(tool.slug) ? ' · Favorite' : ''}
                  </div>
                  <h3 className="text-sm font-medium tracking-[-0.01em] mb-1.5">{tool.name}</h3>
                  <p className="text-[13px] leading-normal text-muted-foreground line-clamp-2">
                    {tool.description || tool.content?.description || tool.function?.primary}
                  </p>
                </Link>
              ))}
            </div>
          )}

          {filtered.length > shown && (
            <div className="mt-6 text-center">
              <button className="btn min-h-11 px-5" onClick={() => setShown((s) => s + PAGE_SIZE)}>
                Show more tools ({filtered.length - shown} remaining)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
