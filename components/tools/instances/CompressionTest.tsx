'use client'

import React, { useState } from 'react'
import { Activity } from 'lucide-react'
import { CheckerPanel, ErrorBox, Fact, StatusIcon, UrlForm, fetchJson, formatBytes } from './_checker-ui'

export default function CompressionTest() {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<any>(null)

  const check = async () => {
    setLoading(true)
    setError('')
    setResult(null)
    try {
      setResult(await fetchJson(`/api/compression-test?url=${encodeURIComponent(url.trim())}`))
    } catch (e: any) {
      setError(e.message || 'The test failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <CheckerPanel title="Gzip & Brotli Compression Tester" icon={<Activity className="w-5 h-5" />}>
      <UrlForm
        value={url}
        onChange={setUrl}
        onSubmit={check}
        placeholder="https://example.com"
        buttonLabel="Test Compression"
        loading={loading}
      />
      {error && <ErrorBox message={error} />}
      {result && (
        <div className="mt-8 space-y-6">
          <div className="flex items-center gap-3 p-5 rounded-2xl border border-gray-100 dark:border-[#1E2D47] bg-gray-50 dark:bg-[#0B1120]">
            <StatusIcon status={result.format ? 'pass' : 'fail'} />
            <div>
              <div className="font-black text-gray-900 dark:text-white">
                {result.format
                  ? `${result.format} compression is enabled — ${result.savingPercent}% smaller`
                  : 'No compression detected on the HTML document'}
              </div>
              <div className="text-xs text-gray-500 break-all">{result.finalUrl}</div>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Fact label="Format" value={result.format || 'None'} />
            <Fact label="Uncompressed size" value={formatBytes(result.uncompressedBytes)} />
            <Fact label="Compressed size" value={formatBytes(result.compressedBytes)} />
            <Fact label="Saving" value={result.savingPercent !== null ? `${result.savingPercent}%` : '—'} />
            <Fact label="Content-Encoding" value={result.contentEncoding || '—'} />
            <Fact label="Vary header" value={result.vary || '—'} />
            <Fact label="Content-Type" value={result.contentType || '—'} />
            <Fact label="Status" value={result.status} />
          </div>
          <p className="text-xs text-gray-500">
            Measured by fetching the page twice from our server — once refusing compression, once accepting
            Brotli/Gzip. Only the HTML document is measured, not CSS/JS/images.
            {result.truncated ? ' The document exceeded our 3 MB cap, so sizes are partial.' : ''}
          </p>
        </div>
      )}
    </CheckerPanel>
  )
}
