'use client'

import React, { useState } from 'react'
import { Zap, Copy, Check, Trash2, Play } from 'lucide-react'

/** Extract the selectors actually used by the HTML: tags, classes, ids. */
export function usedSelectors(html: string): Set<string> {
  const used = new Set<string>()
  const tagRe = /<([a-zA-Z][a-zA-Z0-9-]*)/g
  let m: RegExpExecArray | null
  while ((m = tagRe.exec(html))) used.add(m[1].toLowerCase())
  const classRe = /class\s*=\s*["']([^"']+)["']/g
  while ((m = classRe.exec(html))) m[1].split(/\s+/).forEach((c) => c && used.add('.' + c))
  const idRe = /id\s*=\s*["']([^"']+)["']/g
  while ((m = idRe.exec(html))) used.add('#' + m[1])
  return used
}

/** Keep only CSS rules whose selector touches a used tag / class / id. */
export function extractCriticalCss(html: string, css: string): { critical: string; kept: number; total: number } {
  const used = usedSelectors(html)
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '')
  const ruleRe = /([^{}]+)\{([^{}]*)\}/g
  let m: RegExpExecArray | null
  const kept: string[] = []
  let total = 0
  while ((m = ruleRe.exec(clean))) {
    total++
    const selectorGroup = m[1].trim()
    const body = m[2].trim()
    if (!selectorGroup || !body) continue
    // @media / @keyframes etc: keep the block if any inner selector matches is
    // too complex to decide — keep at-rules intact so nothing critical is lost.
    if (selectorGroup.startsWith('@')) { kept.push(`${selectorGroup} { ${body} }`); continue }
    const selectors = selectorGroup.split(',').map((s) => s.trim())
    const isUsed = selectors.some((sel) => {
      const base = sel.replace(/::?[a-zA-Z-]+(\([^)]*\))?/g, '').replace(/[>+~]/g, ' ').trim().split(/\s+/).pop() || ''
      if (!base) return true // e.g. body, * — keep, it is global
      if (base === '*') return true
      if (base.startsWith('.')) return used.has(base.split(':')[0])
      if (base.startsWith('#')) return used.has(base.split(':')[0])
      return used.has(base.toLowerCase())
    })
    if (isUsed) kept.push(`${selectorGroup} { ${body} }`)
  }
  return { critical: kept.join('\n'), kept: kept.length, total }
}

const SAMPLE_HTML = `<header class="hero"><h1 class="title">Hello</h1></header>\n<main><p class="lead">Welcome back.</p><button class="cta">Start</button></main>`
const SAMPLE_CSS = `.hero { background: #111; padding: 2rem; }\n.title { font-size: 2rem; }\n.lead { color: #555; }\n.cta { background: teal; color: white; }\n.sidebar { width: 300px; }\n.footer-link { color: blue; }\n.modal { display: none; }`

export default function CriticalCssGen() {
  const [html, setHtml] = useState(SAMPLE_HTML)
  const [css, setCss] = useState(SAMPLE_CSS)
  const [result, setResult] = useState<{ critical: string; kept: number; total: number } | null>(null)
  const [copied, setCopied] = useState(false)

  const run = () => setResult(extractCriticalCss(html, css))
  const copy = async () => {
    if (!result?.critical) return
    try { await navigator.clipboard.writeText(result.critical); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* clipboard unavailable */ }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-[#0D1526] border border-gray-100 dark:border-[#1E2D47] rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-[#00D4B4]"><Zap className="w-5 h-5" /></div>
          <h3 className="text-sm font-black uppercase tracking-widest text-gray-900 dark:text-white">Critical CSS Generator</h3>
        </div>
        <p className="text-sm text-gray-500 dark:text-slate-400 mb-6">Paste your page HTML and your stylesheet. Only the rules your page actually uses are kept — the rest is dead weight that slows down first paint. Everything runs in your browser.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Page HTML</span>
            <textarea value={html} onChange={(e) => setHtml(e.target.value)} rows={8} spellCheck={false} className="mt-2 w-full p-4 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-white/5 rounded-2xl text-xs font-mono outline-none text-gray-900 dark:text-white" />
          </label>
          <label className="block">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Stylesheet (CSS)</span>
            <textarea value={css} onChange={(e) => setCss(e.target.value)} rows={8} spellCheck={false} className="mt-2 w-full p-4 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-white/5 rounded-2xl text-xs font-mono outline-none text-gray-900 dark:text-white" />
          </label>
        </div>
        <div className="flex flex-wrap gap-3 mt-6">
          <button onClick={run} className="px-5 py-3 bg-[#00D4B4] text-[#0B1120] rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2"><Play className="w-4 h-4" /> Extract critical CSS</button>
          <button onClick={() => { setHtml(SAMPLE_HTML); setCss(SAMPLE_CSS); setResult(null) }} className="px-5 py-3 bg-gray-100 dark:bg-[#1E2D47] rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2"><Trash2 className="w-4 h-4" /> Load sample</button>
        </div>
        {result && (
          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <p className="text-sm font-bold text-gray-900 dark:text-white">Kept {result.kept} of {result.total} rules — {result.total ? Math.round((1 - result.kept / result.total) * 100) : 0}% smaller</p>
              <button onClick={copy} className="px-4 py-2 bg-blue-500/10 text-blue-600 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2">{copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {copied ? 'Copied' : 'Copy CSS'}</button>
            </div>
            <pre className="p-4 bg-gray-50 dark:bg-[#0B1120] rounded-2xl text-xs font-mono overflow-auto whitespace-pre-wrap text-gray-900 dark:text-white">{result.critical || 'No rules matched your HTML — check the selectors.'}</pre>
          </div>
        )}
      </div>
    </div>
  )
}
