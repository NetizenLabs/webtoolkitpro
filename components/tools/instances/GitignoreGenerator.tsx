'use client'

import React, { useState } from 'react'
import { FileCode, Copy, Check, Trash2 } from 'lucide-react'

export const GITIGNORE_PRESETS: Record<string, string[]> = {
  Node: ['node_modules/', 'dist/', 'build/', '.env', '*.log', 'coverage/', '.next/', 'out/'],
  Python: ['__pycache__/', '*.py[cod]', '.venv/', 'venv/', '*.egg-info/', 'dist/', 'build/', '.pytest_cache/'],
  Go: ['*.exe', '*.test', 'vendor/', 'bin/', 'dist/'],
  Rust: ['/target/', '**/*.rs.bk', 'Cargo.lock'],
  Java: ['*.class', '*.jar', 'target/', 'build/', '.gradle/'],
  '.NET': ['bin/', 'obj/', '*.user', '.vs/', 'packages/'],
  macOS: ['.DS_Store', '.AppleDouble', '.LSOverride'],
  Windows: ['Thumbs.db', 'Desktop.ini', '$RECYCLE.BIN/'],
  Linux: ['*~', '.fuse_hidden*', '.Trash-*'],
  'VS Code': ['.vscode/*', '!.vscode/settings.json', '!.vscode/tasks.json'],
  JetBrains: ['.idea/', '*.iml', '*.iws'],
}

export function buildGitignore(selected: string[], custom: string): string {
  const lines: string[] = []
  for (const name of selected) {
    lines.push(`# ${name}`, ...GITIGNORE_PRESETS[name])
    lines.push('')
  }
  const customLines = custom.split('\n').map((l) => l.trim()).filter(Boolean)
  if (customLines.length) lines.push('# Custom', ...customLines)
  // de-duplicate, keeping comments and blank lines in place
  const seen = new Set<string>()
  return lines.filter((l) => {
    if (!l || l.startsWith('#')) return true
    if (seen.has(l)) return false
    seen.add(l)
    return true
  }).join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n'
}

export default function GitignoreGenerator() {
  const [selected, setSelected] = useState<string[]>(['Node', 'macOS', 'VS Code'])
  const [custom, setCustom] = useState('secrets.txt')
  const [output, setOutput] = useState('')
  const [copied, setCopied] = useState(false)
  const toggle = (name: string) => setSelected((s) => s.includes(name) ? s.filter((x) => x !== name) : [...s, name])
  const copy = async () => {
    if (!output) return
    try { await navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* clipboard unavailable */ }
  }
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-[#0D1526] border border-gray-100 dark:border-[#1E2D47] rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-[#00D4B4]"><FileCode className="w-5 h-5" /></div>
          <h3 className="text-sm font-black uppercase tracking-widest text-gray-900 dark:text-white">.gitignore Generator</h3>
        </div>
        <p className="text-sm text-gray-500 dark:text-slate-400 mb-6">Pick your stack and get a clean .gitignore — duplicates removed, one entry per line. Nothing is uploaded.</p>
        <div className="flex flex-wrap gap-2 mb-6">
          {Object.keys(GITIGNORE_PRESETS).map((name) => (
            <button key={name} onClick={() => toggle(name)} className={`px-4 py-2 rounded-full text-xs font-bold ${selected.includes(name) ? 'bg-[#00D4B4] text-[#0B1120]' : 'bg-gray-100 dark:bg-[#1E2D47] text-gray-700 dark:text-white'}`}>{name}</button>
          ))}
        </div>
        <label className="block"><span className="text-xs font-bold uppercase tracking-widest text-gray-500">Your own lines (one per line)</span>
          <textarea value={custom} onChange={(e) => setCustom(e.target.value)} rows={3} spellCheck={false} className="mt-2 w-full p-4 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-white/5 rounded-2xl text-xs font-mono outline-none text-gray-900 dark:text-white" />
        </label>
        <div className="flex flex-wrap gap-3 mt-4">
          <button onClick={() => setOutput(buildGitignore(selected, custom))} className="px-5 py-3 bg-[#00D4B4] text-[#0B1120] rounded-xl text-xs font-black uppercase tracking-widest">Generate .gitignore</button>
          <button onClick={() => { setSelected([]); setCustom(''); setOutput('') }} className="px-5 py-3 bg-gray-100 dark:bg-[#1E2D47] rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2"><Trash2 className="w-4 h-4" /> Clear</button>
        </div>
        {output && (
          <div className="mt-6">
            <div className="flex justify-end mb-3"><button onClick={copy} className="px-4 py-2 bg-blue-500/10 text-blue-600 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2">{copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {copied ? 'Copied' : 'Copy .gitignore'}</button></div>
            <pre className="p-4 bg-gray-50 dark:bg-[#0B1120] rounded-2xl text-xs font-mono overflow-auto whitespace-pre-wrap text-gray-900 dark:text-white">{output}</pre>
          </div>
        )}
      </div>
    </div>
  )
}
