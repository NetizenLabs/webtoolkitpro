'use client'

import React, { useState } from 'react'
import { FileSearch } from 'lucide-react'
import BulkModeToggle from '@/components/ui/BulkModeToggle'
import { CheckerPanel, ErrorBox, Fact, StatusIcon, UrlForm, fetchJson } from './_checker-ui'

export default function HttpHeadersInspector() {
  const [url, setUrl] = useState('')
  const [isBulkMode, setIsBulkMode] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<any>(null)
  const [bulkResults, setBulkResults] = useState<any[]>([])

  const check = async () => {
    setLoading(true)
    setError('')
    setResult(null)
    setBulkResults([])
    try {
      if (isBulkMode) {
        const urls = url.split('\n').map((u) => u.trim()).filter(Boolean).slice(0, 10)
        const results: any[] = []
        for (const u of urls) {
          try {
            results.push(await fetchJson(`/api/http-headers?url=${encodeURIComponent(u)}`))
          } catch (e: any) {
            results.push({ finalUrl: u, error: e.message })
          }
          setBulkResults([...results])
        }
      } else {
        setResult(await fetchJson(`/api/http-headers?url=${encodeURIComponent(url.trim())}`))
      }
    } catch (e: any) {
      setError(e.message || 'The check failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center px-2">
        <BulkModeToggle isBulkMode={isBulkMode} setIsBulkMode={setIsBulkMode} featureName="Bulk Headers Check" />
      </div>
      <CheckerPanel title="HTTP Headers Inspector" icon={<FileSearch className="w-5 h-5" />}>
        <UrlForm
          value={url}
          onChange={setUrl}
          onSubmit={check}
          placeholder={isBulkMode ? 'One URL per line (max 10)' : 'https://example.com'}
          buttonLabel="Fetch Headers"
          loading={loading}
          multiline={isBulkMode}
        />
        {error && <ErrorBox message={error} />}

        {result && (
          <div className="mt-8 space-y-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Fact label="Status" value={`${result.status} ${result.statusText}`} />
              <Fact label="Final URL" value={result.finalUrl} />
              <Fact label="Server" value={result.server || '—'} />
              <Fact label="Response time" value={`${result.durationMs} ms`} />
              <Fact label="Content-Type" value={result.contentType || '—'} />
              <Fact label="Content-Encoding" value={result.contentEncoding || 'none'} />
              <Fact label="Cache-Control" value={result.cacheControl || '—'} />
              <Fact label="Redirects" value={result.redirectChain.length} />
            </div>

            <div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">
                Security headers
              </div>
              <div className="space-y-2">
                {result.security.map((header: any) => (
                  <div
                    key={header.name}
                    className="flex items-start gap-3 p-4 rounded-2xl border border-gray-100 dark:border-[#1E2D47]"
                  >
                    <StatusIcon status={header.present ? 'pass' : 'warn'} />
                    <div className="text-sm">
                      <strong className="text-gray-900 dark:text-white">{header.label}</strong>
                      <div className="text-gray-500 break-all">
                        {header.present ? header.value : header.advice}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">
                All response headers
              </div>
              <pre className="p-5 rounded-2xl bg-[#0B1120] text-emerald-300 text-xs overflow-x-auto whitespace-pre-wrap break-all">
                {Object.entries(result.headers)
                  .map(([key, value]) => `${key}: ${value}`)
                  .join('\n')}
              </pre>
            </div>
          </div>
        )}

        {bulkResults.length > 0 && (
          <div className="mt-8 space-y-3">
            {bulkResults.map((r, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-2xl border border-gray-100 dark:border-[#1E2D47]">
                <StatusIcon status={r.error ? 'fail' : r.status < 400 ? 'pass' : 'warn'} />
                <div className="text-sm">
                  <strong className="text-gray-900 dark:text-white break-all">{r.finalUrl}</strong>
                  <div className="text-gray-500">
                    {r.error
                      ? r.error
                      : `${r.status} · server: ${r.server || '—'} · encoding: ${r.contentEncoding || 'none'} · security headers: ${r.security.filter((s: any) => s.present).length}/${r.security.length}`}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CheckerPanel>
    </div>
  )
}
