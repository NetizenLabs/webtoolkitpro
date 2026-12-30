import React from 'react'
import Link from '@/components/ui/NativeLink'
import ToolRenderer from '@/components/tools/ToolRenderer'
import PilotPipelineBar from '@/components/tools/PilotPipelineBar'
import ToolPersonalizationClient from '@/components/tools/ToolPersonalizationClient'
import ShareToolButton from '@/components/tools/ShareToolButton'
import type { PipelineTarget } from '@/components/tools/PilotPipelineBar'
import type { ToolContract, ToolFAQ } from '@/types/tool'

/**
 * Phase 3 pilot tool template (2026-12-22, demo v2 anatomy).
 *
 * Server component. Used only for contract-complete tools (see
 * lib/tool-contracts.ts); every other tool keeps its category layout.
 * Receives minimal, already-resolved props — never the full ToolConfig —
 * so the RSC payload no longer inlines the whole registry record, related
 * maps, sidebar/widget data, ToolInfo or AdSlot markup.
 *
 * Anatomy: breadcrumb → exact H1 → contract leadAnswer → tool UI (above the
 * fold) → pipeline bar → honest privacy status line → worked examples →
 * edge cases → visible FAQ (matching FAQPage schema) → curated related →
 * sources → author/review line.
 *
 * Schema: exactly one SoftwareApplication (passed in), one FAQPage (built
 * here from the same array that renders visibly) and one BreadcrumbList
 * (built here). The page must not add its own breadcrumb/FAQ/HowTo scripts
 * for pilot tools.
 */

export interface PilotToolLayoutProps {
  slug: string
  name: string
  /** Exact H1: registry content.title, falling back to the tool name. */
  h1: string
  category: string
  categorySlug: string
  contract: ToolContract
  faq: ToolFAQ[]
  /** Curated related tools, names resolved server-side (slug + name only). */
  related: PipelineTarget[]
  /** Curated pipeline targets, names resolved server-side (slug + name only). */
  sendTo: PipelineTarget[]
  softwareSchema: Record<string, unknown>
}

/**
 * Privacy status line. The "0 requests" claim is only made for pilots whose
 * components make no network calls (verified by inspection 2026-12-22):
 * - redirect-checker fetches /api/check-redirect on this origin, and the URL
 *   the user enters is necessarily sent to our server to follow redirects.
 * - csv-json-xml-converter loads the Monaco editor via @monaco-editor/react,
 *   whose default loader may fetch the editor from a CDN. The conversion
 *   itself runs locally, but a blanket "0 requests" claim would be false.
 * - json-formatter (Batch A) uses the same Monaco editor component, so the
 *   same CDN caveat applies even though formatting itself is local.
 * - meta-tag-generator (Batch A) generates tags locally, but its optional
 *   "fetch existing tags" action sends the entered URL to /api/fetch-meta
 *   on this origin, so it cannot claim 0 requests either.
 * Batch A components were inspected 2026-12-22: the other 18 make no
 * network calls (qr-code-generator only fetches its own generated data URL
 * to copy it to the clipboard).
 * Batch C (2026-12-22) exceptions, same inspection standard:
 * - json-yaml-jsonl-converter and json-to-code-generator use Monaco via
 *   @monaco-editor/react with no local loader, so editor code loads from
 *   the library default CDN; the data itself is processed in-browser.
 * - sitemap-validator sends the entered sitemap URL to /api/validate-sitemap
 *   on this origin, which fetches it server-side.
 * - og-debugger fetches nothing itself, but the entered image URL is loaded
 *   by the browser directly from that host.
 * The other 26 Batch C tools make no network calls.
 * Batch D (2026-12-22): twitter-card-gen loads the entered image URL
 * directly from its host for the preview; the other 39 make no network
 * calls (image-resizer works on local data URLs via canvas).
 */
function privacyLine(slug: string): { text: string; local: boolean } {
  if (slug === 'redirect-checker') {
    return {
      text: 'Checks run via our server — the URL you enter is sent to wtkpro.site to follow redirects',
      local: false,
    }
  }
  if (slug === 'csv-json-xml-converter') {
    return {
      text: 'Your data is converted in your browser; the editor library may load from a CDN',
      local: false,
    }
  }
  if (slug === 'json-formatter') {
    return {
      text: 'Your JSON is formatted in your browser; the editor library may load from a CDN',
      local: false,
    }
  }
  if (slug === 'meta-tag-generator') {
    return {
      text: 'Tags are generated in your browser; fetching an existing page sends that URL to wtkpro.site',
      local: false,
    }
  }
  if (slug === 'json-yaml-jsonl-converter' || slug === 'json-to-code-generator') {
    return {
      text: 'Your data is processed in your browser; the editor library may load from a CDN',
      local: false,
    }
  }
  if (slug === 'sitemap-validator') {
    return {
      text: 'Checks run via our server — the sitemap URL you enter is sent to wtkpro.site to fetch it',
      local: false,
    }
  }
  if (slug === 'twitter-card-gen') {
    return {
      text: 'Tags are generated in your browser; the preview image loads directly from the host in its URL',
      local: false,
    }
  }
  if (slug === 'og-debugger') {
    return {
      text: 'Text stays in your browser; the preview image loads directly from the host in its URL',
      local: false,
    }
  }
  // Batch E (2026-12-22) exceptions, same inspection standard: server-proxied
  // checks, direct third-party fetches, Monaco CDN, iframe/avatar loads, and
  // demo tools whose URL only reaches the audit logger. The other Batch E
  // tools make no network calls.
  const batchE: Record<string, string> = {
  'what-is-my-ip': 'Our server sees your IP address to report it back with approximate location',
  'cdn-readiness-tester': 'Checks run via our server — the URL you enter is sent to wtkpro.site to fetch its headers',
  'social-preview-tester': 'Checks run via our server — the URL is sent to wtkpro.site; preview images load from their host',
  'question-explorer': 'The keyword you enter is sent to wtkpro.site to generate question ideas',
  'resource-priority': 'Tags are generated in your browser; fetching an existing page sends that URL to wtkpro.site',
  'mobile-meta-gen': 'Tags are generated in your browser; fetching an existing page sends that URL to wtkpro.site',
  'dns-propagation': 'Queries go from your browser directly to Google DNS and Cloudflare DNS-over-HTTPS',
  'ping-test': 'Your browser requests the entered host directly, so that server sees your IP address',
  // Rebuilt for real 2026-12-22: these now fetch server-side (SSRF-guarded).
  'ssl-checker': 'Checks run via our server — the domain you enter is sent to wtkpro.site for the TLS handshake',
  'http-headers-inspector': 'Checks run via our server — the URL you enter is sent to wtkpro.site to fetch its headers',
  'compression-test': 'Checks run via our server — the URL you enter is sent to wtkpro.site and fetched twice to measure compression',
  'site-audit-pro': 'Audits run via our server — the URL you enter is sent to wtkpro.site to fetch and score the page',
  'js-execution-audit': 'Audits run via our server — the URL and its script files are fetched by wtkpro.site for size and loading analysis',
  'broken-link-checker': 'Checks run via our server — the page and its links are fetched by wtkpro.site to test their status',
  'authority-simulator': 'Checks run via our server — the domain you enter is sent to wtkpro.site for DNS, certificate and homepage signal checks',
  'whois-lookup': 'Checks run via our server — the domain you enter is sent to wtkpro.site for the WHOIS lookup',
  'domain-age-checker': 'Checks run via our server — the domain you enter is sent to wtkpro.site for the WHOIS lookup',
  'ip-geolocation': 'Runs via our server — wtkpro.site sees your IP address to report it and its approximate location',
  'redirect-chain-finder': 'Checks run via our server — the URL you enter is sent to wtkpro.site to follow redirects',
  'canonical-checker': 'Checks run via our server — the URL you enter is sent to wtkpro.site to fetch its canonical tag',
  'port-scanner': 'Scans run via our server — the target you enter is sent to wtkpro.site, which attempts TCP connections to it',
  'text-to-speech-pro': 'Text stays in your browser, but some browser voices synthesize on the provider’s servers',
  'js-evaluator': 'Code runs unsandboxed in this page — only run snippets you trust',
  'random-user-gen': 'Profiles are generated in your browser; avatar images load from i.pravatar.cc',
  'responsive-checker-pro': 'The entered URL loads directly in your browser, so that site sees your IP address',
  'rag-optimizer': 'Your text is processed in your browser; the editor library may load from a CDN',
  'prompt-token-calculator': 'Your prompt is counted in your browser; the editor library may load from a CDN',
  'compliance-audit-logger': 'Entries are shown from this site’s in-app audit log; export before clearing',
  'api-endpoint-verifier': 'Requests run via our server proxy — URL, headers and body pass through wtkpro.site',
  }
  if (batchE[slug]) return { text: batchE[slug], local: false }
  return { text: 'Local processing · 0 requests · 0 bytes uploaded', local: true }
}

const muted = { color: 'var(--muted-foreground)' } as const
const panel = {
  background: 'var(--panel)',
  border: '1px solid var(--border)',
} as const
const mono = {
  fontFamily: 'var(--font-mono)',
  fontSize: 13,
  lineHeight: 1.65,
  whiteSpace: 'pre-wrap' as const,
  wordBreak: 'break-word' as const,
  overflowX: 'auto' as const,
  margin: 0,
}

export default function PilotToolLayout({
  slug,
  name,
  h1,
  category,
  categorySlug,
  contract,
  faq,
  related,
  sendTo,
  softwareSchema,
}: PilotToolLayoutProps) {
  const privacy = privacyLine(slug)

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://wtkpro.site' },
      { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://wtkpro.site/tools/' },
      {
        '@type': 'ListItem',
        position: 3,
        name: category,
        item: `https://wtkpro.site/tools/hub/${categorySlug}/`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name,
        item: `https://wtkpro.site/tools/${slug}/`,
      },
    ],
  }

  const faqSchema =
    faq.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faq.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        }
      : null

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-24 md:pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <nav aria-label="Breadcrumb" className="text-[13px]" style={muted}>
        <ol className="flex flex-wrap items-center gap-1.5 list-none m-0 p-0">
          <li>
            <Link href="/" className="hover:underline">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/tools/" className="hover:underline">Tools</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={`/tools/hub/${categorySlug}/`} className="hover:underline">
              {category}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" style={{ color: 'var(--foreground)' }}>
            {name}
          </li>
        </ol>
      </nav>

      <div className="pt-4 pb-6 max-w-[760px]">
        <h1 className="text-[32px] leading-[1.15] tracking-[-0.02em] font-semibold m-0 mb-2">
          {h1}
        </h1>
        <p className="text-[15px] m-0" style={muted}>
          {contract.leadAnswer}
        </p>
        <div className="flex flex-wrap items-center gap-2 mt-4">
          <ToolPersonalizationClient slug={slug} name={name} />
          <ShareToolButton slug={slug} name={name} />
        </div>
      </div>

      {/* Tool UI above the fold. data-pilot-tool scopes pipeline capture and
          hash-input injection to the tool itself, never the page copy. */}
      <div
        data-pilot-tool
        data-agent-container="interactive-tool"
        aria-label={`Interactive ${name} utility`}
        className="rounded-[10px] p-4 md:p-6"
        style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
      >
        <ToolRenderer slug={slug} />
      </div>

      <PilotPipelineBar targets={sendTo} />

      <p className="flex items-center gap-2 text-[13px] mt-3" style={muted}>
        <span
          aria-hidden="true"
          className="inline-block w-[7px] h-[7px] rounded-full shrink-0"
          style={{ background: privacy.local ? '#3fb68b' : '#d9a13b' }}
        />
        {privacy.text}
      </p>

      {contract.examples.length > 0 && (
        <section aria-labelledby="pilot-examples" className="pt-10 mt-10" style={{ borderTop: '1px solid var(--border)' }}>
          <h2 id="pilot-examples" className="text-[20px] tracking-[-0.02em] font-semibold m-0 mb-5">
            Examples
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {contract.examples.map((example) => (
              <article key={example.title} className="rounded-[10px] p-4" style={panel}>
                <h3 className="text-[14px] font-medium m-0 mb-3">{example.title}</h3>
                <p className="text-[11px] uppercase tracking-[0.07em] m-0 mb-1" style={muted}>
                  Input
                </p>
                <pre style={mono}>{example.input}</pre>
                <p className="text-[11px] uppercase tracking-[0.07em] m-0 mt-3 mb-1" style={muted}>
                  Output
                </p>
                <pre style={mono}>{example.output}</pre>
              </article>
            ))}
          </div>
        </section>
      )}

      {contract.referenceTable && contract.referenceTable.rows.length > 0 && (
        <section aria-labelledby="pilot-reference" className="pt-10 mt-10" style={{ borderTop: '1px solid var(--border)' }}>
          <h2 id="pilot-reference" className="text-[20px] tracking-[-0.02em] font-semibold m-0 mb-5">
            {contract.referenceTable.title}
          </h2>
          <div className="overflow-x-auto max-w-[860px]">
            <table className="w-full text-[14px]" style={{ borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {contract.referenceTable.columns.map((col) => (
                    <th
                      key={col}
                      scope="col"
                      className="text-left font-semibold px-3 py-2"
                      style={{ borderBottom: '1px solid var(--border)' }}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {contract.referenceTable.rows.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        className="px-3 py-2 align-top"
                        style={{ borderBottom: '1px solid var(--border)', ...muted }}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {contract.edgeCases.length > 0 && (
        <section aria-labelledby="pilot-edge-cases" className="pt-10 mt-10" style={{ borderTop: '1px solid var(--border)' }}>
          <h2 id="pilot-edge-cases" className="text-[20px] tracking-[-0.02em] font-semibold m-0 mb-4">
            Edge cases
          </h2>
          <ul className="m-0 pl-5 space-y-2 max-w-[760px]" style={muted}>
            {contract.edgeCases.map((edgeCase) => (
              <li key={edgeCase}>{edgeCase}</li>
            ))}
          </ul>
        </section>
      )}

      {faq.length > 0 && (
        <section aria-labelledby="pilot-faq" className="pt-10 mt-10" style={{ borderTop: '1px solid var(--border)' }}>
          <h2 id="pilot-faq" className="text-[20px] tracking-[-0.02em] font-semibold m-0">
            Frequently asked questions
          </h2>
          <div className="max-w-[760px]">
            {faq.map((f) => (
              <div key={f.question}>
                <h3 className="text-[15px] font-medium mt-6 mb-1.5">{f.question}</h3>
                <p className="m-0" style={muted}>
                  {f.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="pilot-related" className="pt-10 mt-10" style={{ borderTop: '1px solid var(--border)' }}>
          <h2 id="pilot-related" className="text-[20px] tracking-[-0.02em] font-semibold m-0 mb-5">
            Related tools
          </h2>
          <div className="hairline-grid sm:grid-cols-2 lg:grid-cols-3">
            {related.map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}/`}
                className="block p-[18px] text-[14px] font-medium hover:underline"
              >
                {tool.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      <footer className="pt-8 mt-10 text-[13px]" style={{ borderTop: '1px solid var(--border)', ...muted }}>
        {contract.sources.length > 0 && (
          <p className="m-0 mb-2">Sources: {contract.sources.join(' · ')}</p>
        )}
        <p className="m-0 mb-2">
          More in{' '}
          <Link href={`/tools/hub/${categorySlug}/`} className="hover:underline" style={{ color: 'var(--foreground)' }}>
            {category}
          </Link>{' '}
          ·{' '}
          <Link href="/guides/" className="hover:underline" style={{ color: 'var(--foreground)' }}>
            Guides
          </Link>{' '}
          ·{' '}
          <Link href="/blog/" className="hover:underline" style={{ color: 'var(--foreground)' }}>
            Blog
          </Link>
        </p>
        <p className="m-0">
          Written/reviewed by{' '}
          <Link href="/author/" className="hover:underline" style={{ color: 'var(--foreground)' }}>
            Abu Sufyan
          </Link>{' '}
          · Reviewed {contract.lastReviewed}
        </p>
      </footer>
    </div>
  )
}
