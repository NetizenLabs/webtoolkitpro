'use client'

import React, { useState } from 'react'
import { GitBranch, Copy, Check } from 'lucide-react'

export interface Semver { major: number; minor: number; patch: number; pre: string; build: string }

export function parseSemver(input: string): Semver | null {
  const m = input.trim().replace(/^v/, '').match(/^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+([0-9A-Za-z.-]+))?$/)
  if (!m) return null
  return { major: +m[1], minor: +m[2], patch: +m[3], pre: m[4] || '', build: m[5] || '' }
}

export function compareSemver(a: Semver, b: Semver): number {
  for (const k of ['major', 'minor', 'patch'] as const) if (a[k] !== b[k]) return a[k] < b[k] ? -1 : 1
  if (a.pre === b.pre) return 0
  if (!a.pre) return 1 // release > prerelease
  if (!b.pre) return -1
  const ap = a.pre.split('.'), bp = b.pre.split('.')
  for (let i = 0; i < Math.max(ap.length, bp.length); i++) {
    if (ap[i] === undefined) return -1
    if (bp[i] === undefined) return 1
    if (ap[i] === bp[i]) continue
    const an = /^\d+$/.test(ap[i]), bn = /^\d+$/.test(bp[i])
    if (an && bn) return +ap[i] < +bp[i] ? -1 : 1
    if (an) return -1
    if (bn) return 1
    return ap[i] < bp[i] ? -1 : 1
  }
  return 0
}

export function satisfiesRange(version: Semver, range: string): boolean | null {
  const r = range.trim()
  if (!r) return null
  const v = parseSemver(r.replace(/^[\^~>=<v\s]+/, ''))
  // caret / tilde / exact / comparator ranges
  const caret = r.match(/^\^(\d+)\.(\d+)\.(\d+)$/)
  if (caret) {
    const lo = { major: +caret[1], minor: +caret[2], patch: +caret[3], pre: '', build: '' }
    const hi: Semver = lo.major > 0 ? { major: lo.major + 1, minor: 0, patch: 0, pre: '', build: '' }
      : lo.minor > 0 ? { major: 0, minor: lo.minor + 1, patch: 0, pre: '', build: '' }
      : { major: 0, minor: 0, patch: lo.patch + 1, pre: '', build: '' }
    return compareSemver(version, lo) >= 0 && compareSemver(version, hi) < 0
  }
  const tilde = r.match(/^~(\d+)\.(\d+)\.(\d+)$/)
  if (tilde) {
    const lo = { major: +tilde[1], minor: +tilde[2], patch: +tilde[3], pre: '', build: '' }
    const hi: Semver = { major: lo.major, minor: lo.minor + 1, patch: 0, pre: '', build: '' }
    return compareSemver(version, lo) >= 0 && compareSemver(version, hi) < 0
  }
  const comp = r.match(/^(>=|<=|>|<|=)\s*(\d+\.\d+\.\d+)$/)
  if (comp && v) {
    const c = compareSemver(version, v)
    return comp[1] === '>=' ? c >= 0 : comp[1] === '<=' ? c <= 0 : comp[1] === '>' ? c > 0 : comp[1] === '<' ? c < 0 : c === 0
  }
  if (v) return compareSemver(version, v) === 0
  return null
}

export default function SemverChecker() {
  const [a, setA] = useState('1.2.3')
  const [b, setB] = useState('1.10.0')
  const [range, setRange] = useState('^1.2.0')
  const [list, setList] = useState('1.2.3\n2.0.0\n1.10.0\n1.2.3-beta.1')
  const [sorted, setSorted] = useState('')
  const [copied, setCopied] = useState(false)
  const va = parseSemver(a), vb = parseSemver(b)
  const cmp = va && vb ? compareSemver(va, vb) : null
  const sat = va ? satisfiesRange(va, range) : null
  const sortList = () => {
    const parsed = list.split('\n').map((l) => ({ raw: l.trim(), v: parseSemver(l) })).filter((x) => x.raw && x.v)
    parsed.sort((x, y) => compareSemver(x.v as Semver, y.v as Semver))
    setSorted(parsed.map((x) => x.raw).join('\n'))
  }
  const copy = async () => {
    if (!sorted) return
    try { await navigator.clipboard.writeText(sorted); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* clipboard unavailable */ }
  }
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-[#0D1526] border border-gray-100 dark:border-[#1E2D47] rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-[#00D4B4]"><GitBranch className="w-5 h-5" /></div>
          <h3 className="text-sm font-black uppercase tracking-widest text-gray-900 dark:text-white">Semver Checker</h3>
        </div>
        <p className="text-sm text-gray-500 dark:text-slate-400 mb-6">Parse, compare and sort semantic versions, and check whether a version satisfies a range like ^1.2.0 or ~2.1.0. Runs entirely in your browser.</p>
        <div className="grid sm:grid-cols-3 gap-4">
          <label className="block"><span className="text-xs font-bold uppercase tracking-widest text-gray-500">Version A</span>
            <input value={a} onChange={(e) => setA(e.target.value)} className="mt-2 w-full p-3 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-white/5 rounded-xl text-sm font-mono outline-none text-gray-900 dark:text-white" /></label>
          <label className="block"><span className="text-xs font-bold uppercase tracking-widest text-gray-500">Version B</span>
            <input value={b} onChange={(e) => setB(e.target.value)} className="mt-2 w-full p-3 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-white/5 rounded-xl text-sm font-mono outline-none text-gray-900 dark:text-white" /></label>
          <label className="block"><span className="text-xs font-bold uppercase tracking-widest text-gray-500">Range to test (A)</span>
            <input value={range} onChange={(e) => setRange(e.target.value)} className="mt-2 w-full p-3 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-white/5 rounded-xl text-sm font-mono outline-none text-gray-900 dark:text-white" /></label>
        </div>
        <div className="mt-6 space-y-2 text-sm">
          <p className="text-gray-900 dark:text-white font-bold">{va ? `A = ${va.major}.${va.minor}.${va.patch}${va.pre ? `-${va.pre}` : ''}${va.build ? `+${va.build}` : ''}` : 'Version A is not valid semver (use x.y.z).'}</p>
          <p className="text-gray-900 dark:text-white font-bold">{vb ? `B = ${vb.major}.${vb.minor}.${vb.patch}${vb.pre ? `-${vb.pre}` : ''}` : 'Version B is not valid semver.'}</p>
          {cmp !== null && <p className="text-gray-700 dark:text-slate-300">Compare: A is {cmp === 0 ? 'equal to' : cmp < 0 ? 'older than' : 'newer than'} B.</p>}
          {sat !== null && <p className="text-gray-700 dark:text-slate-300">Range {range}: A {sat ? 'satisfies it ✓' : 'does NOT satisfy it ✗'}</p>}
        </div>
        <div className="mt-8">
          <label className="block"><span className="text-xs font-bold uppercase tracking-widest text-gray-500">Sort versions (one per line)</span>
            <textarea value={list} onChange={(e) => setList(e.target.value)} rows={4} spellCheck={false} className="mt-2 w-full p-4 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-white/5 rounded-2xl text-xs font-mono outline-none text-gray-900 dark:text-white" /></label>
          <div className="flex flex-wrap gap-3 mt-4">
            <button onClick={sortList} className="px-5 py-3 bg-[#00D4B4] text-[#0B1120] rounded-xl text-xs font-black uppercase tracking-widest">Sort oldest → newest</button>
            {sorted && <button onClick={copy} className="px-4 py-3 bg-blue-500/10 text-blue-600 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2">{copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {copied ? 'Copied' : 'Copy sorted'}</button>}
          </div>
          {sorted && <pre className="mt-4 p-4 bg-gray-50 dark:bg-[#0B1120] rounded-2xl text-xs font-mono overflow-auto whitespace-pre-wrap text-gray-900 dark:text-white">{sorted}</pre>}
        </div>
      </div>
    </div>
  )
}
