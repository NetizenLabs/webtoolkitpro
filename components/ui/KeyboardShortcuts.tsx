'use client'

import React, { useEffect, useState } from 'react'

const SHORTCUTS: [string, string][] = [
  ['Ctrl/⌘ K', 'Search tools'],
  ['/', 'Search tools'],
  ['?', 'This shortcuts help'],
  ['Esc', 'Close dialog'],
  ['↑ ↓', 'Move in search results'],
  ['Enter', 'Open selected tool'],
]

function isTyping(target: EventTarget | null) {
  const el = target as HTMLElement | null
  return !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable)
}

/** Global shortcuts: ? help dialog, / opens tool search. Ctrl/⌘K lives in CommandBar. */
export default function KeyboardShortcuts() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.metaKey || e.ctrlKey || e.altKey || isTyping(e.target)) return
      if (e.key === '?') {
        e.preventDefault()
        setOpen((v) => !v)
      } else if (e.key === '/') {
        e.preventDefault()
        window.dispatchEvent(new Event('wtk:open-search'))
      }
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('wtk:open-shortcuts', onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('wtk:open-shortcuts', onOpen)
    }
  }, [])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[210] flex items-start justify-center pt-[15vh] px-4" role="dialog" aria-modal="true" aria-label="Keyboard shortcuts">
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.5)' }} onClick={() => setOpen(false)} />
      <div
        className="relative w-full max-w-md rounded-[10px] p-6"
        style={{ background: 'var(--panel)', border: '1px solid var(--border-strong)' }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold m-0">Keyboard shortcuts</h2>
          <button type="button" className="btn min-h-9 px-3" onClick={() => setOpen(false)} aria-label="Close shortcuts help">
            Esc
          </button>
        </div>
        <dl className="m-0 space-y-2.5">
          {SHORTCUTS.map(([keys, label]) => (
            <div key={keys} className="flex items-center justify-between gap-4">
              <dt><span className="kbd">{keys}</span></dt>
              <dd className="m-0 text-[13px]" style={{ color: 'var(--muted-foreground)' }}>{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
