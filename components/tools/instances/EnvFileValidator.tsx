'use client'

import React, { useState } from 'react'
import { ShieldCheck, Copy, Check, Trash2 } from 'lucide-react'

export interface EnvFinding { line: number; level: 'error' | 'warning'; message: string }

export function validateEnvFile(input: string): { findings: EnvFinding[]; fixed: string; keys: number } {
  const findings: EnvFinding[] = []
  const seen = new Map<string, number>()
  const fixedLines: string[] = []
  const lines = input.split('\n')
  lines.forEach((raw, idx) => {
    const lineNo = idx + 1
    const line = raw.trim()
    if (!line || line.startsWith('#')) { fixedLines.push(raw); return }
    if (!line.startsWith('export ' ) && !/^[A-Za-z_]/.test(line)) {
      findings.push({ line: lineNo, level: 'error', message: 'Line does not start with a valid key — keys must start with a letter or underscore.' })
      fixedLines.push(raw); return
    }
    const body = line.startsWith('export ') ? line.slice(7) : line
    const eq = body.indexOf('=')
    if (eq === -1) {
      findings.push({ line: lineNo, level: 'error', message: 'Missing "=" — every line needs KEY=value.' })
      fixedLines.push(raw); return
    }
    const key = body.slice(0, eq).trim()
    let value = body.slice(eq + 1).trim()
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) {
      findings.push({ line: lineNo, level: 'error', message: `Bad key "${key}" — use only letters, numbers and underscores, no spaces or dashes.` })
    }
    if (seen.has(key)) findings.push({ line: lineNo, level: 'error', message: `Duplicate key "${key}" — first defined on line ${seen.get(key)}.` })
    else seen.set(key, lineNo)
    if (value === '') findings.push({ line: lineNo, level: 'warning', message: `Empty value for "${key}".` })
    if (/\s/.test(value) && !/^["'].*["']$/.test(value)) {
      findings.push({ line: lineNo, level: 'warning', message: `Value for "${key}" has spaces but no quotes — wrap it in quotes.` })
      value = `"${value}"`
    }
    if (/^(sk-|ghp_|AKIA|-----BEGIN)/.test(value.replace(/["']/g, ''))) {
      findings.push({ line: lineNo, level: 'warning', message: `"${key}" looks like a real secret — make sure this file is in .gitignore and never committed.` })
    }
    fixedLines.push(`${key}=${value}`)
  })
  return { findings, fixed: fixedLines.join('\n'), keys: seen.size }
}

const SAMPLE = 'PORT=3000\nDATABASE_URL=postgres://localhost/app\nAPI_KEY=sk-test-123\nPORT=8080\nBAD KEY=oops\nEMPTY_VALUE=\nGREETING=hello world'

export default function EnvFileValidator() {
  const [input, setInput] = useState(SAMPLE)
  const [out, setOut] = useState<{ findings: EnvFinding[]; fixed: string; keys: number } | null>(null)
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    if (!out) return
    try { await navigator.clipboard.writeText(out.fixed); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* clipboard unavailable */ }
  }
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-[#0D1526] border border-gray-100 dark:border-[#1E2D47] rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-[#00D4B4]"><ShieldCheck className="w-5 h-5" /></div>
          <h3 className="text-sm font-black uppercase tracking-widest text-gray-900 dark:text-white">.env File Validator</h3>
        </div>
        <p className="text-sm text-gray-500 dark:text-slate-400 mb-6">Paste a .env file and find the mistakes before they break your app: duplicate keys, bad key names, missing values, unquoted spaces — and a warning if a real secret is sitting in it. Runs entirely in your browser.</p>
        <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={9} spellCheck={false} className="w-full p-4 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-white/5 rounded-2xl text-xs font-mono outline-none text-gray-900 dark:text-white" />
        <div className="flex flex-wrap gap-3 mt-4">
          <button onClick={() => setOut(validateEnvFile(input))} className="px-5 py-3 bg-[#00D4B4] text-[#0B1120] rounded-xl text-xs font-black uppercase tracking-widest">Validate .env</button>
          <button onClick={() => { setInput(SAMPLE); setOut(null) }} className="px-5 py-3 bg-gray-100 dark:bg-[#1E2D47] rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2"><Trash2 className="w-4 h-4" /> Load sample</button>
        </div>
        {out && (
          <div className="mt-6">
            <p className="text-sm font-bold text-gray-900 dark:text-white mb-3">{out.keys} keys · {out.findings.filter((f) => f.level === 'error').length} errors · {out.findings.filter((f) => f.level === 'warning').length} warnings</p>
            {out.findings.length === 0
              ? <p className="p-4 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 rounded-2xl text-sm font-bold">✓ Valid — no problems found.</p>
              : <ul className="space-y-2 mb-6">{out.findings.map((f, i) => <li key={i} className={`p-4 rounded-2xl text-sm border ${f.level === 'error' ? 'bg-red-500/5 border-red-500/10 text-red-700 dark:text-red-400' : 'bg-yellow-500/5 border-yellow-500/10 text-yellow-700 dark:text-yellow-400'}`}><span className="font-mono font-bold">Line {f.line}</span> — {f.message}</li>)}</ul>}
            <div className="flex justify-end mb-3"><button onClick={copy} className="px-4 py-2 bg-blue-500/10 text-blue-600 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2">{copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {copied ? 'Copied' : 'Copy fixed .env'}</button></div>
            <pre className="p-4 bg-gray-50 dark:bg-[#0B1120] rounded-2xl text-xs font-mono overflow-auto whitespace-pre-wrap text-gray-900 dark:text-white">{out.fixed}</pre>
          </div>
        )}
      </div>
    </div>
  )
}
