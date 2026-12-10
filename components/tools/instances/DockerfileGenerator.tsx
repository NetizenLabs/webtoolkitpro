'use client'

import React, { useState } from 'react'
import { Container, Copy, Check, Trash2 } from 'lucide-react'

export interface DockerfileInput { stack: string; version: string; port: string; workdir: string; buildCmd: string; runCmd: string; multiStage: boolean }

const STACKS: Record<string, { image: string; build: string; run: string }> = {
  Node: { image: 'node', build: 'npm ci && npm run build', run: 'npm start' },
  Python: { image: 'python', build: 'pip install -r requirements.txt', run: 'python app.py' },
  Go: { image: 'golang', build: 'go build -o app .', run: './app' },
  Rust: { image: 'rust', build: 'cargo build --release', run: './target/release/app' },
  Nginx: { image: 'nginx', build: '', run: '' },
}

// Manifest file copied in the build stage — only the selected stack's,
// otherwise `docker build` fails on globs the project does not have.
const MANIFESTS: Record<string, string> = {
  Node: 'COPY package.json* ./',
  Python: 'COPY requirements.txt* ./',
  Go: 'COPY go.mod go.sum* ./',
  Rust: 'COPY Cargo.toml Cargo.lock* ./',
}

export function buildDockerfile(v: DockerfileInput): string {
  const base = STACKS[v.stack]
  const tag = v.version ? `${base.image}:${v.version}` : base.image
  const wd = v.workdir || '/app'
  const lines: string[] = []
  if (v.multiStage && v.stack !== 'Nginx') {
    // Runtime image: never append '-slim' to a tag that is already alpine/slim
    // (e.g. node:20-alpine-slim does not exist). Only Node/Python have -slim
    // variants; Go/Rust reuse the build tag.
    const runtimeTag = /alpine|slim/.test(v.version)
      ? tag
      : ['Node', 'Python'].includes(v.stack) ? `${tag}-slim` : tag
    lines.push(`FROM ${tag} AS build`, `WORKDIR ${wd}`, MANIFESTS[v.stack] || 'COPY . .')
    if (v.buildCmd) lines.push(`COPY . .`, `RUN ${v.buildCmd}`)
    lines.push('', `FROM ${runtimeTag} AS runtime`, `WORKDIR ${wd}`, 'COPY --from=build ' + wd + ' ' + wd)
  } else {
    lines.push(`FROM ${tag}`, `WORKDIR ${wd}`, 'COPY . .')
    if (v.buildCmd) lines.push(`RUN ${v.buildCmd}`)
  }
  if (v.port) lines.push(`EXPOSE ${v.port}`)
  if (v.runCmd) {
    const parts = v.runCmd.trim().split(/\s+/)
    lines.push(`CMD [${parts.map((p) => JSON.stringify(p)).join(', ')}]`)
  }
  return lines.join('\n') + '\n'
}

export default function DockerfileGenerator() {
  const [v, setV] = useState<DockerfileInput>({ stack: 'Node', version: '20-alpine', port: '3000', workdir: '/app', buildCmd: 'npm ci && npm run build', runCmd: 'npm start', multiStage: true })
  const [output, setOutput] = useState('')
  const [copied, setCopied] = useState(false)
  const set = (k: keyof DockerfileInput, val: string | boolean) => setV((p) => ({ ...p, [k]: val }))
  const pickStack = (stack: string) => {
    const s = STACKS[stack]
    setV((p) => ({ ...p, stack, buildCmd: s.build, runCmd: s.run }))
  }
  const copy = async () => {
    if (!output) return
    try { await navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* clipboard unavailable */ }
  }
  const field = (label: string, k: 'version' | 'port' | 'workdir' | 'buildCmd' | 'runCmd', ph = '') => (
    <label className="block"><span className="text-xs font-bold uppercase tracking-widest text-gray-500">{label}</span>
      <input value={v[k]} onChange={(e) => set(k, e.target.value)} placeholder={ph} className="mt-2 w-full p-3 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-white/5 rounded-xl text-sm font-mono outline-none text-gray-900 dark:text-white" />
    </label>
  )
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-[#0D1526] border border-gray-100 dark:border-[#1E2D47] rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-[#00D4B4]"><Container className="w-5 h-5" /></div>
          <h3 className="text-sm font-black uppercase tracking-widest text-gray-900 dark:text-white">Dockerfile Generator</h3>
        </div>
        <p className="text-sm text-gray-500 dark:text-slate-400 mb-6">Pick a stack, set the port and commands, and get a production-ready Dockerfile — multi-stage builds keep the final image small. Nothing is uploaded.</p>
        <div className="flex flex-wrap gap-2 mb-6">
          {Object.keys(STACKS).map((s) => (
            <button key={s} onClick={() => pickStack(s)} className={`px-4 py-2 rounded-full text-xs font-bold ${v.stack === s ? 'bg-[#00D4B4] text-[#0B1120]' : 'bg-gray-100 dark:bg-[#1E2D47] text-gray-700 dark:text-white'}`}>{s}</button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {field('Base image tag', 'version', '20-alpine')}
          {field('Port', 'port', '3000')}
          {field('Workdir', 'workdir', '/app')}
          {field('Build command', 'buildCmd', 'npm ci && npm run build')}
          {field('Run command', 'runCmd', 'npm start')}
          <label className="flex items-center gap-3 text-sm font-bold text-gray-900 dark:text-white"><input type="checkbox" checked={v.multiStage} onChange={(e) => set('multiStage', e.target.checked)} className="w-5 h-5" /> Multi-stage build (smaller image)</label>
        </div>
        <div className="flex flex-wrap gap-3 mt-6">
          <button onClick={() => setOutput(buildDockerfile(v))} className="px-5 py-3 bg-[#00D4B4] text-[#0B1120] rounded-xl text-xs font-black uppercase tracking-widest">Generate Dockerfile</button>
          <button onClick={() => setOutput('')} className="px-5 py-3 bg-gray-100 dark:bg-[#1E2D47] rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2"><Trash2 className="w-4 h-4" /> Clear</button>
        </div>
        {output && (
          <div className="mt-6">
            <div className="flex justify-end mb-3"><button onClick={copy} className="px-4 py-2 bg-blue-500/10 text-blue-600 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2">{copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {copied ? 'Copied' : 'Copy Dockerfile'}</button></div>
            <pre className="p-4 bg-gray-50 dark:bg-[#0B1120] rounded-2xl text-xs font-mono overflow-auto whitespace-pre-wrap text-gray-900 dark:text-white">{output}</pre>
          </div>
        )}
      </div>
    </div>
  )
}
