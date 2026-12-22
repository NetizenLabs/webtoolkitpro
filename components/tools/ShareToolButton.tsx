'use client'

import { useState } from 'react'
import { Share2, Link2, Check } from 'lucide-react'

interface ShareToolButtonProps {
  slug: string
  name: string
}

// Share / copy-link affordance for tool pages. There was none: the only copy
// action on a tool page was "Copy AI Prompt" (AIOContextButton), which copies
// a ChatGPT/Gemini prompt, not the page URL. Rendered by
// app/tools/[slug]/page.tsx directly above the tool layout so it works for
// every category layout without touching the layout components.
export default function ShareToolButton({ slug, name }: ShareToolButtonProps) {
  const [copied, setCopied] = useState(false)
  const url = `https://wtkpro.site/tools/${slug}/`

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      // Clipboard API unavailable (non-secure context / older browser)
      const ta = document.createElement('textarea')
      ta.value = url
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const share = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title: `${name} | WTK Pro`, url })
        return
      } catch {
        // User cancelled the native share sheet — fall through to copy
      }
    }
    await copyLink()
  }

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={share}
        aria-label={`Share ${name}`}
        className="btn min-h-11 px-3.5 gap-2"
      >
        <Share2 className="w-4 h-4" />
        Share
      </button>
      <button
        type="button"
        onClick={copyLink}
        aria-label="Copy link to this tool"
        className="btn min-h-11 px-3.5 gap-2"
      >
        {copied ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
        {copied ? 'Copied' : 'Copy link'}
      </button>
    </div>
  )
}
