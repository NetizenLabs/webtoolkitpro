'use client'

import React, { useState } from 'react'
import { MapPin, Copy, Check, Trash2 } from 'lucide-react'

export interface LocalBusinessInput {
  name: string; type: string; url: string; phone: string
  street: string; city: string; region: string; postal: string; country: string
  priceRange: string; opens: string; closes: string
}

export function buildLocalBusinessSchema(v: LocalBusinessInput): { json: string; errors: string[] } {
  const errors: string[] = []
  if (!v.name.trim()) errors.push('Business name is required.')
  if (v.url && !/^https?:\/\//.test(v.url.trim())) errors.push('Website must start with http:// or https://.')
  if (v.phone && !/^\+?[0-9\s\-()]{7,}$/.test(v.phone.trim())) errors.push('Phone number looks invalid.')
  const address: Record<string, string> = { '@type': 'PostalAddress' }
  if (v.street) address.streetAddress = v.street
  if (v.city) address.addressLocality = v.city
  if (v.region) address.addressRegion = v.region
  if (v.postal) address.postalCode = v.postal
  if (v.country) address.addressCountry = v.country
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': v.type || 'LocalBusiness',
    name: v.name.trim(),
  }
  if (v.url) schema.url = v.url.trim()
  if (v.phone) schema.telephone = v.phone.trim()
  if (Object.keys(address).length > 1) schema.address = address
  if (v.priceRange) schema.priceRange = v.priceRange
  if (v.opens && v.closes) schema.openingHours = `Mo-Su ${v.opens}-${v.closes}`
  return { json: JSON.stringify(schema, null, 2), errors }
}

const EMPTY: LocalBusinessInput = { name: '', type: 'LocalBusiness', url: '', phone: '', street: '', city: '', region: '', postal: '', country: '', priceRange: '$$', opens: '09:00', closes: '18:00' }

export default function LocalBusinessSchema() {
  const [v, setV] = useState<LocalBusinessInput>({ ...EMPTY, name: 'Acme Bakery', street: '12 Main Street', city: 'Lahore', region: 'Punjab', postal: '54000', country: 'PK', phone: '+92 300 1234567', url: 'https://example.com' })
  const [out, setOut] = useState<{ json: string; errors: string[] } | null>(null)
  const [copied, setCopied] = useState(false)
  const set = (k: keyof LocalBusinessInput, val: string) => setV((p) => ({ ...p, [k]: val }))
  const copy = async () => {
    if (!out) return
    try { await navigator.clipboard.writeText(out.json); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* clipboard unavailable */ }
  }
  const field = (label: string, k: keyof LocalBusinessInput, ph = '') => (
    <label className="block">
      <span className="text-xs font-bold uppercase tracking-widest text-gray-500">{label}</span>
      <input value={v[k]} onChange={(e) => set(k, e.target.value)} placeholder={ph} className="mt-2 w-full p-3 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-white/5 rounded-xl text-sm outline-none text-gray-900 dark:text-white" />
    </label>
  )
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-[#0D1526] border border-gray-100 dark:border-[#1E2D47] rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-[#00D4B4]"><MapPin className="w-5 h-5" /></div>
          <h3 className="text-sm font-black uppercase tracking-widest text-gray-900 dark:text-white">Local Business Schema Generator</h3>
        </div>
        <p className="text-sm text-gray-500 dark:text-slate-400 mb-6">Fill in your business details and get valid LocalBusiness JSON-LD to paste into your site. Nothing is uploaded.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {field('Business name *', 'name', 'Acme Bakery')}
          <label className="block"><span className="text-xs font-bold uppercase tracking-widest text-gray-500">Business type</span>
            <select value={v.type} onChange={(e) => set('type', e.target.value)} className="mt-2 w-full p-3 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-white/5 rounded-xl text-sm outline-none text-gray-900 dark:text-white">
              {['LocalBusiness', 'Restaurant', 'Store', 'Dentist', 'HairSalon', 'AutoRepair', 'Hotel', 'Gym'].map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          {field('Website', 'url', 'https://example.com')}
          {field('Phone', 'phone', '+92 300 1234567')}
          {field('Street address', 'street', '12 Main Street')}
          {field('City', 'city', 'Lahore')}
          {field('Region / state', 'region', 'Punjab')}
          {field('Postal code', 'postal', '54000')}
          {field('Country code', 'country', 'PK')}
          {field('Price range', 'priceRange', '$$')}
          {field('Opens', 'opens', '09:00')}
          {field('Closes', 'closes', '18:00')}
        </div>
        <div className="flex flex-wrap gap-3 mt-6">
          <button onClick={() => setOut(buildLocalBusinessSchema(v))} className="px-5 py-3 bg-[#00D4B4] text-[#0B1120] rounded-xl text-xs font-black uppercase tracking-widest">Generate JSON-LD</button>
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
