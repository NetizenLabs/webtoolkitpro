'use client'

import React, { useState } from 'react'
import { ArrowRightLeft, Copy, Check, Trash2 } from 'lucide-react'

export type TomlValue = string | number | boolean | TomlValue[] | { [k: string]: TomlValue }

function parseTomlScalar(raw: string): TomlValue {
  const s = raw.trim()
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) return s.slice(1, -1)
  if (s === 'true') return true
  if (s === 'false') return false
  if (/^-?\d+$/.test(s)) return parseInt(s, 10)
  if (/^-?\d+\.\d+$/.test(s)) return parseFloat(s)
  if (s.startsWith('[') && s.endsWith(']')) {
    const inner = s.slice(1, -1).trim()
    if (!inner) return []
    return splitTopLevel(inner).map(parseTomlScalar)
  }
  throw new Error(`Cannot parse TOML value: ${s}`)
}

function splitTopLevel(s: string): string[] {
  const out: string[] = []
  let depth = 0, inStr: string | null = null, cur = ''
  for (const ch of s) {
    if (inStr) { cur += ch; if (ch === inStr) inStr = null; continue }
    if (ch === '"' || ch === "'") { inStr = ch; cur += ch; continue }
    if (ch === '[') depth++
    if (ch === ']') depth--
    if (ch === ',' && depth === 0) { out.push(cur); cur = ''; continue }
    cur += ch
  }
  if (cur.trim()) out.push(cur)
  return out
}

export function parseToml(input: string): { [k: string]: TomlValue } {
  const root: { [k: string]: TomlValue } = {}
  let current: { [k: string]: TomlValue } = root
  for (const rawLine of input.split('\n')) {
    const line = rawLine.split(/(?<!\\)#/)[0].trim()
    if (!line) continue
    const section = line.match(/^\[([A-Za-z0-9_.-]+)\]$/)
    if (section) {
      current = root
      for (const part of section[1].split('.')) {
        if (!current[part] || typeof current[part] !== 'object' || Array.isArray(current[part])) current[part] = {}
        current = current[part] as { [k: string]: TomlValue }
      }
      continue
    }
    const kv = line.match(/^([A-Za-z0-9_-]+)\s*=\s*(.+)$/)
    if (!kv) throw new Error(`Cannot parse line: ${line}`)
    current[kv[1]] = parseTomlScalar(kv[2])
  }
  return root
}

export function toYaml(obj: unknown, indent = 0): string {
  const pad = '  '.repeat(indent)
  if (obj === null || obj === undefined) return 'null'
  if (typeof obj === 'string') return /[:#\n]/.test(obj) || obj === '' ? JSON.stringify(obj) : obj
  if (typeof obj === 'number' || typeof obj === 'boolean') return String(obj)
  if (Array.isArray(obj)) {
    if (obj.length === 0) return '[]'
    return obj.map((v) => `${pad}- ${typeof v === 'object' && v !== null ? '\n' + toYaml(v, indent + 1) : toYaml(v, indent)}`).join('\n')
  }
  const entries = Object.entries(obj as Record<string, unknown>)
  if (entries.length === 0) return '{}'
  return entries.map(([k, v]) => {
    if (typeof v === 'object' && v !== null && !Array.isArray(v) && Object.keys(v).length > 0) return `${pad}${k}:\n${toYaml(v, indent + 1)}`
    if (Array.isArray(v) && v.length > 0 && typeof v[0] === 'object') return `${pad}${k}:\n${toYaml(v, indent + 1)}`
    return `${pad}${k}: ${toYaml(v, indent)}`
  }).join('\n')
}

export function toToml(obj: Record<string, unknown>, prefix = ''): string {
  const lines: string[] = []
  const tables: [string, Record<string, unknown>][] = []
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k
    if (typeof v === 'object' && v !== null && !Array.isArray(v)) tables.push([key, v as Record<string, unknown>])
    else if (Array.isArray(v)) lines.push(`${k} = [${v.map((x) => typeof x === 'string' ? JSON.stringify(x) : String(x)).join(', ')}]`)
    else if (typeof v === 'string') lines.push(`${k} = ${JSON.stringify(v)}`)
    else lines.push(`${k} = ${String(v)}`)
  }
  for (const [key, table] of tables) {
    lines.push('', `[${key}]`)
    lines.push(toToml(table, key))
  }
  return lines.join('\n').trim()
}

const SAMPLE = '[server]\nhost = "localhost"\nport = 8080\ndebug = true\n\n[database]\nurl = "postgres://localhost/app"\npool = 10'

export default function TomlYamlConverter() {
  const [input, setInput] = useState(SAMPLE)
  const [direction, setDirection] = useState<'toml-yaml' | 'json-toml'>('toml-yaml')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const run = () => {
    try {
      setError('')
      if (direction === 'toml-yaml') setOutput(toYaml(parseToml(input)))
      else setOutput(toToml(JSON.parse(input) as Record<string, unknown>))
    } catch (e) { setError(e instanceof Error ? e.message : 'Parse error'); setOutput('') }
  }
  const copy = async () => {
    if (!output) return
    try { await navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* clipboard unavailable */ }
  }
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-[#0D1526] border border-gray-100 dark:border-[#1E2D47] rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-[#00D4B4]"><ArrowRightLeft className="w-5 h-5" /></div>
          <h3 className="text-sm font-black uppercase tracking-widest text-gray-900 dark:text-white">TOML ↔ YAML Converter</h3>
        </div>
        <p className="text-sm text-gray-500 dark:text-slate-400 mb-6">Convert TOML config files to YAML, or JSON to TOML. Sections, strings, numbers, booleans and arrays are supported. Runs entirely in your browser.</p>
        <div className="flex flex-wrap gap-3 mb-4">
          <button onClick={() => setDirection('toml-yaml')} className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest ${direction === 'toml-yaml' ? 'bg-[#00D4B4] text-[#0B1120]' : 'bg-gray-100 dark:bg-[#1E2D47]'}`}>TOML → YAML</button>
          <button onClick={() => setDirection('json-toml')} className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest ${direction === 'json-toml' ? 'bg-[#00D4B4] text-[#0B1120]' : 'bg-gray-100 dark:bg-[#1E2D47]'}`}>JSON → TOML</button>
        </div>
        <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={9} spellCheck={false} className="w-full p-4 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-white/5 rounded-2xl text-xs font-mono outline-none text-gray-900 dark:text-white" />
        <div className="flex flex-wrap gap-3 mt-4">
          <button onClick={run} className="px-5 py-3 bg-[#00D4B4] text-[#0B1120] rounded-xl text-xs font-black uppercase tracking-widest">Convert</button>
          <button onClick={() => { setInput(SAMPLE); setOutput(''); setError('') }} className="px-5 py-3 bg-gray-100 dark:bg-[#1E2D47] rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2"><Trash2 className="w-4 h-4" /> Load sample</button>
        </div>
        {error && <p className="text-sm text-red-600 mt-4">{error}</p>}
        {output && (
          <div className="mt-6">
            <div className="flex justify-end mb-3"><button onClick={copy} className="px-4 py-2 bg-blue-500/10 text-blue-600 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2">{copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {copied ? 'Copied' : 'Copy output'}</button></div>
            <pre className="p-4 bg-gray-50 dark:bg-[#0B1120] rounded-2xl text-xs font-mono overflow-auto whitespace-pre-wrap text-gray-900 dark:text-white">{output}</pre>
          </div>
        )}
      </div>
    </div>
  )
}
