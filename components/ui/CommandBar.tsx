'use client'

import React, { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Search, X } from 'lucide-react'
import { TOOL_COUNT } from '@/lib/constants'
import { usePersonalization } from '@/hooks/usePersonalization'

interface MinimalTool {
  slug: string
  name: string
  category: string
  icon: string
  description: string
  tags: string[]
}

/** Ctrl/⌘K tool search (v2): multi-term ranked, favorites/recents when empty. */
export default function CommandBar({ tools }: { tools: MinimalTool[] }) {
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()
  const { favorites, recents } = usePersonalization()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setIsOpen((prev) => !prev)
      }
      if (e.key === 'Escape') setIsOpen(false)
    }
    const onOpen = () => setIsOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('wtk:open-search', onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('wtk:open-search', onOpen)
    }
  }, [])

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50)
      setSearch('')
      setActiveIndex(0)
    }
  }, [isOpen])

  const bySlug = new Map(tools.map((t) => [t.slug, t]))
  const emptyList = [...favorites, ...recents.filter((s) => !favorites.includes(s))]
    .map((s) => bySlug.get(s))
    .filter(Boolean)
    .slice(0, 8) as MinimalTool[]

  const terms = search.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const filteredTools =
    terms.length === 0
      ? emptyList
      : tools
          .filter((tool) => {
            const haystack = `${tool.name} ${tool.slug} ${tool.category} ${tool.description} ${tool.tags.join(' ')}`.toLowerCase()
            return terms.every((term) => haystack.includes(term))
          })
          .sort((a, b) => {
            const score = (t: MinimalTool) =>
              terms.reduce(
                (n, term) =>
                  n + (t.name.toLowerCase().startsWith(term) || t.slug.startsWith(term) ? 4 : t.name.toLowerCase().includes(term) ? 3 : 1),
                0
              )
            return score(b) - score(a) || a.name.localeCompare(b.name)
          })
          .slice(0, 8)

  useEffect(() => setActiveIndex(0), [search])

  const openTool = (slug: string) => {
    setIsOpen(false)
    router.push(`/tools/${slug}/`)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((prev) => Math.min(prev + 1, filteredTools.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((prev) => Math.max(prev - 1, 0))
    } else if (e.key === 'Enter' && filteredTools[activeIndex]) {
      e.preventDefault()
      openTool(filteredTools[activeIndex].slug)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center pt-[12vh] px-4" role="dialog" aria-modal="true" aria-label="Search tools">
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.5)' }} onClick={() => setIsOpen(false)} />
      <div
        className="relative w-full max-w-2xl rounded-[10px] overflow-hidden flex flex-col"
        style={{ background: 'var(--panel)', border: '1px solid var(--border-strong)' }}
      >
        <div className="flex items-center gap-3 px-4 h-14" style={{ borderBottom: '1px solid var(--border)' }}>
          <Search className="w-5 h-5 shrink-0" strokeWidth={1.5} style={{ color: 'var(--muted-foreground)' }} />
          <input
            ref={inputRef}
            type="text"
            className="flex-1 min-w-0 bg-transparent outline-none text-base"
            placeholder={`Search ${TOOL_COUNT} tools — try “json format”`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Search tools"
          />
          <button type="button" onClick={() => setIsOpen(false)} className="btn min-h-9 px-2.5" aria-label="Close search">
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {terms.length === 0 && filteredTools.length > 0 && (
            <p className="px-3 pt-2 pb-1 text-[11px] uppercase tracking-[0.07em] m-0" style={{ color: 'var(--muted-foreground)' }}>
              Favorites &amp; recent
            </p>
          )}
          {filteredTools.length > 0 ? (
            filteredTools.map((tool, index) => (
              <button
                key={tool.slug}
                type="button"
                onClick={() => openTool(tool.slug)}
                onMouseEnter={() => setActiveIndex(index)}
                className="w-full flex items-center gap-4 px-3 py-3 rounded-lg text-left"
                style={index === activeIndex ? { background: 'var(--accent)' } : undefined}
              >
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-medium truncate">{tool.name}</span>
                  <span className="block text-[13px] truncate" style={{ color: 'var(--muted-foreground)' }}>
                    {tool.description}
                  </span>
                </span>
                <span className="shrink-0 text-[11px] font-mono" style={{ color: 'var(--muted-foreground)' }}>
                  {tool.category}
                </span>
              </button>
            ))
          ) : (
            <p className="p-8 text-center text-sm m-0" style={{ color: 'var(--muted-foreground)' }}>
              {terms.length === 0 ? `Search across ${TOOL_COUNT} developer tools.` : `No tools match “${search}”.`}
            </p>
          )}
        </div>

        <div
          className="px-4 py-2.5 flex items-center gap-4 text-[12px]"
          style={{ borderTop: '1px solid var(--border)', color: 'var(--muted-foreground)' }}
        >
          <span><span className="kbd">↑↓</span> navigate</span>
          <span><span className="kbd">Enter</span> open</span>
          <span><span className="kbd">Esc</span> close</span>
          <span className="ml-auto"><span className="kbd">?</span> shortcuts</span>
        </div>
      </div>
    </div>
  )
}
