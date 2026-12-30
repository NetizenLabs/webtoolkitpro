export interface ToolFAQ {
  question: string;
  answer: string;
}

export interface TechnicalSpec {
  label: string;
  value: string;
}

export interface ToolConfig {
  name: string;
  slug: string;
  category: string;
  icon?: string;
  subcategory?: string;
  tags: string[];
  priority?: number;
  /** @deprecated Batch stamp, NOT a freshness signal. Never use for sitemap lastmod, feed pubDate, or schema dates. Use contract lastReviewed. */
  releaseDate?: string;
  isComingSoon?: boolean;
  
  function: {
    primary: string;
    secondary?: string;
  };

  technical: {
    input_formats: string[];
    output_formats: string[];
    max_file_size_mb?: number;
    processing: 'client-side' | 'server-side';
    library?: string;
    complexity?: string;
  };

  content: {
    title?: string; // H1 override
    description: string; // Meta description
    entity_definition: string; // First 150 words block
    tldr?: string; // Concise hook for the beginning of the page
    how_it_works: string;
    use_cases: string[];
    features: string[];
    faq: ToolFAQ[];
    keywords?: string[] | string;
    technical_specs?: TechnicalSpec[];
    practical_application?: string;
    code_blueprints?: { language: string; code: string; title?: string }[];
    steps?: { name: string; text: string }[];
  };

  related_tools?: string[]; // Manual overrides if needed
  workflow_next?: string[]; // Recommended next tools in chain
  
  meta?: {
    title?: string; // HTML Title override
    description?: string; // HTML Meta Description
    keywords?: string[];
  };

  locale?: string; // Placeholder for i18n
  variants?: string[]; // Slugs of variant tools
}

/**
 * Phase 1 data contract (2026-12-22). Records live in
 * config/tool-contracts.yaml as an overlay on config/tools.yaml and are
 * enforced by scripts/validate-tools.mjs (`npm run validate:tools`).
 * A tool is contract-complete only with a full record; see the
 * architecture plan's unique-content bar.
 */
export type ToolType = 'formatter' | 'converter' | 'generator' | 'validator' | 'calculator' | 'editor'
export type ToolStatus = 'live' | 'beta' | 'coming-soon'

export interface ToolExample {
  title: string
  input: string
  output: string
}

/** Hand-authored reference table (authority batch 2026-12-30). Optional:
 * only tools where a real data table fits naturally carry one. */
export interface ToolReferenceTable {
  title: string
  columns: string[]
  rows: string[][]
}

export interface ToolContract {
  slug: string
  contractComplete: boolean
  type: ToolType
  /** GSC-observed query cluster for this tool; never invented variants. */
  intentQueries: string[]
  /** Hand-written 1-2 sentence lead answer. */
  leadAnswer: string
  io: {
    accepts: string[]
    produces: string[]
    /** Curated pipeline targets, max 6, io-compatible. */
    sendTo: string[]
  }
  /** Curated related tools, max 6. */
  related: string[]
  examples: ToolExample[]
  referenceTable?: ToolReferenceTable
  edgeCases: string[]
  sources: string[]
  author: string
  /** Honest review date YYYY-MM-DD; only bumped on real review. */
  lastReviewed: string
  index: boolean
  status: ToolStatus
}
