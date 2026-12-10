'use client'

import React, { useState } from 'react'
import { FileCode, Copy, Check, Trash2 } from 'lucide-react'

// Small, dependency-free YAML subset parser: maps, lists, scalars, comments.
// It is intentionally strict about indentation so bad YAML fails loudly.
export function parseYaml(input: string): unknown {
  const lines = input.split('\n').map((raw) => {
    const stripped = raw.replace(/#(?![^\"]*\"[^\"]*$).*$/, '').replace(/\s+$/, '')
    const indent = stripped.length - stripped.trimStart().length
    return { indent, text: stripped.trim(), raw }
  }).filter((l) => l.text !== '' && !l.text.startsWith('#'))
  if (lines.length === 0) throw new Error('Empty input.')
  let i = 0
  const parseBlock = (minIndent: number): unknown => {
    if (i >= lines.length) return null
    const first = lines[i]
    if (first.indent < minIndent) return null
    // Nested blocks may be indented by 2 or 4 spaces — take the actual
    // indentation of the first line as this block's indent.
    const indent = first.indent
    if (first.text.startsWith('- ')) {
      const arr: unknown[] = []
      while (i < lines.length && lines[i].indent === indent && lines[i].text.startsWith('- ')) {
        const itemText = lines[i].text.slice(2).trim()
        if (itemText.includes(': ') || itemText.endsWith(':')) {
          lines[i] = { ...lines[i], text: itemText, indent: indent + 2 }
          arr.push(parseBlock(indent + 2))
        } else { arr.push(parseScalar(itemText)); i++ }
      }
      return arr
    }
    const obj: Record<string, unknown> = {}
    while (i < lines.length && lines[i].indent === indent && !lines[i].text.startsWith('- ')) {
      const m = lines[i].text.match(/^([^:\s][^:]*):\s*(.*)$/)
      if (!m) throw new Error(`Line ${i + 1}: expected "key: value" — got "${lines[i].text}"`)
      const key = m[1].trim()
      const val = m[2].trim()
      i++
      if (val === '' || val === '|' || val === '>') {
        obj[key] = parseBlock(indent + 2)
      } else if (val.startsWith('[') && val.endsWith(']')) {
        obj[key] = val.slice(1, -1).split(',').map((x) => parseScalar(x.trim()))
      } else obj[key] = parseScalar(val)
    }
    return obj
  }
  const out = parseBlock(lines[0].indent)
  if (i < lines.length) throw new Error(`Line ${i + 1}: unexpected indentation — check your spaces (use 2 spaces per level).`)
  return out
}

export function parseScalar(s: string): unknown {
  if (s === 'true') return true
  if (s === 'false') return false
  if (s === 'null' || s === '~') return null
  if (/^-?\d+$/.test(s)) return parseInt(s, 10)
  if (/^-?\d+\.\d+$/.test(s)) return parseFloat(s)
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) return s.slice(1, -1)
  return s
}

export function formatYamlValue(v: unknown, indent = 0): string {
  const pad = '  '.repeat(indent)
  if (v === null) return 'null'
  if (typeof v === 'string') return /[:#\n]/.test(v) || v === '' ? JSON.stringify(v) : v
  if (typeof v === 'number' || typeof v === 'boolean') return String(v)
  if (Array.isArray(v)) {
    if (v.length === 0) return '[]'
    return v.map((x) => `${pad}- ${typeof x === 'object' && x !== null ? '\n' + formatYamlValue(x, indent + 1) : formatYamlValue(x, indent)}`).join('\n')
  }
  const entries = Object.entries(v as Record<string, unknown>)
  if (entries.length === 0) return '{}'
  return entries.map(([k, val]) => {
    if (typeof val === 'object' && val !== null && Object.keys(val).length > 0) return `${pad}${k}:\n${formatYamlValue(val, indent + 1)}`
    return `${pad}${k}: ${formatYamlValue(val, indent)}`
  }).join('\n')
}

const SAMPLE = 'server:\n    host: localhost\n    port: 8080\n    tags: [web, api]\ndebug: true'

export default function YamlFormatter() {
  const [input, setInput] = useState(SAMPLE)
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const run = () => {
    try { setError(''); setOutput(formatYamlValue(parseYaml(input))) }
    catch (e) { setError(e instanceof Error ? e.message : 'Parse error'); setOutput('') }
  }
  const copy = async () => {
    if (!output) return
    try { await navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* clipboard unavailable */ }
  }
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-[#0D1526] border border-gray-100 dark:border-[#1E2D47] rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-[#00D4B4]"><FileCode className="w-5 h-5" /></div>
          <h3 className="text-sm font-black uppercase tracking-widest text-gray-900 dark:text-white">YAML Formatter &amp; Validator</h3>
        </div>
        <p className="text-sm text-gray-500 dark:text-slate-400 mb-6">Paste messy YAML and get clean, consistently indented YAML back — or a clear error telling you which line is wrong. Use 2 spaces per level. Runs entirely in your browser.</p>
        <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={8} spellCheck={false} className="w-full p-4 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-white/5 rounded-2xl text-xs font-mono outline-none text-gray-900 dark:text-white" />
        <div className="flex flex-wrap gap-3 mt-4">
          <button onClick={run} className="px-5 py-3 bg-[#00D4B4] text-[#0B1120] rounded-xl text-xs font-black uppercase tracking-widest">Format &amp; validate</button>
          <button onClick={() => { setInput(SAMPLE); setOutput(''); setError('') }} className="px-5 py-3 bg-gray-100 dark:bg-[#1E2D47] rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2"><Trash2 className="w-4 h-4" /> Load sample</button>
        </div>
        {error && <p className="text-sm text-red-600 mt-4">{error}</p>}
        {output && (
          <div className="mt-6">
            <div className="flex justify-end mb-3"><button onClick={copy} className="px-4 py-2 bg-blue-500/10 text-blue-600 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2">{copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {copied ? 'Copied' : 'Copy YAML'}</button></div>
            <pre className="p-4 bg-gray-50 dark:bg-[#0B1120] rounded-2xl text-xs font-mono overflow-auto whitespace-pre-wrap text-gray-900 dark:text-white">{output}</pre>
          </div>
        )}
      </div>
    </div>
  )
}
