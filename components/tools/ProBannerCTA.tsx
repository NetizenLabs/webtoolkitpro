'use client'

import React, { useState } from 'react'
import { Sparkles, Share2, Link2, Check } from 'lucide-react'

// Was a paid upsell banner. Paywall removed
// 10 Dec 2026: same slot on every tool page is now a free share card —
// copy the tool link or share it on X. No pricing link, no payment.
export default function ProBannerCTA() {
  const [copied, setCopied] = useState(false)

  const copyLink = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : 'https://wtkpro.site/'
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      const el = document.createElement('textarea')
      el.value = url
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shareUrl =
    typeof window !== 'undefined'
      ? `https://twitter.com/intent/tweet?text=${encodeURIComponent('Free developer tool, runs in your browser, nothing uploaded:')}&url=${encodeURIComponent(window.location.href)}`
      : 'https://twitter.com/intent/tweet?text=Free%20developer%20tool%20at%20wtkpro.site'

  return (
    <div className="relative overflow-hidden p-8 bg-[#0B1120] rounded-[24px] border border-[#1E2D47] shadow-2xl group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#00D4B4]/20 to-[#0094FF]/20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700 ease-out" />

      <div className="relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-[#00D4B4]/10 to-[#0094FF]/10 rounded-full border border-[#00D4B4]/20 text-[#00D4B4] text-[10px] font-black uppercase tracking-[0.2em] mb-6">
          <Sparkles className="w-3 h-3" /> Free forever
        </div>

        <h3 className="text-2xl font-black text-white tracking-tight mb-3 leading-tight">
          Send this tool to a dev who needs it.
        </h3>

        <p className="text-sm text-[#8A9BBE] leading-relaxed mb-6 font-medium">
          Free, no sign-up, nothing uploaded. Bookmark it, or share the link — it just works.
        </p>

        <div className="space-y-3">
          <button
            onClick={copyLink}
            className="flex items-center justify-center gap-2 w-full py-4 bg-white text-[#0B1120] hover:bg-[#00D4B4] rounded-[16px] font-black text-sm uppercase tracking-widest transition-colors duration-300"
          >
            {copied ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
            {copied ? 'Link copied' : 'Copy link'}
          </button>
          <a
            href={shareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-4 bg-white/5 hover:bg-white/10 text-white rounded-[16px] font-black text-sm uppercase tracking-widest transition-colors duration-300 border border-white/10"
          >
            <Share2 className="w-4 h-4" /> Share on X
          </a>
        </div>
      </div>
    </div>
  )
}
