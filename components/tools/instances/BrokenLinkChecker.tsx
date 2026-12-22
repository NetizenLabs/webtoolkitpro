'use client'

import React, { useState } from 'react'
import { Unlink } from 'lucide-react'
import BulkModeToggle from '@/components/ui/BulkModeToggle'
import { CheckerPanel, ErrorBox, StatusIcon, UrlForm, fetchJson } from './_checker-ui'

export default function BrokenLinkChecker() {
  const [url, setUrl] = useState('')
  const [isBulkMode, setIsBulkMode] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<any>(null)

  const check = async () => {
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const body = isBulkMode
        ? { urls: url.split('\n').map((u) => u.trim()).filter(Boolean).slice(0, 25) }
        : { url: url.trim() }
      setResult(
        await fetchJson('/api/broken-links', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        }),
      )
    } catch (e: any) {
      setError(e.message || 'The check failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center px-2">
        <BulkModeToggle isBulkMode={isBulkMode} setIsBulkMode={setIsBulkMode} featureName="Bulk URL Check" />
      </div>
      <CheckerPanel title="Broken Link Checker" icon={<Unlink className="w-5 h-5" />}>
        <UrlForm
          value={url}
          onChange={setUrl}
          onSubmit={check}
          placeholder={isBulkMode ? 'One URL per line (max 25)' : 'https://example.com/page'}
          buttonLabel="Check Links"
          loading={loading}
          multiline={isBulkMode}
        />
        {error && <ErrorBox message={error} />}
        {result && (
          <div className="mt-8 space-y-6">
            <div className="flex items-center gap-3 p-5 rounded-2xl border border-gray-100 dark:border-[#1E2D47] bg-gray-50 dark:bg-[#0B1120]">
              <StatusIcon status={result.broken === 0 ? 'pass' : 'fail'} />
              <div>
                <div className="font-black text-gray-900 dark:text-white">
                  {result.broken === 0
                    ? `All ${result.checked} checked links are working`
                    : `${result.broken} broken of ${result.checked} checked`}
                </div>
                <div className="text-xs text-gray-500">
                  {result.mode === 'page'
                    ? `${result.totalLinks} links found on ${result.finalUrl}${result.capped ? ` — first ${result.checked} checked` : ''}`
                    : 'Pasted URLs checked directly'}
                </div>
              </div>
            </div>
            <div className="space-y-2">
              {result.results.map((link: any, i: number) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-2xl border border-gray-100 dark:border-[#1E2D47]"
                >
                  <StatusIcon status={link.ok ? (link.redirectedTo ? 'warn' : 'pass') : 'fail'} />
                  <div className="text-sm flex-1 min-w-0">
                    <div className="font-bold text-gray-900 dark:text-white break-all">{link.url}</div>
                    <div className="text-gray-500 break-all">
                      {link.error
                        ? link.error
                        : `HTTP ${link.status}${link.redirectedTo ? ` → ${link.redirectedTo}` : ''}`}
                      {link.anchorText ? ` · “${link.anchorText}”` : ''}
                      {link.internal !== null ? ` · ${link.internal ? 'internal' : 'external'}` : ''}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-500">
              Links are fetched from our server (HEAD first, GET fallback). This checks one page, not a whole
              site crawl — use a desktop crawler for full-site audits. Some sites block automated checks and may
              report 403 even though the link works in a browser.
            </p>
          </div>
        )}
      </CheckerPanel>
    </div>
  )
}
