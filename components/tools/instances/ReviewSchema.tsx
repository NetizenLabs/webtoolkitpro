'use client'

import React, { useState } from 'react'
import { Star, Copy, Check, Trash2 } from 'lucide-react'

export interface ReviewInput { itemName: string; itemType: string; rating: string; best: string; worst: string; author: string; body: string }

export function buildReviewSchema(v: ReviewInput): { json: string; errors: string[] } {
  const errors: string[] = []
  const rating = parseFloat(v.rating)
  const best = parseFloat(v.best) || 5
  const worst = parseFloat(v.worst) || 1
  if (!v.itemName.trim()) errors.push('Item name is required.')
  if (Number.isNaN(rating)) errors.push('Rating must be a number.')
  else if (rating < worst || rating > best) errors.push(`Rating must be between ${worst} and ${best}.`)
  if (!v.author.trim()) errors.push('Reviewer name is required.')
  const schema = {
    '@context': 'https://schema.org',
    '@type': v.itemType || 'Product',
    name: v.itemName.trim(),
    aggregateRating: { '@type': 'AggregateRating', ratingValue: rating, bestRating: best, worstRating: worst, reviewCount: 1 },
    review: {
      '@type': 'Review',
      author: { '@type': 'Person', name: v.author.trim() },
      reviewRating: { '@type': 'Rating', ratingValue: rating, bestRating: best, worstRating: worst },
      ...(v.body.trim() ? { reviewBody: v.body.trim() } : {}),
    },
  }
  return { json: JSON.stringify(schema, null, 2), errors }
}

const EMPTY: ReviewInput = { itemName: '', itemType: 'Product', rating: '4.5', best: '5', worst: '1', author: '', body: '' }

export default function ReviewSchema() {
  const [v, setV] = useState<ReviewInput>({ ...EMPTY, itemName: 'Acme Coffee Maker', author: 'Ayesha Khan', body: 'Brews fast, easy to clean, and the coffee stays hot.' })
  const [out, setOut] = useState<{ json: string; errors: string[] } | null>(null)
  const [copied, setCopied] = useState(false)
  const set = (k: keyof ReviewInput, val: string) => setV((p) => ({ ...p, [k]: val }))
  const copy = async () => {
    if (!out) return
    try { await navigator.clipboard.writeText(out.json); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* clipboard unavailable */ }
  }
  const field = (label: string, k: keyof ReviewInput, ph = '') => (
    <label className="block">
      <span className="text-xs font-bold uppercase tracking-widest text-gray-500">{label}</span>
      <input value={v[k]} onChange={(e) => set(k, e.target.value)} placeholder={ph} className="mt-2 w-full p-3 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-white/5 rounded-xl text-sm outline-none text-gray-900 dark:text-white" />
    </label>
  )
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-[#0D1526] border border-gray-100 dark:border-[#1E2D47] rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-[#00D4B4]"><Star className="w-5 h-5" /></div>
          <h3 className="text-sm font-black uppercase tracking-widest text-gray-900 dark:text-white">Review &amp; Rating Schema Generator</h3>
        </div>
        <p className="text-sm text-gray-500 dark:text-slate-400 mb-6">Create valid Review + AggregateRating JSON-LD so search results can show your star rating. The rating is checked against your best / worst scale before anything is generated.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {field('Item name *', 'itemName', 'Acme Coffee Maker')}
          <label className="block"><span className="text-xs font-bold uppercase tracking-widest text-gray-500">Item type</span>
            <select value={v.itemType} onChange={(e) => set('itemType', e.target.value)} className="mt-2 w-full p-3 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-white/5 rounded-xl text-sm outline-none text-gray-900 dark:text-white">
              {['Product', 'Book', 'Movie', 'Recipe', 'Restaurant', 'LocalBusiness', 'Service'].map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          {field('Rating *', 'rating', '4.5')}
          {field('Reviewer name *', 'author', 'Ayesha Khan')}
          {field('Best rating', 'best', '5')}
          {field('Worst rating', 'worst', '1')}
          <label className="block sm:col-span-2"><span className="text-xs font-bold uppercase tracking-widest text-gray-500">Review text</span>
            <textarea value={v.body} onChange={(e) => set('body', e.target.value)} rows={3} className="mt-2 w-full p-3 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-white/5 rounded-xl text-sm outline-none text-gray-900 dark:text-white" />
          </label>
        </div>
        <div className="flex flex-wrap gap-3 mt-6">
          <button onClick={() => setOut(buildReviewSchema(v))} className="px-5 py-3 bg-[#00D4B4] text-[#0B1120] rounded-xl text-xs font-black uppercase tracking-widest">Generate JSON-LD</button>
          <button onClick={() => { setV(EMPTY); setOut(null) }} className="px-5 py-3 bg-gray-100 dark:bg-[#1E2D47] rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2"><Trash2 className="w-4 h-4" /> Clear</button>
        </div>
        {out && (
          <div className="mt-6">
            {out.errors.map((e) => <p key={e} className="text-sm text-red-600 mb-2">{e}</p>)}
            <div className="flex justify-end mb-3"><button onClick={copy} className="px-4 py-2 bg-blue-500/10 text-blue-600 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2">{copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {copied ? 'Copied' : 'Copy JSON-LD'}</button></div>
            <pre className="p-4 bg-gray-50 dark:bg-[#0B1120] rounded-2xl text-xs font-mono overflow-auto whitespace-pre-wrap text-gray-900 dark:text-white">{out.json}</pre>
          </div>
        )}
      </div>
    </div>
  )
}
