---
title: "TTFB, Measured: How to Time Your First Byte With curl and Read the Result"
seoTitle: "TTFB Measured: How to Time Your First Byte With curl"
description: "What Time to First Byte actually measures, how to time it yourself with one curl command, what a real measurement looks like, and the two levers that move it: edge caching and compression level."
date: '2026-04-24'
lastUpdated: '2026-12-10'
category: "Engineering"
tags: ["Performance", "Edge-Computing", "TTFB", "Caching"]
keywords: ["ttfb optimization", "measure ttfb curl", "time to first byte", "edge caching", "stale-while-revalidate", "brotli compression"]
readTime: '7 min read'
tldr: "TTFB is the time from request to first byte: DNS + TCP + TLS + server processing + transport. Measure it with curl's time_starttransfer, compare runs from the same machine, and move it with edge caching (serve from RAM, revalidate in the background) and sane compression levels — not with a target number copied from someone else's dashboard."
author: "Abu Sufyan"
image: "/blog/3ms-ttfb-performance-study.jpg"
imageAlt: "Measuring Time to First Byte"
expertTips:
  - "Compare TTFB runs from the same machine and network. A number measured from another continent is not comparable to yours."
  - "A single curl run is noise — run it three times and look at the spread before concluding anything."
  - "Serve cacheable HTML from the edge and revalidate in the background (stale-while-revalidate) instead of making the first visitor pay for a rebuild."
faqs:
  - q: "What is a good TTFB?"
    a: "Google's Web Vitals guidance treats under 800ms as good for the 75th percentile of real users, but the useful comparison is your own site before and after a change, measured the same way. A single global number is not a meaningful target — distance alone puts a floor under it."
  - q: "Why does TTFB vary so much between runs?"
    a: "Because it includes DNS, TCP, TLS, server work, and transport. A cold cache, a cold serverless function, a DNS miss, or a longer route each add their own delay, so consecutive runs of the same URL can differ by hundreds of milliseconds."
  - q: "Does stale-while-revalidate make content stale?"
    a: "It serves the cached copy instantly and refreshes it in the background, so a visitor can see content up to the revalidation window old. Set the window to match how fresh the page needs to be — a marketing page tolerates a day, a price page does not."
  - q: "Should I use Brotli level 11?"
    a: "For files compressed once at build time, yes — the cost is paid once. For responses compressed on the fly per request, use a lower level (around 4): level 11 spends far more CPU per request for a small size saving, and that CPU time sits inside TTFB."
---

## Quick answer

Time to First Byte (TTFB) is the time from sending a request to receiving the first byte of the response. It is a sum — DNS lookup, TCP handshake, TLS negotiation, server processing, and transport — not a single thing, which is why it varies and why a single "good" number is misleading. The honest way to work with it is to measure it yourself, the same way, several times, and change one thing at a time. This post shows the measurement, a real run with real numbers, and the two levers that actually move TTFB.

## Measure it yourself with curl

One command, no setup. The `-w` flag prints timings after the request:

```bash
curl -s -o /dev/null -w "ttfb=%{time_starttransfer}s total=%{time_total}s size=%{size_download}B code=%{http_code}\n" \
  https://wtkpro.site/blog/jwt-decode-without-sending-to-server/
```

- `time_starttransfer` — TTFB: when the first byte arrived.
- `time_total` — the whole request, including downloading the body.
- `size_download` — bytes received, so you can tell whether you measured the page you think you did.
- `http_code` — 200 means the timing is for a real page, not an error.

Run it three times and look at the spread. Here is a real run, measured from this VM on 2026-12-10 (behind an egress proxy, so the absolute numbers reflect that path — the point is the method and the variation, not the values):

```text
ttfb=0.978379s total=1.157184s size=256645B code=200
ttfb=0.459153s total=0.636442s size=256645B code=200
ttfb=0.417785s total=0.599425s size=256645B code=200
```

Three runs of the same URL: 978ms, 459ms, 418ms. The first run was more than twice the third. Same page, same machine, seconds apart — the difference is cache warmth, route, and server state, all of which live inside TTFB. Anyone quoting a single TTFB number to one decimal place is quoting noise. Compare runs from the same machine, and compare medians, not single shots.

To split TTFB into its stages, ask curl for each one:

```bash
curl -s -o /dev/null -w "dns=%{time_namelookup}s tcp=%{time_connect}s tls=%{time_appconnect}s ttfb=%{time_starttransfer}s total=%{time_total}s\n" \
  https://wtkpro.site/blog/jwt-decode-without-sending-to-server/
```

- `time_namelookup` — DNS. High on first contact with a new domain, near zero when cached.
- `time_connect` — TCP handshake. One round trip.
- `time_appconnect` — TLS handshake completion. The gap between this and `time_connect` is the TLS cost.
- `time_starttransfer` minus `time_appconnect` — everything the server did, plus transport.

If `time_appconnect` is most of your TTFB, the problem is handshake cost (consider session resumption, HTTP/2 or HTTP/3). If the gap after `time_appconnect` dominates, the problem is server work or distance.

## Why distance puts a floor under TTFB

Light in a fibre-optic cable travels at roughly 200,000 km/s. A user in Singapore requesting a server in Virginia, USA — about 15,000 km away — faces a physical round-trip floor of about 150ms (15,000 km ÷ 200,000 km/s = 75ms one way, 150ms return) before any server does any work at all. No amount of code optimisation beats physics; the only answer to distance is proximity — serve the response from an edge node near the user, so the round trip is short.

That is also why a single global TTFB target is not meaningful. A page served from an edge node 50 km away and the same page served from an origin 15,000 km away will never have the same TTFB, and neither number says anything about the other. Measure from where your users are, and compare like with like.

## Lever 1: serve from the edge, revalidate in the background

The largest single reduction in TTFB comes from not doing work during the request at all. If the HTML is already rendered and sitting in an edge node's memory, the first byte can go out immediately; the work of refreshing it happens afterwards, in the background. That is `stale-while-revalidate`:

```http
Cache-Control: public, max-age=0, s-maxage=31536000, stale-while-revalidate=86400
```

What each part does:

- **`public, max-age=0`** — the visitor's browser does not cache the HTML. If you change the layout, the next visit fetches fresh markup instead of showing a stale local copy.
- **`s-maxage=31536000`** — shared caches (the edge CDN) may hold the pre-rendered HTML for up to a year.
- **`stale-while-revalidate=86400`** — when a request arrives for a copy older than the window, the edge node still returns the cached page immediately, and triggers a non-blocking rebuild in the background. The visitor who triggered the rebuild never waits for it.

The trade-off is freshness: a visitor can receive a page up to the revalidation window old. Set the window to match the page — a marketing page tolerates a day, a page showing a price or a stock level does not. And note what this does *not* do: it does not make a cold, uncached, dynamic page fast. The first request after a deploy, or for a page nobody has visited, still pays for the full render.

## Lever 2: do not pay maximum compression cost per request

Brotli compresses better than Gzip, partly because it ships with a built-in dictionary of common web text. But compression level is a trade-off between size and CPU time, and that CPU time sits inside TTFB when compression happens per request.

The rule is simple: **compress once at build time, compress cheaply at request time.**

- **Static assets (build time):** use the highest level you like — Brotli 11, for example. The cost is paid once when you build, never by a visitor.
- **Dynamic responses (request time):** use a moderate level, around Brotli 4. Level 11 spends far more CPU building its compression tree for a small additional size saving, and every millisecond of that CPU time delays the first byte.

In a Next.js config that looks like this — compression handled by the platform at a sane default, not cranked to maximum in application code:

```javascript
// next.config.js — let the platform compress; do not set level 11 per request
module.exports = {
  compress: true,
};
```

If you are setting compression levels yourself, check whether the response is compressed per request or once at build time before choosing the level. That distinction matters more than the level itself.

## What not to conclude from TTFB

- **A single fast number proves nothing.** One 3ms reading from a warm edge cache next door is a measurement of a warm cache, not of your site. Report the distribution (median, p75, p95) from real-user data if you have it, or at minimum three curl runs from the same machine.
- **TTFB is not page speed.** A fast first byte followed by a 2 MB render-blocking bundle is still a slow page. TTFB is one input to Core Web Vitals (it feeds LCP), not a substitute for them.
- **Do not chase someone else's number.** A TTFB measured from a different city, a different network, or a different cache state is not comparable to yours. The comparison that matters is your site, measured the same way, before and after a change.

## Frequently asked questions

**Q: What is a good TTFB?**

A: Google's Web Vitals guidance treats under 800ms as good for the 75th percentile of real users, but the useful comparison is your own site before and after a change, measured the same way. A single global number is not a meaningful target — distance alone puts a floor under it.

**Q: Why does TTFB vary so much between runs?**

A: Because it includes DNS, TCP, TLS, server work, and transport. A cold cache, a cold serverless function, a DNS miss, or a longer route each add their own delay, so consecutive runs of the same URL can differ by hundreds of milliseconds.

**Q: Does stale-while-revalidate make content stale?**

A: It serves the cached copy instantly and refreshes it in the background, so a visitor can see content up to the revalidation window old. Set the window to match how fresh the page needs to be — a marketing page tolerates a day, a price page does not.

**Q: Should I use Brotli level 11?**

A: For files compressed once at build time, yes — the cost is paid once. For responses compressed on the fly per request, use a lower level (around 4): level 11 spends far more CPU per request for a small size saving, and that CPU time sits inside TTFB.
