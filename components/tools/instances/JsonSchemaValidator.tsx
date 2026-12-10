'use client'

import React, { useState } from 'react'
import { ShieldCheck, Copy, Check, Trash2 } from 'lucide-react'

export interface Finding { path: string; message: string; level: 'error' | 'ok' }

export function validateAgainstSchema(data: unknown, schema: Record<string, unknown>, path = '$'): Finding[] {
  const out: Finding[] = []
  const type = schema.type as string | undefined
  if (type) {
    const ok =
      type === 'object' ? typeof data === 'object' && data !== null && !Array.isArray(data)
      : type === 'array' ? Array.isArray(data)
      : type === 'string' ? typeof data === 'string'
      : type === 'number' ? typeof data === 'number'
      : type === 'integer' ? typeof data === 'number' && Number.isInteger(data)
      : type === 'boolean' ? typeof data === 'boolean'
      : type === 'null' ? data === null : true
    if (!ok) { out.push({ path, message: `Expected ${type}, got ${Array.isArray(data) ? 'array' : typeof data}.`, level: 'error' }); return out }
  }
  if (schema.enum && !(schema.enum as unknown[]).some((e) => JSON.stringify(e) === JSON.stringify(data))) {
    out.push({ path, message: `Value must be one of: ${(schema.enum as unknown[]).map((e) => JSON.stringify(e)).join(', ')}.`, level: 'error' })
  }
  if (typeof data === 'string') {
    if (typeof schema.minLength === 'number' && data.length < schema.minLength) out.push({ path, message: `Too short: minimum length ${schema.minLength}.`, level: 'error' })
    if (typeof schema.maxLength === 'number' && data.length > schema.maxLength) out.push({ path, message: `Too long: maximum length ${schema.maxLength}.`, level: 'error' })
    if (typeof schema.pattern === 'string') {
      try { if (!new RegExp(schema.pattern).test(data)) out.push({ path, message: `Does not match pattern ${schema.pattern}.`, level: 'error' }) } catch { out.push({ path, message: `Invalid pattern in schema: ${schema.pattern}.`, level: 'error' }) }
    }
  }
  if (typeof data === 'number') {
    if (typeof schema.minimum === 'number' && data < schema.minimum) out.push({ path, message: `Too small: minimum ${schema.minimum}.`, level: 'error' })
    if (typeof schema.maximum === 'number' && data > schema.maximum) out.push({ path, message: `Too large: maximum ${schema.maximum}.`, level: 'error' })
  }
  if (typeof data === 'object' && data !== null && !Array.isArray(data)) {
    const obj = data as Record<string, unknown>
    for (const req of (schema.required as string[] | undefined) || []) {
      if (!(req in obj)) out.push({ path: `${path}.${req}`, message: `Missing required field "${req}".`, level: 'error' })
    }
    const props = (schema.properties as Record<string, Record<string, unknown>> | undefined) || {}
    for (const [k, sub] of Object.entries(props)) {
      if (k in obj) out.push(...validateAgainstSchema(obj[k], sub, `${path}.${k}`))
    }
  }
  if (Array.isArray(data) && schema.items) {
    data.forEach((item, idx) => out.push(...validateAgainstSchema(item, schema.items as Record<string, unknown>, `${path}[${idx}]`)))
  }
  return out
}

const SAMPLE_DATA = '{\n  "name": "Ayesha",\n  "age": 17,\n  "email": "ayesha@example.com"\n}'
const SAMPLE_SCHEMA = '{\n  "type": "object",\n  "required": ["name", "age"],\n  "properties": {\n    "name": { "type": "string", "minLength": 2 },\n    "age": { "type": "integer", "minimum": 18 },\n    "email": { "type": "string", "pattern": "^[^@]+@[^@]+\\\\.[^@]+$" }\n  }\n}'

export default function JsonSchemaValidator() {
  const [data, setData] = useState(SAMPLE_DATA)
  const [schema, setSchema] = useState(SAMPLE_SCHEMA)
  const [findings, setFindings] = useState<Finding[] | null>(null)
  const [error, setError] = useState('')
  const run = () => {
    try {
      setError('')
      const d = JSON.parse(data) as unknown
      const s = JSON.parse(schema) as Record<string, unknown>
      setFindings(validateAgainstSchema(d, s))
    } catch (e) { setError(e instanceof Error ? `Invalid JSON: ${e.message}` : 'Invalid JSON'); setFindings(null) }
  }
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-[#0D1526] border border-gray-100 dark:border-[#1E2D47] rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-[#00D4B4]"><ShieldCheck className="w-5 h-5" /></div>
          <h3 className="text-sm font-black uppercase tracking-widest text-gray-900 dark:text-white">JSON Schema Validator</h3>
        </div>
        <p className="text-sm text-gray-500 dark:text-slate-400 mb-6">Paste JSON and a JSON Schema, and get every problem listed with its exact path — type, required fields, min/max, length, pattern, enum. Nothing is uploaded.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <label className="block"><span className="text-xs font-bold uppercase tracking-widest text-gray-500">JSON data</span>
            <textarea value={data} onChange={(e) => setData(e.target.value)} rows={9} spellCheck={false} className="mt-2 w-full p-4 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-white/5 rounded-2xl text-xs font-mono outline-none text-gray-900 dark:text-white" /></label>
          <label className="block"><span className="text-xs font-bold uppercase tracking-widest text-gray-500">JSON Schema</span>
            <textarea value={schema} onChange={(e) => setSchema(e.target.value)} rows={9} spellCheck={false} className="mt-2 w-full p-4 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-white/5 rounded-2xl text-xs font-mono outline-none text-gray-900 dark:text-white" /></label>
        </div>
        <div className="flex flex-wrap gap-3 mt-4">
          <button onClick={run} className="px-5 py-3 bg-[#00D4B4] text-[#0B1120] rounded-xl text-xs font-black uppercase tracking-widest">Validate</button>
          <button onClick={() => { setData(SAMPLE_DATA); setSchema(SAMPLE_SCHEMA); setFindings(null); setError('') }} className="px-5 py-3 bg-gray-100 dark:bg-[#1E2D47] rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2"><Trash2 className="w-4 h-4" /> Load sample</button>
        </div>
        {error && <p className="text-sm text-red-600 mt-4">{error}</p>}
        {findings !== null && (
          <div className="mt-6">
            {findings.length === 0
              ? <p className="p-4 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 rounded-2xl text-sm font-bold">✓ Valid — the JSON matches the schema.</p>
              : <ul className="space-y-2">{findings.map((f, i) => <li key={i} className="p-4 bg-red-500/5 border border-red-500/10 rounded-2xl text-sm text-red-700 dark:text-red-400"><span className="font-mono font-bold">{f.path}</span> — {f.message}</li>)}</ul>}
          </div>
        )}
      </div>
    </div>
  )
}
