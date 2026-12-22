'use client'

import React, { useState } from 'react'
import { Code2 } from 'lucide-react'
import { CheckerPanel, ErrorBox, Fact, UrlForm, fetchJson, formatBytes } from './_checker-ui'

export default function JsExecutionAudit() {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<any>(null)

  const check = async () => {
    setLoading(true)
    setError('')
    setResult(null)
    try {
      setResult(await fetchJson(`/api/js-audit?url=${encodeURIComponent(url.trim())}`))
    } catch (e: any) {
      setError(e.message || 'The audit failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <CheckerPanel title="JavaScript Script Audit" icon={<Code2 className="w-5 h-5" />}>
      <UrlForm
        value={url}
        onChange={setUrl}
        onSubmit={check}
        placeholder="https://example.com"
        buttonLabel="Audit Scripts"
        loading={loading}
      />
      {error && <ErrorBox message={error} />}
      {result && (
        <div className="mt-8 space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Fact label="External scripts" value={result.externalCount} />
            <Fact label="Inline scripts" value={`${result.inlineCount} (${formatBytes(result.inlineBytes)})`} />
            <Fact label="Render-blocking" value={result.blockingCount} />
            <Fact label="Async / Defer / Module" value={`${result.asyncCount} / ${result.deferCount} / ${result.moduleCount}`} />
            <Fact label="Third-party scripts" value={result.thirdPartyCount} />
            <Fact label="Third-party hosts" value={result.thirdPartyHosts.length} />
            <Fact label={`Measured transfer (${result.measuredCount} files)`} value={formatBytes(result.measuredBytes)} />
            <Fact label="Page status" value={result.status} />
          </div>
          {result.thirdPartyHosts.length > 0 && (
            <Fact label="Third-party hosts" value={result.thirdPartyHosts.join(', ')} />
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  <th className="py-2 pr-4">Script</th>
                  <th className="py-2 pr-4">Loading</th>
                  <th className="py-2 pr-4">Origin</th>
                  <th className="py-2">Transfer size</th>
                </tr>
              </thead>
              <tbody>
                {result.scripts.map((script: any, i: number) => (
                  <tr key={i} className="border-t border-gray-100 dark:border-[#1E2D47]">
                    <td className="py-2 pr-4 break-all text-gray-700 dark:text-gray-300">{script.src}</td>
                    <td className="py-2 pr-4">
                      <span
                        className={
                          script.loading === 'blocking'
                            ? 'font-bold text-amber-600'
                            : 'text-gray-500'
                        }
                      >
                        {script.loading}
                      </span>
                    </td>
                    <td className="py-2 pr-4 text-gray-500">{script.thirdParty ? 'Third-party' : 'Same-site'}</td>
                    <td className="py-2 text-gray-700 dark:text-gray-300">
                      {script.error
                        ? script.error
                        : script.bytes === null
                          ? 'Not measured (beyond first 12)'
                          : `${formatBytes(script.bytes)}${script.encoding ? ` (${script.encoding})` : ''}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500">
            Static inventory from the raw HTML — scripts are fetched for size but never executed, so this is not
            an execution-time or Total Blocking Time measurement. Run Lighthouse for main-thread timings.
            Blocking scripts (no async/defer/module) delay first paint; consider deferring or code-splitting them.
          </p>
        </div>
      )}
    </CheckerPanel>
  )
}
