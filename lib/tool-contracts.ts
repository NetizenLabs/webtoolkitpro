import fs from 'fs'
import path from 'path'
import yaml from 'js-yaml'
import type { ToolContract } from '@/types/tool'

/**
 * Phase 3 (2026-12-22): server-only loader for config/tool-contracts.yaml.
 *
 * The contract overlay (Phase 1) was previously read only by the validator
 * script. This loader makes it available at render time so contract-complete
 * tools can use the pilot template (components/tools/PilotToolLayout.tsx).
 * Mirrors lib/tools.ts: fs + js-yaml, module-level cache, never imported by
 * client components (it would pull fs into the browser bundle).
 */

const CONTRACTS_PATH = path.join(process.cwd(), 'config', 'tool-contracts.yaml')

let cachedContracts: Map<string, ToolContract> | null = null

function normalizeContract(raw: any): ToolContract | null {
  if (!raw || typeof raw.slug !== 'string' || raw.contractComplete !== true) {
    return null
  }
  // js-yaml parses an unquoted YYYY-MM-DD into a Date; the file quotes it,
  // but normalize either way so the reviewed line never renders a Date object.
  const lastReviewed =
    raw.lastReviewed instanceof Date
      ? raw.lastReviewed.toISOString().slice(0, 10)
      : String(raw.lastReviewed ?? '')
  return {
    slug: raw.slug,
    contractComplete: true,
    type: raw.type,
    intentQueries: Array.isArray(raw.intentQueries) ? raw.intentQueries : [],
    leadAnswer: typeof raw.leadAnswer === 'string' ? raw.leadAnswer : '',
    io: {
      accepts: Array.isArray(raw.io?.accepts) ? raw.io.accepts : [],
      produces: Array.isArray(raw.io?.produces) ? raw.io.produces : [],
      sendTo: Array.isArray(raw.io?.sendTo) ? raw.io.sendTo : [],
    },
    related: Array.isArray(raw.related) ? raw.related : [],
    examples: Array.isArray(raw.examples) ? raw.examples : [],
    referenceTable:
      raw.referenceTable &&
      typeof raw.referenceTable.title === 'string' &&
      Array.isArray(raw.referenceTable.columns) &&
      Array.isArray(raw.referenceTable.rows)
        ? {
            title: raw.referenceTable.title,
            columns: raw.referenceTable.columns.map(String),
            rows: raw.referenceTable.rows
              .filter((r: any) => Array.isArray(r))
              .map((r: any[]) => r.map(String)),
          }
        : undefined,
    edgeCases: Array.isArray(raw.edgeCases) ? raw.edgeCases : [],
    sources: Array.isArray(raw.sources) ? raw.sources : [],
    author: typeof raw.author === 'string' ? raw.author : '',
    lastReviewed,
    index: raw.index !== false,
    status: raw.status ?? 'live',
  }
}

function loadContracts(): Map<string, ToolContract> {
  if (cachedContracts) return cachedContracts
  cachedContracts = new Map()
  try {
    const fileContents = fs.readFileSync(CONTRACTS_PATH, 'utf8')
    const data = yaml.load(fileContents) as { contracts?: any[] } | null
    for (const raw of data?.contracts ?? []) {
      const contract = normalizeContract(raw)
      if (contract) cachedContracts.set(contract.slug, contract)
    }
  } catch (e) {
    // A missing/broken overlay must not take tool pages down: every tool
    // simply falls back to its existing category layout.
    console.error('Error loading tool-contracts.yaml:', e)
  }
  return cachedContracts
}

/** Contract for a slug, or undefined when the tool is not contract-complete. */
export function getContract(slug: string): ToolContract | undefined {
  return loadContracts().get(slug)
}

/** Slugs rendered with the Phase 3 pilot template (contract-complete tools). */
export function getPilotSlugs(): string[] {
  return Array.from(loadContracts().keys())
}

export function isPilotTool(slug: string): boolean {
  return loadContracts().has(slug)
}
