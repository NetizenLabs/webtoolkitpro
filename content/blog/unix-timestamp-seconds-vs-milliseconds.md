---
title: "Unix Timestamp: Seconds vs Milliseconds (How to Tell and Convert)"
seoTitle: "Unix Timestamp Seconds vs Milliseconds: Convert & Check"
description: "Is your Unix timestamp in seconds or milliseconds? Count the digits: 10 means seconds, 13 means milliseconds. Conversion formulas for JavaScript, Python, SQL, and the JWT exp trap."
date: "2026-12-28"
lastUpdated: "2026-12-28"
category: "Developer Tools"
tags: ["Unix Time", "JavaScript", "APIs", "Dates"]
keywords: ["unix timestamp seconds vs milliseconds", "convert unix timestamp milliseconds to seconds", "is timestamp in seconds or milliseconds", "epoch time 10 digits 13 digits"]
readTime: "6 min read"
tldr: "A current Unix timestamp in seconds has 10 digits (for example 1767225600 = 2026-01-01 UTC); in milliseconds it has 13 digits (1767225600000). Divide milliseconds by 1000 to get seconds, multiply seconds by 1000 for JavaScript's Date. Mixing them up is the classic cause of dates in 1970 or the year 56000."
author: "Abu Sufyan"
faqs:
  - q: "How do I know if a Unix timestamp is in seconds or milliseconds?"
    a: "Count the digits. For dates in the current era, seconds since the epoch is a 10-digit number and milliseconds is 13 digits. Values around 1.7-1.8 billion are seconds; values around 1.7-1.8 trillion are milliseconds."
  - q: "How do I convert milliseconds to seconds?"
    a: "Divide by 1000. For example 1767225600000 milliseconds divided by 1000 is 1767225600 seconds, which is 2026-01-01T00:00:00Z. Use integer division if you need whole seconds."
  - q: "Why does JavaScript use milliseconds while Unix uses seconds?"
    a: "The Unix epoch convention counts seconds. JavaScript's Date and Date.now() count milliseconds, which gives sub-second precision for UI timing. APIs differ: JWT exp claims and most Unix tools use seconds, while JavaScript and Java commonly use milliseconds."
  - q: "What happens if I pass seconds where milliseconds are expected?"
    a: "The date lands in January 1970, because 1.7 billion milliseconds is only about 20 days after the epoch. The reverse mistake, milliseconds treated as seconds, lands tens of thousands of years in the future."
---

## Quick answer

| Unit | Example | Digits (current era) | Same instant |
| --- | --- | --- | --- |
| Seconds | `1767225600` | 10 | 2026-01-01T00:00:00Z |
| Milliseconds | `1767225600000` | 13 | 2026-01-01T00:00:00Z |
| Microseconds | `1767225600000000` | 16 | 2026-01-01T00:00:00Z |
| Nanoseconds | `1767225600000000000` | 19 | 2026-01-01T00:00:00Z |

The digit count is the fastest diagnostic there is. If a date renders as **January 1970**, you fed seconds to something expecting milliseconds. If it renders in a year with five digits, you did the reverse.

## Why both units exist

Unix time counts **seconds** since 1970-01-01T00:00:00Z. That is the convention in POSIX, most databases' epoch functions, HTTP date handling, and JWT claims (`exp`, `iat`, `nbf` are all in seconds).

JavaScript's `Date.now()` and `new Date().getTime()` count **milliseconds**, because the language was built for UI timing where sub-second precision matters. Java's `System.currentTimeMillis()` does the same. So the bug almost always appears at a boundary: a JavaScript frontend, a JWT, a database, and an API that each picked a different unit.

## Converting in code

### JavaScript

```javascript
const seconds = 1767225600;
const date = new Date(seconds * 1000);        // Date wants milliseconds
date.toISOString();                            // "2026-01-01T00:00:00.000Z"

const nowSeconds = Math.floor(Date.now() / 1000); // for APIs/JWT checks
```

### Python

```python
import datetime
datetime.datetime.fromtimestamp(1767225600, datetime.timezone.utc)
# datetime.datetime(2026, 1, 1, 0, 0, tzinfo=datetime.timezone.utc)

# Milliseconds from an API:
datetime.datetime.fromtimestamp(1767225600000 / 1000, datetime.timezone.utc)
```

### SQL

```sql
-- PostgreSQL: to_timestamp() takes seconds
SELECT to_timestamp(1767225600);
-- MySQL: FROM_UNIXTIME() takes seconds (fractional part = microseconds)
SELECT FROM_UNIXTIME(1767225600);
```

### Defensive normalisation

When an external API is inconsistent, normalise by magnitude — with a comment explaining why, because this heuristic deserves scrutiny in review:

```javascript
function toSeconds(ts) {
  // Current-era timestamps: 10 digits = seconds, 13 = milliseconds
  return ts > 1e12 ? Math.floor(ts / 1000) : ts;
}
```

Prefer fixing the contract (document the unit in the API, name fields `created_at_ms` or `exp` per spec) over scattering heuristics through the codebase.

## The JWT expiry trap

JWT `exp` is in **seconds**. Comparing it directly with `Date.now()` (milliseconds) makes every token look expired or immortal depending on the comparison direction:

```javascript
const isExpired = payload.exp * 1000 < Date.now(); // correct
const wrong = payload.exp < Date.now();            // always true: always "expired"
```

This exact bug is covered in [decode JWT without a library](/blog/decode-jwt-without-library/) and [JWT token expiry errors in Node.js](/blog/jwt-token-expiry-error-nodejs/). Inspect a token's claims locally with the [JWT Decoder & Generator](/tools/jwt-decoder-generator/).

## Other places the units collide

- **UUID v7** embeds a 48-bit **millisecond** timestamp — that is what makes it time-ordered. See [UUID v7 as a database primary key](/blog/uuid-v7-database-primary-key-generator/).
- **Cron and logs:** system logs and `date +%s` print seconds; browser performance APIs (`performance.now()`) are milliseconds relative to page load, not the epoch.
- **Negative and pre-1970 values:** timestamps before the epoch are negative in both units; digit counting only works for the current era, so check the sign and magnitude together for historical dates.
- **2038:** signed 32-bit seconds overflow on 2038-01-19. Millisecond values overflowed 32 bits long ago, which is why they are always 64-bit in practice.

## Convert it now

Paste any value into the [Timestamp Converter](/tools/timestamp-converter/) to see it interpreted in both units with the UTC and local date, and use the [Cron Generator](/tools/cron-generator/) when the question is not "what time is this" but "when does this job run next".

## Frequently asked questions

### Is 1700000000 seconds or milliseconds?
Seconds: it is 2023-11-14T22:13:20Z. As milliseconds it would be 1970-01-20, which is the giveaway that a 10-digit value in a modern system is seconds.

### How do I get the current Unix timestamp in seconds in JavaScript?
`Math.floor(Date.now() / 1000)`. `Date.now()` returns milliseconds, so divide by 1000 and floor to drop the fractional part.

## Reference values to sanity-check against

Keep these known pairs next to your code when debugging — if your conversion does not reproduce them, the unit or the timezone is wrong:

| Timestamp (seconds) | UTC date |
| --- | --- |
| `0` | 1970-01-01T00:00:00Z (the epoch) |
| `1000000000` | 2001-09-09T01:46:40Z |
| `1700000000` | 2023-11-14T22:13:20Z |
| `1735689600` | 2025-01-01T00:00:00Z |
| `1767225600` | 2026-01-01T00:00:00Z |
| `2147483647` | 2038-01-19T03:14:07Z (signed 32-bit maximum) |

Timezone is the second classic confusion: a Unix timestamp is always UTC-based and has no timezone of its own. `1767225600` is midnight UTC on 2026-01-01, which is still 2025-12-31 in New York and already morning in Lahore. Convert to a local date only at display time, and store/transport the raw epoch value so every client renders its own local time correctly.
