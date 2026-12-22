'use client'

import React, { useState, useEffect } from 'react'
import { Lock, Copy, Check, Info } from 'lucide-react'

export default function HstsGenerator() {
  const [maxAge, setMaxAge] = useState(31536000)
  const [includeSubDomains, setIncludeSubDomains] = useState(true)
  const [preload, setPreload] = useState(false)
  const [header, setHeader] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let value = `max-age=${Math.max(0, Math.floor(maxAge) || 0)}`
    if (includeSubDomains) value += '; includeSubDomains'
    if (preload) value += '; preload'
    setHeader(`Strict-Transport-Security: ${value}`)
  }, [maxAge, includeSubDomains, preload])

  const preloadReady = maxAge >= 31536000 && includeSubDomains && preload

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-[#0D1526] border border-gray-100 dark:border-[#1E2D47] rounded-3xl p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-[#00D4B4]">
            <Lock className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-black uppercase tracking-widest text-gray-900 dark:text-white">HSTS Header Generator</h3>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-[#8A9BBE] mb-2">
              Max-Age (seconds)
            </label>
            <input
              type="number"
              min={0}
              value={maxAge}
              onChange={(e) => setMaxAge(Number(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-[#1E2D47] bg-gray-50 dark:bg-[#0B1120] text-sm font-mono text-gray-900 dark:text-white"
            />
            <p className="mt-2 text-[11px] text-gray-500 dark:text-[#8A9BBE]">
              31536000 is one year. Start short (for example 86400) while testing, then raise it.
            </p>
          </div>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={includeSubDomains}
              onChange={(e) => setIncludeSubDomains(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
              includeSubDomains — apply HTTPS-only to every subdomain
            </span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={preload}
              onChange={(e) => setPreload(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
              preload — request inclusion in browser preload lists
            </span>
          </label>

          {preload && !preloadReady && (
            <p className="text-[11px] text-amber-600 dark:text-amber-400">
              Preload requires max-age of at least 31536000 and includeSubDomains, plus a separate
              submission to the preload list — the directive alone does not preload your site.
            </p>
          )}
        </div>
      </div>

      <div className="bg-white dark:bg-[#0D1526] border border-gray-100 dark:border-[#1E2D47] rounded-3xl p-8 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-sm font-black uppercase tracking-widest text-gray-900 dark:text-white">Generated Header</h3>
          <button
            onClick={() => {
              navigator.clipboard.writeText(header)
              setCopied(true)
              setTimeout(() => setCopied(false), 2000)
            }}
            className="p-2 text-gray-400 hover:text-blue-500 transition-colors"
            aria-label="Copy header"
          >
            {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
          </button>
        </div>
        <div className="p-6 bg-gray-50 dark:bg-[#0B1120] rounded-2xl border border-gray-100 dark:border-[#1E2D47] break-all">
          <code className="text-xs font-mono text-blue-600 dark:text-[#00D4B4]">{header}</code>
        </div>
        <div className="mt-6 p-4 bg-blue-500/5 rounded-xl border border-blue-500/10 flex gap-3">
          <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
          <p className="text-[10px] text-gray-500 dark:text-[#8A9BBE] leading-relaxed font-medium">
            Once a browser stores this header it refuses plain HTTP for the whole max-age, with no
            click-through if your certificate breaks. Confirm HTTPS works everywhere first, and
            remember includeSubDomains covers subdomains that may not have HTTPS yet.
          </p>
        </div>
      </div>
    </div>
  )
}
