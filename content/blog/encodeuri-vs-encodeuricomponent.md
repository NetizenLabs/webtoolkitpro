---
title: "encodeURI vs encodeURIComponent: Which One Should You Use?"
seoTitle: "encodeURI vs encodeURIComponent: Difference & Examples"
description: "encodeURI encodes a whole URL and leaves ? & = intact; encodeURIComponent encodes one value and escapes them. Worked examples, the + trap, and when to use URLSearchParams instead."
date: "2026-12-28"
lastUpdated: "2026-12-28"
category: "Developer Tools"
tags: ["JavaScript", "URL Encoding", "Web APIs"]
keywords: ["encodeuri vs encodeuricomponent", "difference between encodeuri and encodeuricomponent", "when to use encodeuricomponent", "javascript url encode query parameter"]
readTime: "6 min read"
tldr: "Use encodeURIComponent for a single value you are inserting into a URL (a query parameter, a path segment). Use encodeURI only for a complete URL that is already assembled. Using encodeURI on a value leaves & and = untouched, which silently splits your parameter into extra parameters."
author: "Abu Sufyan"
faqs:
  - q: "What is the difference between encodeURI and encodeURIComponent?"
    a: "encodeURI is meant for a complete URL, so it leaves URL structure characters such as / ? & = # and : untouched. encodeURIComponent is meant for one component of a URL, so it percent-encodes those characters too. Encode values with encodeURIComponent; only run encodeURI over an already-assembled URL."
  - q: "Why does my query parameter break when it contains & or =?"
    a: "Because & separates parameters and = separates a name from its value. If the value itself contains them unencoded, the server parses extra parameters. encodeURIComponent turns & into %26 and = into %3D so the value stays one parameter."
  - q: "Does encodeURIComponent encode spaces as + or %20?"
    a: "It encodes spaces as %20. The + for space convention comes from application/x-www-form-urlencoded form encoding, which is what URLSearchParams produces. Both are understood in query strings, but %20 is the only correct form in a path segment."
  - q: "Which characters does encodeURIComponent leave unescaped?"
    a: "Letters, digits, and - _ . ! ~ * ' ( ). Everything else, including / ? & = # + and space, is percent-encoded. If a strict RFC 3986 encoder is required, additionally encode ! ' ( ) *."
---

## Quick answer

- **Encoding one value** (a search term, an ID, a redirect target) before putting it into a URL → `encodeURIComponent(value)`.
- **Encoding a whole, already-assembled URL** that may contain spaces or non-ASCII characters → `encodeURI(url)`.

Mixing them up is a classic silent bug: the URL still looks valid, but the server receives different parameters than you sent.

## The same input through both functions

Take a value a user typed into a search box:

```javascript
const value = "a+b=c&d";
encodeURI(value);          // "a+b=c&d"        — unchanged!
encodeURIComponent(value); // "a%2Bb%3Dc%26d"  — safe as one parameter
```

If that value goes into `https://example.com/search?q=${value}` unencoded, the server sees `q=a+b` plus a second parameter `c` with value `d` — and `+` in a query string is decoded as a space, so the search term becomes `a b`. Nothing throws; the data is just wrong.

Now the opposite case, a complete URL:

```javascript
const url = "https://example.com/search?q=hello world&lang=en#top";
encodeURI(url);
// "https://example.com/search?q=hello%20world&lang=en#top"  — structure preserved
encodeURIComponent(url);
// "https%3A%2F%2Fexample.com%2Fsearch%3Fq%3Dhello%20world%26lang%3Den%23top"
// — correct only if this whole URL is itself a parameter value
```

That second form is exactly what you want for a `redirect=` or `returnUrl=` parameter, where the entire URL is one value inside another URL.

## Which characters each function leaves alone

| Character | `encodeURI` | `encodeURIComponent` |
| --- | --- | --- |
| `A-Z a-z 0-9` | kept | kept |
| `- _ . ! ~ * ' ( )` | kept | kept |
| `/ ? & = #` | kept | encoded |
| `: ; @ $ , +` | kept | encoded |
| space | `%20` | `%20` |
| Non-ASCII (é, 🌍) | UTF-8 percent-encoded | UTF-8 percent-encoded |

The rule behind the table: `encodeURI` assumes the string is already a URL, so it must not destroy the characters that give the URL its structure. `encodeURIComponent` assumes the string is data, so every structural character in it is escaped.

## Worked examples

### Building a query string by hand

```javascript
const q = "rock & roll";
const url = `https://example.com/search?q=${encodeURIComponent(q)}`;
// https://example.com/search?q=rock%20%26%20roll
```

### A path segment (slug, filename, ID)

```javascript
const file = "my report #2.pdf";
const url = `https://example.com/files/${encodeURIComponent(file)}`;
// https://example.com/files/my%20report%20%232.pdf
```

Here `encodeURI` would leave `#` intact and everything after it would become a fragment that never reaches the server.

### Prefer URLSearchParams for query strings

When you have several parameters, let the platform build the string:

```javascript
const params = new URLSearchParams({ q: "hello world", lang: "en" });
params.toString(); // "q=hello+world&lang=en"
```

Note the `+` for space: that is `application/x-www-form-urlencoded` encoding, correct in query strings and form bodies, but **not** in path segments, where `+` is a literal plus sign. For paths, stick to `encodeURIComponent`.

## Edge cases

- **Lone surrogates throw.** `encodeURIComponent("\uD800")` throws `URIError: URI malformed`, because the string is not valid Unicode. Sanitise untrusted input (for example from a truncated emoji) before encoding, or catch the error.
- **`!'()*` stay unescaped** in `encodeURIComponent`, unlike strict RFC 3986 encoders in some other languages. It rarely matters, but if a signature is computed over the encoded string (as in OAuth 1.0), encode those five characters additionally.
- **Decoding:** pair `encodeURIComponent` with `decodeURIComponent`, and `encodeURI` with `decodeURI`. Decoding a component with `decodeURI` leaves `%26` as-is, which is correct for a whole URL but wrong for a value.
- **Double encoding:** encoding an already-encoded value turns `%20` into `%2520`. Encode once, at the point where the value enters the URL.

## Try it

Paste a value or a full URL into the [URL Encoder](/tools/url-encoder/) to see both encodings side by side, break a URL into its parts with the [URL Parser](/tools/url-parser/), and generate clean path segments with the [URL Slug Generator](/tools/slug-generator/). Related reading: [URL slug SEO best practices](/blog/url-slug-seo-best-practices/) and [what Base64 encoding is](/blog/what-is-base64-encoding/) — including why standard Base64 needs the URL-safe variant inside URLs.

## Frequently asked questions

### Should I use encodeURI or encodeURIComponent for a redirect parameter?
`encodeURIComponent`, because the redirect target is a single value inside the outer URL. Its `?`, `&` and `#` must be encoded or they will be parsed as part of the outer URL.

### Why is + sometimes a space and sometimes a plus?
In query strings and form bodies (`application/x-www-form-urlencoded`), `+` means space. In path segments it is a literal plus. `encodeURIComponent` avoids the ambiguity by encoding a real plus as `%2B` and a space as `%20`.

## Decision flowchart

Ask one question: **does this string already contain URL structure I want to keep?**

1. It is a complete URL with scheme, path and query already assembled, and only spaces/non-ASCII need fixing → `encodeURI`.
2. It is a single value (user input, an ID, a filename, a nested URL) being placed inside a URL → `encodeURIComponent`.
3. It is a set of name/value pairs for a query string → `URLSearchParams`, which encodes names and values for you.
4. It is already encoded and you are not sure → decode first, then encode once. Encoding twice is how `%2520` ends up in production URLs.

A quick self-test for code review: search the codebase for template literals building URLs (`` `?q=${` ``) and check every interpolation is wrapped in `encodeURIComponent` or built through `URLSearchParams`. Unwrapped interpolation of user input is both a correctness bug and, when the value can contain `&admin=true`, a parameter-injection hole.
