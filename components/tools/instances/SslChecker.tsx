'use client'

import React, { useState } from 'react'
import { Lock } from 'lucide-react'
import BulkModeToggle from '@/components/ui/BulkModeToggle'
import { CheckerPanel, ErrorBox, Fact, StatusIcon, UrlForm, fetchJson } from './_checker-ui'

export default function SslChecker() {
  const [domain, setDomain] = useState('')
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
        const domains = domain.split('\n').map((d) => d.trim()).filter(Boolean).slice(0, 10)
        const results: any[] = []
        for (const d of domains) {
          try {
            results.push(await fetchJson(`/api/ssl-check?domain=${encodeURIComponent(d)}`))
          } catch (e: any) {
            results.push({ hostname: d, error: e.message })
          }
          setBulkResults([...results])
        }
      } else {
        setResult(await fetchJson(`/api/ssl-check?domain=${encodeURIComponent(domain.trim())}`))
      }
    } catch (e: any) {
      setError(e.message || 'The check failed.')
    } finally {
      setLoading(false)
    }
  }

  const verdict = result
    ? result.expired
      ? { status: 'fail' as const, text: `Certificate expired ${Math.abs(result.daysLeft)} days ago` }
      : !result.hostnameMatches
        ? { status: 'fail' as const, text: 'Certificate does not match this hostname' }
        : !result.authorized
          ? { status: 'warn' as const, text: `Chain not trusted: ${result.authorizationError || 'verification failed'}` }
          : result.daysLeft < 21
            ? { status: 'warn' as const, text: `Valid, but expires in ${result.daysLeft} days — renew soon` }
            : { status: 'pass' as const, text: `Certificate is valid — ${result.daysLeft} days remaining` }
    : null

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center px-2">
        <BulkModeToggle isBulkMode={isBulkMode} setIsBulkMode={setIsBulkMode} featureName="Bulk SSL Checker" />
      </div>
      <CheckerPanel title="SSL Certificate Inspector" icon={<Lock className="w-5 h-5" />}>
        <UrlForm
          value={domain}
          onChange={setDomain}
          onSubmit={check}
          placeholder={isBulkMode ? 'One domain per line (max 10)' : 'example.com'}
          buttonLabel="Check SSL"
          loading={loading}
          multiline={isBulkMode}
        />
        {error && <ErrorBox message={error} />}

        {result && verdict && (
          <div className="mt-8 space-y-6">
            <div className="flex items-center gap-3 p-5 rounded-2xl border border-gray-100 dark:border-[#1E2D47] bg-gray-50 dark:bg-[#0B1120]">
              <StatusIcon status={verdict.status} />
              <div>
                <div className="font-black text-gray-900 dark:text-white">{verdict.text}</div>
                <div className="text-xs text-gray-500">
                  {result.hostname} · {result.protocol} · {result.cipher}
                </div>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Fact label="Issuer" value={result.issuer.O || result.issuer.CN || '—'} />
              <Fact label="Subject" value={result.subject.CN || result.subject.O || '—'} />
              <Fact label="Valid from" value={new Date(result.validFrom).toLocaleDateString()} />
              <Fact label="Valid until" value={new Date(result.validTo).toLocaleDateString()} />
              <Fact label="Days remaining" value={result.daysLeft} />
              <Fact label="Key size" value={result.keyBits ? `${result.keyBits}-bit` : '—'} />
              <Fact label="TLS 1.3" value={result.tls13 ? 'Supported' : 'Not negotiated'} />
              <Fact label="TLS 1.2" value={result.tls12 ? 'Supported' : 'Not negotiated'} />
              <Fact label="Hostname match" value={result.hostnameMatches ? 'Yes' : 'No'} />
            </div>
            {result.subjectAltName && <Fact label="Subject alternative names" value={result.subjectAltName} />}
            <div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Certificate chain</div>
              <ol className="space-y-2">
                {result.chain.map((link: any, i: number) => (
                  <li key={i} className="text-sm text-gray-700 dark:text-gray-300">
                    {i + 1}. <strong>{link.subject}</strong> — issued by {link.issuer}, expires{' '}
                    {new Date(link.validTo).toLocaleDateString()}
                  </li>
                ))}
              </ol>
            </div>
            <Fact label="SHA-256 fingerprint" value={result.fingerprint256} />
            <p className="text-xs text-gray-500">
              Checked live from our server just now. Revocation (OCSP/CRL) is not tested.
            </p>
          </div>
        )}

        {bulkResults.length > 0 && (
          <div className="mt-8 space-y-3">
            {bulkResults.map((r, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-4 rounded-2xl border border-gray-100 dark:border-[#1E2D47]"
              >
                <StatusIcon
                  status={r.error || r.expired || !r.hostnameMatches ? 'fail' : r.daysLeft < 21 ? 'warn' : 'pass'}
                />
                <div className="text-sm">
                  <strong className="text-gray-900 dark:text-white">{r.hostname}</strong>{' '}
                  <span className="text-gray-500">
                    {r.error
                      ? r.error
                      : `${r.issuer.O || r.issuer.CN || ''} · ${r.expired ? 'expired' : `${r.daysLeft} days left`} · ${r.protocol}`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CheckerPanel>
    </div>
  )
}
