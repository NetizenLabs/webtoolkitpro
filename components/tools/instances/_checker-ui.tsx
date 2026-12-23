'use client'

import React from 'react'
import { AlertCircle, CheckCircle2, Info, Search, XCircle } from 'lucide-react'

/** Shared shell for the rebuilt checker tools (2026-12-22). */

export function CheckerPanel({
  title,
  icon,
  children,
}: {
  title: string
  icon: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="bg-white dark:bg-[#0D1526] border border-gray-100 dark:border-[#1E2D47] rounded-3xl p-8 shadow-sm">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
          {icon}
        </div>
        <h3 className="text-sm font-black uppercase tracking-widest text-gray-900 dark:text-white">{title}</h3>
      </div>
      {children}
    </div>
  )
}

export function UrlForm({
  value,
  onChange,
  onSubmit,
  placeholder,
  buttonLabel,
  loading,
  multiline,
}: {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  placeholder: string
  buttonLabel: string
  loading: boolean
  multiline?: boolean
}) {
  const inputClass =
    'flex-1 p-4 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-[#1E2D47] rounded-2xl text-sm font-bold outline-none dark:text-white'
  return (
    <form
      className="flex flex-col md:flex-row gap-4"
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit()
      }}
    >
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={5}
          className={`${inputClass} whitespace-pre`}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={inputClass}
        />
      )}
      <button
        type="submit"
        disabled={loading || !value.trim()}
        className="px-8 py-4 bg-[#00D4B4] text-[#0B1120] font-black rounded-2xl shadow-lg uppercase tracking-widest text-xs flex items-center justify-center gap-2 disabled:opacity-50"
      >
        <Search className="w-4 h-4" /> {loading ? 'Checking…' : buttonLabel}
      </button>
    </form>
  )
}

export function ErrorBox({ message }: { message: string }) {
  return (
    <div className="mt-6 flex items-start gap-3 p-5 rounded-2xl border bg-red-50 dark:bg-red-900/10 border-red-100 dark:border-red-900/30">
      <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
      <p className="text-sm font-medium text-red-800 dark:text-red-300">{message}</p>
    </div>
  )
}

export function StatusIcon({ status }: { status: 'pass' | 'warn' | 'fail' }) {
  if (status === 'pass') return <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
  if (status === 'warn') return <Info className="w-5 h-5 text-amber-500 shrink-0" />
  return <XCircle className="w-5 h-5 text-red-500 shrink-0" />
}

export function Fact({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="p-4 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-[#1E2D47] rounded-2xl">
      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{label}</div>
      <div className="text-sm font-bold text-gray-900 dark:text-white break-all">{value}</div>
    </div>
  )
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export async function fetchJson(url: string, init?: RequestInit): Promise<any> {
  // Site uses trailingSlash: true, so /api/x 308-redirects to /api/x/.
  // Fetch the canonical form directly; a redirect hop can surface as
  // "Failed to fetch" in some browsers/extensions.
  const canonical = url.replace(/^(\/api\/[a-z0-9-]+)(\?|$)/, '$1/$2')
  let res: Response
  try {
    res = await fetch(canonical, init)
  } catch {
    // One retry for transient network failures.
    try {
      res = await fetch(canonical, init)
    } catch {
      throw new Error('Could not reach the checker service. Check your connection and try again.')
    }
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok || data.error) throw new Error(data.error || `Request failed (${res.status})`)
  return data
}
