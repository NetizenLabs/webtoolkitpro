---
title: "API Latency: Why the Mean Lies — Mean vs p95 on One Worked Sample"
seoTitle: "API Latency: Mean vs p95 Explained With a Worked Example"
description: "A 20-value latency sample where the mean says 104ms and the p95 says 162ms: how to compute mean, median, p95 and p99, why averages hide the slowest users, and the sequential-vs-parallel fix with measured timings."
date: '2026-05-15'
lastUpdated: '2026-12-10'
category: "Research"
tags: ["API", "Performance", "Latency"]
keywords: ["api latency", "p95 vs mean latency", "api latency percentiles", "parallel api calls", "latency measurement"]
readTime: '7 min read'
tldr: "On a 20-value sample of API response times, the mean is 104.2ms but the p95 is 162.2ms and the p99 is 682.0ms — the average hides the slowest users. Monitor p95/p99, not the mean, and run independent calls in parallel: a measured sequential chain of 50+80+60ms took 192ms, the same calls in parallel took 80ms."
author: "Abu Sufyan"
image: "/blog/cat-research.png"
imageAlt: "A graph showing response times across a latency sample"
expertTips:
  - "Never rely on average (mean) latency in your dashboards. Monitor p95 and p99 — they represent the experience of your slowest users, who are the ones who leave."
  - "Run independent downstream calls in parallel. Sequential calls add their latencies; parallel calls cost only the slowest one."
  - "When you quote a percentile, say which method computed it — different tools interpolate differently, and p95 can move by tens of milliseconds between methods."
faqs:
  - q: "What is the difference between mean latency and p95 latency?"
    a: "The mean is the arithmetic average of all requests; p95 is the value below which 95% of requests fall. On a skewed sample the two diverge sharply — in the worked example below the mean is 104.2ms while the p95 is 162.2ms, because one 812ms outlier pulls the mean up while most requests are far faster."
  - q: "Why do microservice fan-outs amplify API latency?"
    a: "One request triggers several downstream calls. If they run sequentially, their latencies add up: 50ms + 80ms + 60ms is 190ms. Run them in parallel and the total is the slowest single call, about 80ms."
  - q: "What network lifecycle stages make up Time to First Byte (TTFB)?"
    a: "TTFB is the sum of DNS lookup, TCP handshake, TLS negotiation, server processing time, and network transport. Each stage can dominate on a different request, which is why a single average hides the real problem."
---

## Quick answer

Averages hide slow requests. Take a sample of 20 API response times: the mean is 104.2ms, the median is 62ms, the p95 is 162.2ms and the p99 is 682.0ms. Those four numbers describe four different realities, and the mean is the least useful of them. This post works through that sample in full — every value printed, every number computed in front of you — then shows the one fix that reliably cuts latency: run independent calls in parallel instead of in sequence, with timings measured on a real run.

👉 **[Try the API Latency Calculator free →](/tools/api-latency-calculator/)** — estimate the cost of latency on your own traffic, locally in your browser.

## The worked sample

Here is the full sample — 20 API response times in milliseconds, already sorted. It is an **illustrative example set** constructed for this post, not a measurement of any real system; what matters is the arithmetic, which you can reproduce exactly:

```text
42, 45, 47, 48, 51, 52, 53, 55, 58, 61,
63, 66, 71, 74, 79, 84, 91, 103, 128, 812
```

Nineteen of the twenty requests are between 42ms and 128ms. One is 812ms. That single value is the whole lesson.

Computed in Python (percentiles by linear interpolation — the same method NumPy uses by default, so state your method when you quote a percentile, because tools differ):

```python
import statistics
sample = [42, 45, 47, 48, 51, 52, 53, 55, 58, 61,
          63, 66, 71, 74, 79, 84, 91, 103, 128, 812]

mean   = statistics.mean(sample)     # 104.2
median = statistics.median(sample)   # 62.0

def percentile(data, q):
    s = sorted(data)
    i = (len(s) - 1) * q / 100
    lo, hi = int(i), min(int(i) + 1, len(s) - 1)
    return s[lo] + (s[hi] - s[lo]) * (i - lo)

p95 = percentile(sample, 95)         # 162.2
p99 = percentile(sample, 99)         # 682.0
```

Results:

| Metric | Value | What it means |
| :--- | :--- | :--- |
| **Mean** | 104.2ms | Pulled up by the single 812ms outlier; no actual request took 104ms |
| **Median (p50)** | 62.0ms | Half your users wait 62ms or less — the typical experience |
| **p95** | 162.2ms | 5% of requests — 1 in 20 — are slower than this |
| **p99** | 682.0ms | 1% of requests approach the 812ms outlier |
| **Max** | 812ms | The worst request in the sample |

If your dashboard shows only the mean, you see "104ms" and conclude everything is fine — while 1 in 20 users waits over 160ms and 1 in 100 waits nearly 700ms. The mean answers "how fast is the system on average"; p95 and p99 answer "how slow is it for the users who are having a bad time". The second question is the one that decides whether people stay.

## Why the tail exists

Slow requests are rarely slow for the same reason as fast ones. The usual suspects, in the order I check them:

- **Garbage collection pauses and cold starts.** A serverless function that has not run recently pays a startup cost; a runtime doing a major GC pause stalls everything in flight. Both show up as rare, very slow requests — exactly the tail.
- **Synchronous fan-out.** One request triggers Auth, then ProductDB, then Inventory, one after another. Each is fast alone; together they add up.
- **A new DNS resolution at the worst moment.** Resolving a third-party domain mid-flow (an analytics endpoint, a payment provider) adds a lookup the user feels. `<link rel="preconnect">` for domains you know you will call removes it from the critical path.
- **Retry storms and queueing.** Under load, requests wait behind other requests. Queueing delay is invisible in server-side "processing time" metrics and shows up only in end-to-end latency — another reason to measure from the client side.

## The fix that actually moves the number: parallelise

Fan-out is the most common fixable cause, and it is measurable in a few lines. Three downstream calls taking 50ms, 80ms, and 60ms:

```javascript
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fetchAuth      = () => sleep(50).then(() => "auth");
const fetchProduct   = () => sleep(80).then(() => "product");
const fetchInventory = () => sleep(60).then(() => "inventory");

// Sequential: each call waits for the previous one.
await fetchAuth(); await fetchProduct(); await fetchInventory();

// Parallel: all three start at once.
await Promise.all([fetchAuth(), fetchProduct(), fetchInventory()]);
```

Actual output of running both versions (Node, 2026-12-10):

```text
sequential: 192 ms (expected ~190)
parallel:    80 ms (expected ~80)
```

Sequential costs the **sum** — 50 + 80 + 60 = 190ms, measured 192ms. Parallel costs the **slowest single call** — 80ms, measured exactly 80ms. That is a 58% cut from reordering three lines, with no infrastructure change. The rule is simple: if call B does not need call A's result, do not wait for A before starting B. The exception is also simple: if B genuinely depends on A's response, it must wait — parallelising dependent calls is a bug, not an optimisation.

## Anatomy of one request

To locate a bottleneck, know what TTFB is made of. Every request pays some or all of these stages, in order:

```text
[DNS Lookup] ──> [TCP Handshake] ──> [TLS Negotiation] ──> [Server Processing] ──> [Transport]
```

1. **DNS resolution** — mapping the hostname to an IP. Usually 2–150ms depending on cache state; a cold lookup for a new domain is the expensive case.
2. **TCP handshake** — `SYN`, `SYN-ACK`, `ACK`: one round trip before any data moves.
3. **TLS negotiation** — the encryption handshake: one to two round trips, reducible with session resumption.
4. **Server processing** — your code, your queries, your downstream calls. This is where the fan-out above lives.
5. **Network transport** — the packets' travel time, bounded by distance and the speed of light in fibre (about 200,000 km/s — a 15,000 km round trip cannot beat ~150ms no matter how fast your server is).

Measure these separately instead of guessing which one dominates. `curl -w` with `time_namelookup`, `time_connect`, `time_appconnect`, `time_starttransfer` splits a single request into exactly these stages — see the TTFB post for a worked example.

## What to do on Monday

1. **Add p95 and p99 to every latency dashboard you own.** Keep the mean if you like it; stop making decisions from it alone.
2. **Find your slowest 5% and read five of those requests end to end.** The tail usually has one or two causes, and they are rarely the ones the average suggests.
3. **Audit one fan-out.** Pick your most-called endpoint, list its downstream calls, and check which ones run sequentially without depending on each other. The parallel fix above is the highest-return latency change most codebases have sitting in them.
4. **Say which percentile method you use.** Linear interpolation, nearest-rank, and other methods disagree on small samples. A p95 without a method is a number without a meaning.

## Frequently asked questions

**Q: What is the difference between mean latency and p95 latency?**

A: The mean is the arithmetic average of all requests; p95 is the value below which 95% of requests fall. On a skewed sample the two diverge sharply — in the worked example above the mean is 104.2ms while the p95 is 162.2ms, because one 812ms outlier pulls the mean up while most requests are far faster.

**Q: Why do microservice fan-outs amplify API latency?**

A: One request triggers several downstream calls. If they run sequentially, their latencies add up: 50ms + 80ms + 60ms is 190ms. Run them in parallel and the total is the slowest single call, about 80ms.

**Q: What network lifecycle stages make up Time to First Byte (TTFB)?**

A: TTFB is the sum of DNS lookup, TCP handshake, TLS negotiation, server processing time, and network transport. Each stage can dominate on a different request, which is why a single average hides the real problem.
