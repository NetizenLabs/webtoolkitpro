'use client'

import React, { useState } from 'react'
import { Activity } from 'lucide-react'
import { CheckerPanel, ErrorBox, Fact, StatusIcon, UrlForm, fetchJson } from './_checker-ui'

/**
 * Rebuilt 2026-12-22 as a real domain signal check. The slug keeps its
 * historical name, but the score is a transparent checklist of verifiable
 * signals — not Moz Domain Authority or Ahrefs Domain Rating.
 */
export default function AuthoritySimulator() {
  const [domain, setDomain] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<any>(null)

  const check = async () => {
    setLoading(true)
    setError('')
    setResult(null)
    try {
      setResult(await fetchJson(`/api/domain-signals?domain=${encodeURIComponent(domain.trim())}`))
    } catch (e: any) {
      setError(e.message || 'The check failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <CheckerPanel title="Domain Signal Checker" icon={<Activity className="w-5 h-5" />}>
      <UrlForm
        value={domain}
        onChange={setDomain}
        onSubmit={check}
        placeholder="example.com"
        buttonLabel="Check Signals"
        loading={loading}
      />
      {error && <ErrorBox message={error} />}
      {result && (
        <div className="mt-8 space-y-8">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="text-center">
              <div className="text-6xl font-black text-gray-900 dark:text-white">{result.score}</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                Signal score / 100
              </div>
            </div>
            <p className="text-sm text-gray-500 flex-1">
              This is <strong>not</strong> Moz Domain Authority or Ahrefs Domain Rating — those need proprietary
              backlink indexes. The score below counts only signals anyone can verify for{' '}
              <strong>{result.domain}</strong>: DNS, email authentication, certificate health, homepage basics,
              robots.txt and sitemap. Every point is itemised.
            </p>
          </div>
          <div className="space-y-2">
            {result.signals.map((signal: any) => (
              <div
                key={signal.label}
                className="flex items-start gap-3 p-4 rounded-2xl border border-gray-100 dark:border-[#1E2D47]"
              >
                <StatusIcon status={signal.status} />
                <div className="text-sm flex-1">
                  <strong className="text-gray-900 dark:text-white">{signal.label}</strong>
                  <div className="text-gray-500 break-all">{signal.detail}</div>
                </div>
                <div className="text-xs font-bold text-gray-400">
                  {signal.points}/{signal.maxPoints}
                </div>
              </div>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Fact label="A records" value={result.dns.a.join(', ') || '—'} />
            <Fact label="Nameservers" value={result.dns.ns.join(', ') || '—'} />
            <Fact label="MX records" value={result.dns.mx.join(', ') || '—'} />
            {result.tls && (
              <Fact
                label="Certificate"
                value={`${result.tls.issuer.O || result.tls.issuer.CN || ''} · ${result.tls.daysLeft} days left`}
              />
            )}
            {result.homepage && (
              <Fact label="Homepage" value={`HTTP ${result.homepage.status} · ${result.homepage.durationMs} ms`} />
            )}
          </div>
        </div>
      )}
    </CheckerPanel>
  )
}
