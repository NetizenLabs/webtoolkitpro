'use client'

import React, { useState } from 'react'
import { Globe, Copy, Check, Search } from 'lucide-react'

export interface StatusCode { code: number; name: string; group: string; meaning: string; use: string }

export const STATUS_CODES: StatusCode[] = [
  { code: 200, name: 'OK', group: '2xx Success', meaning: 'The request worked.', use: 'Normal GET / POST success.' },
  { code: 201, name: 'Created', group: '2xx Success', meaning: 'A new resource was created.', use: 'POST that creates a record — return the new resource.' },
  { code: 204, name: 'No Content', group: '2xx Success', meaning: 'Worked, but there is nothing to return.', use: 'Successful DELETE, or an update with no body.' },
  { code: 301, name: 'Moved Permanently', group: '3xx Redirect', meaning: 'The URL has moved for good.', use: 'Old URL → new URL. Search engines update their index.' },
  { code: 302, name: 'Found', group: '3xx Redirect', meaning: 'Temporary redirect.', use: 'Short-term redirect — do not use for a permanent move.' },
  { code: 304, name: 'Not Modified', group: '3xx Redirect', meaning: 'Nothing changed since last time.', use: 'Browser cache is still fresh — no need to re-download.' },
  { code: 400, name: 'Bad Request', group: '4xx Client Error', meaning: 'The server could not understand the request.', use: 'Invalid JSON, missing required field, bad query.' },
  { code: 401, name: 'Unauthorized', group: '4xx Client Error', meaning: 'No valid login was provided.', use: 'Missing or expired token — ask the user to log in.' },
  { code: 403, name: 'Forbidden', group: '4xx Client Error', meaning: 'Logged in, but not allowed.', use: 'The user lacks permission for this resource.' },
  { code: 404, name: 'Not Found', group: '4xx Client Error', meaning: 'No resource at this URL.', use: 'Wrong URL, deleted page, or mistyped ID.' },
  { code: 405, name: 'Method Not Allowed', group: '4xx Client Error', meaning: 'The URL exists, but not for this method.', use: 'POST to a GET-only endpoint — check the method.' },
  { code: 409, name: 'Conflict', group: '4xx Client Error', meaning: 'The request conflicts with current state.', use: 'Duplicate email, version conflict, already exists.' },
  { code: 422, name: 'Unprocessable Entity', group: '4xx Client Error', meaning: 'The request was understood, but the data is invalid.', use: 'Validation failed — return which fields are wrong.' },
  { code: 429, name: 'Too Many Requests', group: '4xx Client Error', meaning: 'Rate limit hit.', use: 'Slow down and retry after the Retry-After header.' },
  { code: 500, name: 'Internal Server Error', group: '5xx Server Error', meaning: 'Something broke on the server.', use: 'Unhandled exception — check server logs, do not leak details.' },
  { code: 502, name: 'Bad Gateway', group: '5xx Server Error', meaning: 'The server got a bad reply from upstream.', use: 'Proxy / backend is down or returning garbage.' },
  { code: 503, name: 'Service Unavailable', group: '5xx Server Error', meaning: 'The server is temporarily down or overloaded.', use: 'Maintenance or overload — retry later.' },
  { code: 504, name: 'Gateway Timeout', group: '5xx Server Error', meaning: 'Upstream took too long.', use: 'Slow backend — increase timeout or fix the slow query.' },
]

export function searchStatusCodes(q: string): StatusCode[] {
  const s = q.trim().toLowerCase()
  if (!s) return STATUS_CODES
  return STATUS_CODES.filter((c) => String(c.code).includes(s) || c.name.toLowerCase().includes(s) || c.meaning.toLowerCase().includes(s) || c.use.toLowerCase().includes(s))
}

export default function HttpStatusCodes() {
  const [q, setQ] = useState('')
  const [copied, setCopied] = useState<number | null>(null)
  const results = searchStatusCodes(q)
  const copy = async (code: number) => {
    try { await navigator.clipboard.writeText(String(code)); setCopied(code); setTimeout(() => setCopied(null), 1200) } catch { /* clipboard unavailable */ }
  }
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-[#0D1526] border border-gray-100 dark:border-[#1E2D47] rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-[#00D4B4]"><Globe className="w-5 h-5" /></div>
          <h3 className="text-sm font-black uppercase tracking-widest text-gray-900 dark:text-white">HTTP Status Codes</h3>
        </div>
        <p className="text-sm text-gray-500 dark:text-slate-400 mb-6">Look up any status code: what it means, and when to return it from your API. Search by code or by word — try “rate limit” or “404”.</p>
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search 404, forbidden, rate limit…" aria-label="Search HTTP status codes" className="w-full p-4 pl-12 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-white/5 rounded-2xl text-sm outline-none text-gray-900 dark:text-white" />
        </div>
        {results.length === 0 && <p className="text-sm text-gray-500">No status code matches “{q}”.</p>}
        <ul className="space-y-3">
          {results.map((c) => (
            <li key={c.code} className="p-4 bg-gray-50 dark:bg-[#0B1120] rounded-2xl border border-gray-100 dark:border-[#1E2D47] flex flex-col sm:flex-row sm:items-center gap-3">
              <span className="font-mono font-black text-xl text-gray-900 dark:text-white w-16 shrink-0">{c.code}</span>
              <div className="flex-grow">
                <p className="font-bold text-sm text-gray-900 dark:text-white">{c.name} <span className="text-xs font-mono text-gray-500">· {c.group}</span></p>
                <p className="text-sm text-gray-500 dark:text-slate-400">{c.meaning} {c.use}</p>
              </div>
              <button onClick={() => copy(c.code)} className="px-3 py-2 bg-blue-500/10 text-blue-600 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 shrink-0">{copied === c.code ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {copied === c.code ? 'Copied' : 'Copy code'}</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
