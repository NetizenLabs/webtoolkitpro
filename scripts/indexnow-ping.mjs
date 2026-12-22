#!/usr/bin/env node
/**
 * IndexNow post-deploy ping for wtkpro.site
 *
 * Fetches the live sitemap, extracts URLs (with <lastmod> when present),
 * and submits them to the shared IndexNow endpoint, which relays them to
 * participating engines (Bing, Yandex, Naver, Seznam, ...). Google does
 * not participate in IndexNow. Submission is a hint, not an indexing
 * guarantee.
 *
 * Run this AFTER a deploy is live — never during the build — so the key
 * file and the submitted URLs are actually reachable:
 *
 *   node scripts/indexnow-ping.mjs --dry-run          # preview, no submit
 *   node scripts/indexnow-ping.mjs                    # submit all sitemap URLs
 *   node scripts/indexnow-ping.mjs --since 2026-12-22 # only URLs whose
 *                                                     # <lastmod> is on/after
 *                                                     # that date
 *
 * No dependencies; requires Node 18+ (global fetch).
 *
 * The key below is public by design (it is served at KEY_LOCATION and
 * proves host ownership to IndexNow engines) — it is not a secret. The
 * key file public/<key>.txt must stay in the repo and remain reachable
 * at the site root, or submissions will be rejected.
 */

const HOST = "wtkpro.site";
const KEY = "6d189025483f441e958ab690ecd9d797";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX_URLS_PER_POST = 10000; // IndexNow protocol limit per request

function parseArgs(argv) {
  const args = { dryRun: false, since: null };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--dry-run") {
      args.dryRun = true;
    } else if (arg === "--since") {
      const value = argv[i + 1];
      if (!value || Number.isNaN(Date.parse(value))) {
        throw new Error("--since requires a valid date, e.g. --since 2026-12-22");
      }
      args.since = new Date(value);
      i += 1;
    } else if (arg === "--help" || arg === "-h") {
      console.log(
        "Usage: node scripts/indexnow-ping.mjs [--dry-run] [--since YYYY-MM-DD]"
      );
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${arg} (try --help)`);
    }
  }
  return args;
}

function decodeXml(text) {
  return text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .trim();
}

/** Extract [{ loc, lastmod }] from a <urlset> document. */
function parseUrlset(xml) {
  const entries = [];
  for (const block of xml.match(/<url>[\s\S]*?<\/url>/g) ?? []) {
    const loc = block.match(/<loc>([\s\S]*?)<\/loc>/)?.[1];
    if (!loc) continue;
    const lastmodRaw = block.match(/<lastmod>([\s\S]*?)<\/lastmod>/)?.[1];
    const lastmod = lastmodRaw ? new Date(decodeXml(lastmodRaw)) : null;
    entries.push({
      loc: decodeXml(loc),
      lastmod: lastmod && !Number.isNaN(lastmod.getTime()) ? lastmod : null,
    });
  }
  return entries;
}

/** Extract child sitemap URLs from a <sitemapindex> document. */
function parseSitemapIndex(xml) {
  return [...xml.matchAll(/<sitemap>[\s\S]*?<loc>([\s\S]*?)<\/loc>[\s\S]*?<\/sitemap>/g)].map(
    (match) => decodeXml(match[1])
  );
}

async function fetchSitemapEntries(url, seen = new Set()) {
  if (seen.has(url)) return [];
  seen.add(url);
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Fetching ${url} failed: HTTP ${response.status}`);
  }
  const xml = await response.text();
  if (xml.includes("<sitemapindex")) {
    const entries = [];
    for (const child of parseSitemapIndex(xml)) {
      entries.push(...(await fetchSitemapEntries(child, seen)));
    }
    return entries;
  }
  return parseUrlset(xml);
}

async function verifyKeyFileLive() {
  const response = await fetch(KEY_LOCATION);
  const body = response.ok ? (await response.text()).trim() : "";
  if (!response.ok || body !== KEY) {
    throw new Error(
      `Key file check failed: ${KEY_LOCATION} returned HTTP ${response.status} ` +
        `and did not contain exactly the key. Deploy first, then re-run.`
    );
  }
}

async function main() {
  const { dryRun, since } = parseArgs(process.argv.slice(2));

  const entries = await fetchSitemapEntries(SITEMAP_URL);
  if (entries.length === 0) {
    throw new Error(`No URLs found in ${SITEMAP_URL}`);
  }

  const urls = [
    ...new Set(
      entries
        .filter(({ loc }) => {
          try {
            return new URL(loc).host === HOST;
          } catch {
            return false;
          }
        })
        // With --since, only URLs with a known lastmod on/after the date
        // qualify; URLs without <lastmod> are skipped rather than guessed.
        .filter(({ lastmod }) => !since || (lastmod && lastmod >= since))
        .map(({ loc }) => loc)
    ),
  ].sort();

  const withLastmod = entries.filter(({ lastmod }) => lastmod).length;
  console.log(
    `[IndexNow] Sitemap: ${entries.length} URLs (${withLastmod} with lastmod)` +
      (since ? `, ${urls.length} changed since ${since.toISOString().slice(0, 10)}` : "")
  );

  if (urls.length === 0) {
    console.log("[IndexNow] Nothing to submit.");
    return;
  }

  const chunks = [];
  for (let i = 0; i < urls.length; i += MAX_URLS_PER_POST) {
    chunks.push(urls.slice(i, i + MAX_URLS_PER_POST));
  }

  if (dryRun) {
    console.log(
      `[IndexNow] --dry-run: would POST ${urls.length} URL(s) in ${chunks.length} ` +
        `request(s) to ${ENDPOINT} (host=${HOST}, keyLocation=${KEY_LOCATION}). No submission made.`
    );
    for (const url of urls.slice(0, 10)) console.log(`  ${url}`);
    if (urls.length > 10) console.log(`  ... and ${urls.length - 10} more`);
    return;
  }

  await verifyKeyFileLive();

  for (const [index, urlList] of chunks.entries()) {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
    });
    const body = (await response.text()).trim();
    // 200 = received, 202 = accepted, key validation pending.
    if (response.status !== 200 && response.status !== 202) {
      throw new Error(
        `IndexNow submission ${index + 1}/${chunks.length} failed: ` +
          `HTTP ${response.status}${body ? ` — ${body}` : ""}`
      );
    }
    console.log(
      `[IndexNow] Submitted ${urlList.length} URL(s) ` +
        `(${index + 1}/${chunks.length}), HTTP ${response.status}.`
    );
  }
  console.log(
    "[IndexNow] Done. Check receipts in Bing Webmaster Tools → IndexNow report."
  );
}

main().catch((error) => {
  console.error(`[IndexNow] ${error.message}`);
  process.exit(1);
});
