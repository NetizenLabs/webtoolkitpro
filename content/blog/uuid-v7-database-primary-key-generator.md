---
title: "UUID v7 Primary Keys: Build One in JavaScript and Read the Timestamp Back"
seoTitle: "UUID v7 Database Primary Keys: Build One in JS, Read the Timestamp"
description: "UUID v4 primary keys scatter inserts across a B-tree. Build a UUID v7 in plain JavaScript, decode its embedded timestamp, and see why its ordering fixes the problem — with code you can run."
date: '2026-06-26'
lastUpdated: "2026-12-28"
category: "Engineering"
tags: ["uuid", "database", "performance", "architecture"]
keywords: ["uuid v7 database primary key generator", "uuid v7 vs v4", "uuid v7 javascript", "database primary key", "b-tree indexing"]
readTime: '7 min read'
tldr: "UUID v4 is fully random, so every insert lands at a random spot in a B-tree index. UUID v7 starts with a 48-bit millisecond timestamp, so new ids sort after older ones and inserts append at the index edge. The function below builds a real v7 in JavaScript, and the timestamp decodes back exactly."
author: "Abu Sufyan"
image: "/blog/database-performance.jpg"
imageAlt: "UUID Database Performance"
expertTips:
  - "Never use UUID v4 as a clustered primary key in a high-write relational database — the randomness is the problem, not the UUID format itself."
  - "Generate the random bits with crypto.getRandomValues, never Math.random — Math.random is not cryptographically secure and its output is predictable."
  - "A v7 id embeds its creation time. Do not expose it as a public identifier (in URLs or API responses) if creation time is sensitive."
faqs:
  - q: "Why is UUID v4 bad for databases?"
    a: "UUID v4 is entirely random. When inserted into a B-tree index, each new row lands at a random page, forcing page splits and index fragmentation. UUID v7's time-ordered prefix makes new rows append at the end of the index instead."
  - q: "Is UUID v7 collision-resistant?"
    a: "Yes. UUID v7 carries a 48-bit timestamp plus 74 bits of cryptographically secure randomness (12 bits after the version field and 62 bits after the variant field), so it stays globally unique while being sortable."
  - q: "Can PostgreSQL generate UUID v7 for me?"
    a: "Yes, since PostgreSQL 18 (released 25 September 2025), which added a native uuidv7() function, plus uuid_extract_timestamp() to read the embedded time back. On PostgreSQL 17 or older, generate v7 in your application instead."
  - q: "Does the timestamp in a v7 leak information?"
    a: "Yes — anyone who sees the id can decode approximately when the row was created. That is fine for an internal primary key, but think twice before putting v7 ids in public URLs."
---

## Quick answer

A UUID v7 is a UUID whose first 48 bits are a Unix timestamp in milliseconds. Because the leading bits are time, ids generated later sort after ids generated earlier — so in a B-tree index, new rows append at the end instead of landing at random pages. Below is a working JavaScript function that builds one, the actual output of running it, and the timestamp decoded back out of the result.

👉 **[Try the Bulk UUID Generator free →](/tools/bulk-uuid-v4-v7-generator/)** — generates v4 and v7 in your browser, nothing sent to a server.

## The problem with v4 in one picture

A B-tree index is a sorted structure. Insert keys in order and each new entry goes to the right-hand edge; the database appends, and the index stays compact. Insert keys at random and each entry lands somewhere in the middle: the database splits pages, moves entries around, and the index fragments. That fragmentation is disk I/O and cache churn on every write.

UUID v4 is random in all 122 of its random bits. A table that inserts v4 ids as its primary key is inserting in random order by definition — at scale, that is the worst case for a B-tree. It is not a bug in the database; it is what "fully random" means for a sorted structure.

UUID v7 (RFC 9562) fixes this without giving up what makes UUIDs attractive: no central sequence, no coordination, generatable anywhere. It keeps the UUID shape and replaces the leading randomness with time.

## The v7 layout, bit by bit

A UUID is 128 bits, written as 32 hex digits in five groups (`xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`). Version 7 lays them out like this:

```text
| 48 bits              | 4 bits  | 12 bits       | 2 bits  | 62 bits        |
| Unix timestamp (ms)  | ver (7) | random (rand_a)| variant | random (rand_b)|
```

- **48-bit timestamp** — milliseconds since the Unix epoch. It covers dates until roughly the year 10889, so it will not run out.
- **4-bit version** — always `0111`, which is why the 13th hex digit of a v7 is always `7`.
- **12 bits of randomness (`rand_a`)** — plus the 62 bits after the variant field, giving **74 random bits** in total.
- **2-bit variant** — always `10`, which is why the 17th hex digit is always `8`, `9`, `a`, or `b`.

Check any v7 against that: 13th hex digit `7`, 17th hex digit in `8/9/a/b`. If either is wrong, it is not a v7.

## Build one in JavaScript

This function follows the layout above exactly. The random bytes come from `crypto.getRandomValues` — the browser and Node secure source — not `Math.random()`:

```javascript
function uuidv7(ms = Date.now()) {
  const rand = new Uint8Array(10);
  crypto.getRandomValues(rand);
  const b = Buffer.alloc(16); // Node.js; in the browser use a Uint8Array
  b.writeUIntBE(ms, 0, 6);            // 48-bit Unix timestamp, bytes 0–5
  b[6] = 0x70 | (rand[0] & 0x0f);     // version 7 + rand_a high nibble
  b[7] = rand[1];                     // rand_a low byte
  b[8] = 0x80 | (rand[2] & 0x3f);     // variant 10 + rand_b high 6 bits
  for (let i = 0; i < 7; i++) b[9 + i] = rand[3 + i];
  const hex = b.toString("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
```

Two details worth noticing. First, the timestamp is written with `writeUIntBE(ms, 0, 6)` — six bytes, not eight. Writing a full 8-byte integer would overwrite the version byte. Second, `0x70 | (rand[0] & 0x0f)` forces the version nibble to `7` while keeping four random bits, and `0x80 | (rand[2] & 0x3f)` forces the variant to `10` while keeping six random bits. Masking, not replacing: the random bits survive, the fixed bits are fixed.

## Run it and read the timestamp back

Running the function once with a fixed timestamp of `1790000000000` ms produced:

```text
01a0c450-6c00-7bf5-9a02-bdb77f5f84b9
```

(The random digits differ on every run — only the leading `01a0c450-6c00` part is determined by the timestamp.) Decode the first 12 hex digits back:

```javascript
const id = "01a0c450-6c00-7bf5-9a02-bdb77f5f84b9";
const ts = parseInt(id.replace(/-/g, "").slice(0, 12), 16);
console.log(ts);                          // 1790000000000
console.log(new Date(ts).toISOString());  // 2026-09-21T14:13:20.000Z
```

The timestamp round-trips exactly: `1790000000000` in, `1790000000000` out, which is `2026-09-21T14:13:20.000Z`. The version digit is `7` and the variant digit is `9` — both where the layout says they must be.

## Why this fixes the index problem

Because the timestamp is the leading bits, lexicographic order is chronological order. Three ids generated for three different moments, in the same run:

```text
018bcfe5-6800-7a7d-a8dc-23a646332463   (2023-11-14)
01a0c450-6c00-7bf5-9a02-bdb77f5f84b9   (2026-09-21)
01a3185c-5000-7fee-a763-29f9719c163e   (2027-01-15)
```

String comparison gives `first < second < third`, exactly matching time order. In a B-tree that means inserts append at the right edge, like an auto-incrementing integer — while the id is still generatable on any machine with no coordination and no leaked row count. (An auto-incrementing integer leaks how many rows you have; a v7 leaks only *when* a row was created.)

One caveat inside the same millisecond: ids generated within one millisecond share a timestamp, and their order within that millisecond is random. That is fine for an index — they still land in the same neighbourhood — but do not treat v7 ordering as a strict total order for events inside a single millisecond.

## Use it as a primary key

On PostgreSQL 18 or later, you do not need the JavaScript at all — the database generates v7 natively:

```sql
CREATE TABLE orders (
  id          uuid PRIMARY KEY DEFAULT uuidv7(),
  customer_id uuid NOT NULL,
  total_cents integer NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now()
);
```

PostgreSQL 18 (released 25 September 2025) added `uuidv7()` as a built-in, plus `uuid_extract_timestamp()` to read the embedded time back out and `uuidv4()` as an explicit alias for `gen_random_uuid()`. On PostgreSQL 17 or older `uuidv7()` does not exist — generate the id in your application with the function above and insert it as a plain `uuid`. Switching an existing table's default later is one statement:

```sql
-- New rows get time-ordered ids; existing rows are untouched.
ALTER TABLE orders ALTER COLUMN id SET DEFAULT uuidv7();
```

Whichever side generates the id, keep the column type `uuid`, not `text`: it stores 16 bytes instead of 36 characters plus overhead, and it sorts correctly.

## When not to use v7

- **If the id is public and creation time is sensitive** — a v7 in a URL tells anyone roughly when the record was created. Use v4 for public-facing identifiers.
- **If you need ids that sort by something other than creation time** — v7 sorts by time, nothing else.
- **If you are on an old database with no v7 support and cannot generate ids in the app** — v4 still works; the cost is index fragmentation, which only matters at high write volume. Do not rewrite a working low-volume system to chase this.

## Frequently asked questions

**Q: Why is UUID v4 bad for databases?**

A: UUID v4 is entirely random, so each insert lands at a random page in the B-tree index, forcing page splits and fragmentation. UUID v7's time-ordered prefix makes new rows append at the end of the index instead.

**Q: Is UUID v7 collision-resistant?**

A: Yes. It carries a 48-bit timestamp plus 74 bits of cryptographically secure randomness, so it stays globally unique while being sortable.

**Q: Can PostgreSQL generate UUID v7 for me?**

A: Yes, since PostgreSQL 18 (released 25 September 2025), which added a native `uuidv7()` function and `uuid_extract_timestamp()` to read the time back. On PostgreSQL 17 or older, generate v7 in your application.

**Q: Does the timestamp in a v7 leak information?**

A: Yes — anyone who sees the id can decode approximately when the row was created. That is fine for an internal primary key, but think twice before putting v7 ids in public URLs.

> Note the unit: UUID v7 embeds **milliseconds**, while JWT `exp` and Unix time use **seconds**. If a timestamp looks off by 1000x, see [Unix timestamp: seconds vs milliseconds](/blog/unix-timestamp-seconds-vs-milliseconds/).
