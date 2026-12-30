#!/usr/bin/env node
/**
 * Phase 1 data-contract validator (2026-12-22).
 *
 * Enforces the architecture plan's anti-scaled-content gate:
 *  - Every registry tool: slug/name/category/meta.title/description present,
 *    slug and title unique site-wide.
 *  - Contract-complete tools (config/tool-contracts.yaml): full record —
 *    type, intentQueries, leadAnswer, io accepts/produces/sendTo, related,
 *    >=2 examples, edgeCases, >=3 FAQs (from registry), sources, author,
 *    honest lastReviewed (not future), index/status enums, all referenced
 *    slugs exist, sendTo io-compatible with the target's accepts (when the
 *    target has a contract record).
 *  - Near-duplicate lint: leadAnswer + FAQ text similarity between
 *    contract-complete tools must stay below threshold.
 *  - Tools without a contract record are migration WARNINGS (honest count),
 *    not failures, until their batch is enriched. `--strict` turns warnings
 *    into failures for when migration completes. Enabled in prebuild
 *    2026-12-22 at 160/160; releaseDate warning stays informational.
 *  - releaseDate batch stamps are reported as a warning: they must never be
 *    used as freshness (sitemap lastmod, feed pubDate, schema dates).
 *
 * Usage: node scripts/validate-tools.mjs [--strict]
 * Exit 1 on any error (or warning under --strict).
 */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import yaml from 'js-yaml'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const strict = process.argv.includes('--strict')
const errors = []
const warnings = []
let backlog = 0
const err = (m) => errors.push(m)
const warn = (m) => warnings.push(m)

const registry = yaml.load(readFileSync(join(root, 'config/tools.yaml'), 'utf8'))
const contractsDoc = yaml.load(readFileSync(join(root, 'config/tool-contracts.yaml'), 'utf8'))
const tools = registry?.tools ?? []
const contracts = contractsDoc?.contracts ?? []
const bySlug = new Map()
const titles = new Map()

if (!Array.isArray(tools) || tools.length === 0) err('config/tools.yaml: no tools array')

for (const tool of tools) {
  const id = tool?.slug ?? '(missing slug)'
  if (!tool?.slug) { err(`tool without slug: ${JSON.stringify(tool?.name)}`); continue }
  if (bySlug.has(tool.slug)) err(`${id}: duplicate slug`)
  bySlug.set(tool.slug, tool)
  if (!tool.name) err(`${id}: missing name`)
  if (!tool.category) err(`${id}: missing category`)
  const title = tool.meta?.title
  if (!title) err(`${id}: missing meta.title (exact-query title required)`)
  else {
    const key = title.trim().toLowerCase()
    if (titles.has(key)) err(`${id}: duplicate meta.title also used by ${titles.get(key)}`)
    titles.set(key, id)
  }
  if (!tool.content?.description) err(`${id}: missing content.description`)
  for (const ref of [...(tool.related_tools ?? []), ...(tool.workflow_next ?? [])]) {
    if (!bySlug.has(ref) && !tools.some((t) => t.slug === ref)) err(`${id}: references unknown slug ${ref}`)
  }
}

// releaseDate batch-stamp warning (freshness must come from lastReviewed)
const dateCounts = new Map()
for (const t of tools) if (t.releaseDate) dateCounts.set(String(t.releaseDate), (dateCounts.get(String(t.releaseDate)) ?? 0) + 1)
const batchDates = [...dateCounts.entries()].filter(([, n]) => n >= 5)
if (batchDates.length) {
  warn(`releaseDate batch stamps present (${batchDates.map(([d, n]) => `${d} x${n}`).join(', ')}): never use as freshness; migrate to lastReviewed`)
}

const TYPES = new Set(['formatter', 'converter', 'generator', 'validator', 'calculator', 'editor'])
const STATUSES = new Set(['live', 'beta', 'coming-soon'])
const contractBySlug = new Map()
const today = new Date().toISOString().slice(0, 10)

for (const c of contracts) {
  const id = c?.slug ?? '(missing slug)'
  if (!c?.slug) { err('contract record without slug'); continue }
  if (contractBySlug.has(c.slug)) err(`${id}: duplicate contract record`)
  contractBySlug.set(c.slug, c)
  const tool = bySlug.get(c.slug)
  if (!tool) { err(`${id}: contract for unknown tool slug`); continue }
  if (!c.contractComplete) continue

  if (!TYPES.has(c.type)) err(`${id}: type must be one of ${[...TYPES].join('|')}`)
  if (!Array.isArray(c.intentQueries) || c.intentQueries.length < 2) err(`${id}: intentQueries needs >=2 GSC-observed queries`)
  if (!c.leadAnswer || c.leadAnswer.trim().length < 80) err(`${id}: leadAnswer missing or <80 chars (hand-written lead required)`)
  if (!Array.isArray(c.io?.accepts) || !c.io.accepts.length) err(`${id}: io.accepts required`)
  if (!Array.isArray(c.io?.produces) || !c.io.produces.length) err(`${id}: io.produces required`)
  if (!Array.isArray(c.io?.sendTo) || c.io.sendTo.length > 6) err(`${id}: io.sendTo must be a curated list of <=6 slugs`)
  if (!Array.isArray(c.related) || !c.related.length || c.related.length > 6) err(`${id}: related must be 1-6 curated slugs`)
  if (!Array.isArray(c.examples) || c.examples.length < 2) err(`${id}: examples needs >=2 real input/output pairs`)
  else for (const ex of c.examples) if (!ex?.title || !ex?.input || !ex?.output) err(`${id}: example missing title/input/output`)
  if (c.referenceTable !== undefined) {
    const rt = c.referenceTable
    if (!rt?.title || !Array.isArray(rt.columns) || rt.columns.length < 2) err(`${id}: referenceTable needs title and >=2 columns`)
    else if (!Array.isArray(rt.rows) || rt.rows.length < 3) err(`${id}: referenceTable needs >=3 rows`)
    else for (const row of rt.rows) if (!Array.isArray(row) || row.length !== rt.columns.length) err(`${id}: referenceTable row width != columns`)
  }
  if (!Array.isArray(c.edgeCases) || c.edgeCases.length < 2) err(`${id}: edgeCases needs >=2 entries`)
  const faq = tool.content?.faq ?? []
  if (faq.length < 3) err(`${id}: registry FAQ count ${faq.length} < 3 (unique-content bar)`)
  if (!Array.isArray(c.sources) || !c.sources.length) err(`${id}: sources required (spec/official docs)`)
  if (!c.author) err(`${id}: author required`)
  if (!c.lastReviewed || !/^\d{4}-\d{2}-\d{2}$/.test(String(c.lastReviewed))) err(`${id}: lastReviewed must be YYYY-MM-DD`)
  else if (String(c.lastReviewed) > today) err(`${id}: lastReviewed ${c.lastReviewed} is in the future`)
  if (typeof c.index !== 'boolean') err(`${id}: index must be boolean`)
  if (!STATUSES.has(c.status)) err(`${id}: status must be live|beta|coming-soon`)
  if (c.status === 'coming-soon' && c.index) err(`${id}: coming-soon tools must not be indexable`)

  for (const ref of [...(c.related ?? []), ...(c.io?.sendTo ?? [])]) {
    if (!bySlug.has(ref)) err(`${id}: references unknown slug ${ref}`)
    if (ref === c.slug) err(`${id}: references itself`)
  }
}

// io compatibility for sendTo edges where both ends have contracts
for (const c of contracts) {
  if (!c.contractComplete) continue
  for (const targetSlug of c.io?.sendTo ?? []) {
    const target = contractBySlug.get(targetSlug)
    if (!target?.contractComplete) continue
    const compatible = (c.io.produces ?? []).some((p) =>
      (target.io.accepts ?? []).some((a) => a === p || a === 'text/plain' || p === 'text/plain'))
    if (!compatible) err(`${c.slug} -> ${targetSlug}: io mismatch produces=${c.io.produces} accepts=${target.io.accepts}`)
  }
}

// near-duplicate lint over leadAnswer + FAQ text (contract-complete only)
const tokenize = (s) => new Set(s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((w) => w.length > 2))
const complete = contracts.filter((c) => c.contractComplete && bySlug.has(c.slug))
const fingerprints = complete.map((c) => {
  const faqText = (bySlug.get(c.slug).content?.faq ?? []).map((f) => `${f.question} ${f.answer}`).join(' ')
  return { slug: c.slug, tokens: tokenize(`${c.leadAnswer} ${faqText}`) }
})
for (let i = 0; i < fingerprints.length; i++) {
  for (let j = i + 1; j < fingerprints.length; j++) {
    const a = fingerprints[i].tokens
    const b = fingerprints[j].tokens
    const inter = [...a].filter((t) => b.has(t)).length
    const jaccard = inter / (a.size + b.size - inter || 1)
    if (jaccard > 0.65) err(`near-duplicate content: ${fingerprints[i].slug} vs ${fingerprints[j].slug} (jaccard ${jaccard.toFixed(2)} > 0.65)`)
  }
}

const missing = tools.filter((t) => !contractBySlug.get(t.slug)?.contractComplete)
if (missing.length) { backlog = missing.length; warn(`${missing.length}/${tools.length} tools not yet contract-complete (migration backlog; enrich in batches, do not fabricate)`) }

console.log(`tools: ${tools.length}, contract-complete: ${complete.length}, errors: ${errors.length}, warnings: ${warnings.length}`)
for (const w of warnings) console.log(`WARN  ${w}`)
for (const e of errors) console.log(`ERROR ${e}`)
if (errors.length || (strict && backlog)) process.exit(1)
console.log('validate-tools: OK')
