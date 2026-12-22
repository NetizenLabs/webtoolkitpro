'use client'

import React, { useState } from 'react'
import { Activity } from 'lucide-react'
import { CheckerPanel, ErrorBox, StatusIcon, UrlForm, fetchJson } from './_checker-ui'

export default function SiteAuditPro() {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<any>(null)

  const check = async () => {
    setLoading(true)
    setError('')
    setResult(null)
    try {
      setResult(await fetchJson(`/api/site-audit?url=${encodeURIComponent(url.trim())}`))
    } catch (e: any) {
      setError(e.message || 'The audit failed.')
    } finally {
      setLoading(false)
    }
  }

  const categories = result
    ? [...new Set(result.checks.map((c: any) => c.category))] as string[]
    : []

  return (
    <CheckerPanel title="Site Audit" icon={<Activity className="w-5 h-5" />}>
      <UrlForm
        value={url}
        onChange={setUrl}
        onSubmit={check}
        placeholder="https://example.com"
        buttonLabel="Run Audit"
        loading={loading}
      />
      {error && <ErrorBox message={error} />}
      {result && (
        <div className="mt-8 space-y-8">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="text-center">
              <div className="text-6xl font-black text-gray-900 dark:text-white">{result.overall}</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Overall score</div>
            </div>
            <div className="grid grid-cols-2 gap-4 flex-1 w-full">
              {result.categoryScores.map((c: any) => (
                <div key={c.category} className="p-4 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-[#1E2D47] rounded-2xl">
                  <div className="text-2xl font-black text-gray-900 dark:text-white">{c.score}</div>
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{c.category}</div>
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs text-gray-500 break-all">
            Audited {result.finalUrl} (HTTP {result.status}, fetched in {result.durationMs} ms). Scores come from
            the raw HTML and response headers — the page is not rendered, so there are no Core Web Vitals figures.
            Use PageSpeed Insights for lab performance data.
          </p>
          {categories.map((category) => (
            <div key={category}>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">{category}</div>
              <div className="space-y-2">
                {result.checks
                  .filter((c: any) => c.category === category)
                  .map((check: any) => (
                    <div
                      key={check.id}
                      className="flex items-start gap-3 p-4 rounded-2xl border border-gray-100 dark:border-[#1E2D47]"
                    >
                      <StatusIcon status={check.status} />
                      <div className="text-sm flex-1">
                        <strong className="text-gray-900 dark:text-white">{check.label}</strong>
                        <div className="text-gray-500 break-all">{check.detail}</div>
                      </div>
                      <div className="text-xs font-bold text-gray-400">
                        {check.points}/{check.maxPoints}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </CheckerPanel>
  )
}
