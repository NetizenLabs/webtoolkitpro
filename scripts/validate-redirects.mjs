#!/usr/bin/env node
// Validates the blog-consolidation redirect batch in next.config.js.
// Errors fail the build (prebuild). Legacy redirect hygiene issues outside
// the batch are warnings only, so pre-existing duplicates/chains do not
// block deploys while new batches stay clean.
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const config = readFileSync(join(root, 'next.config.js'), 'utf8')

const pairs = [...config.matchAll(/source:\s*'([^']+)',\s*destination:\s*'([^']+)'/g)]
  .map((m) => ({ source: m[1], destination: m[2] }))
const sources = new Map()
for (const p of pairs) {
  if (!sources.has(p.source)) sources.set(p.source, [])
  sources.get(p.source).push(p.destination)
}

const batchStart = config.indexOf('Blog consolidation batch')
const batchPairs = batchStart === -1 ? [] :
  [...config.slice(batchStart).matchAll(/source:\s*'([^']+)',\s*destination:\s*'([^']+)'/g)]
    .map((m) => ({ source: m[1], destination: m[2] }))
    .filter((p) => p.source.startsWith('/blog/') || p.source.startsWith('/compare/'))

const blogSlugs = new Set(
  readdirSync(join(root, 'content/blog'))
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .map((f) => f.replace(/\.md$/, ''))
)
const guides = readFileSync(join(root, 'lib/guides-data.ts'), 'utf8')

const errors = []
const warnings = []

for (const { source, destination } of batchPairs) {
  // Slash pair completeness
  const twin = source.endsWith('/') ? source.slice(0, -1) : `${source}/`
  if (!sources.has(twin)) errors.push(`missing slash twin for ${source}`)
  // No chains: destination must not itself be a redirect source
  if (sources.has(destination) || sources.has(destination.replace(/\/$/, ''))) {
    errors.push(`chain: ${source} -> ${destination} is itself redirected`)
  }
  // Source must not be a live blog post
  const blogMatch = source.match(/^\/blog\/([^/]+)\/?$/)
  if (blogMatch && blogSlugs.has(blogMatch[1])) {
    errors.push(`source ${source} is still a live post (delete the .md file)`)
  }
  // Destination blog post must exist
  const destBlog = destination.match(/^\/blog\/([^/]+)\/$/)
  if (destBlog && !blogSlugs.has(destBlog[1])) {
    errors.push(`destination ${destination} has no content/blog/${destBlog[1]}.md`)
  }
  // Destination guide must exist
  const destGuide = destination.match(/^\/guides\/([^/]+)\/$/)
  if (destGuide && !guides.includes(`slug: '${destGuide[1]}'`)) {
    errors.push(`destination ${destination} not in lib/guides-data.ts`)
  }
  // Guides must not reference redirected slugs
  if (blogMatch && guides.includes(`'${blogMatch[1]}'`)) {
    errors.push(`lib/guides-data.ts still references redirected slug ${blogMatch[1]}`)
  }
}

// Legacy hygiene: warnings only
for (const [source, dests] of sources) {
  if (new Set(dests).size > 1) warnings.push(`conflicting destinations for ${source}: ${[...new Set(dests)].join(', ')}`)
}
for (const { source, destination } of pairs) {
  if (sources.has(destination)) warnings.push(`legacy chain: ${source} -> ${destination}`)
}

for (const w of warnings) console.warn(`warn: ${w}`)
if (errors.length) {
  for (const e of errors) console.error(`error: ${e}`)
  console.error(`validate-redirects: ${errors.length} error(s), ${warnings.length} warning(s), ${batchPairs.length} batch entries`)
  process.exit(1)
}
console.log(`validate-redirects: OK (${batchPairs.length} batch entries, ${warnings.length} legacy warning(s))`)
