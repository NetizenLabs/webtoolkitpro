---
title: "Decode a JWT in Your Browser Console: A Worked Example With a Real Token"
seoTitle: "Decode a JWT Offline in the Browser Console | Worked Example"
description: "Decode a real JWT in your browser console without sending it to any server: the exact snippet, the actual decoded output, how to check expiry, and how to prove a decoder tool is really offline."
date: '2026-06-26'
lastUpdated: "2026-12-28"
category: "Security"
tags: ["jwt", "security", "offline"]
keywords: ["jwt decode without sending to server", "jwt decoder offline browser", "decode jwt browser console", "verify jwt locally"]
readTime: '6 min read'
tldr: "A JWT is Base64URL-encoded, not encrypted — anyone holding the token can read it. Decode it in your own browser console with a short snippet and the token never leaves your machine. Decoding is not verifying: it tells you what the token claims, not whether the signature is valid."
author: "Abu Sufyan"
image: "/blog/jwt-security.jpg"
imageAlt: "Secure JWT Decoding"
expertTips:
  - "Never paste a production token into a decoder you have not proven offline — turn off Wi-Fi first and watch the Network tab."
  - "Decoding is not verifying. A decoded payload tells you what the token claims; only a signature check with the right key tells you whether to trust it."
  - "Check the exp claim in seconds, not milliseconds — multiplying wrongly by 1,000 is the most common expiry-check bug."
faqs:
  - q: "Can a website steal my JWT if I decode it online?"
    a: "Yes. Once you paste a JWT into a text box, the site can send that token to its own backend before showing you the decoded result. A live session token is a credential — treat it like a password."
  - q: "How can I verify a JWT decoder is truly offline?"
    a: "Turn off your Wi-Fi (or use DevTools to go offline), open the Network tab, then paste the token. If no requests fire and the decoded output still appears, the decoding happened locally."
  - q: "Does decoding a JWT verify its signature?"
    a: "No. Decoding only unpacks the Base64URL segments. Verification means recomputing the signature with the secret or public key and comparing it — a separate step that a decoder alone does not do."
  - q: "What if my token has no exp claim?"
    a: "Then it never expires by its own contents, and any system accepting it should be relying on something else (short-lived sessions, revocation, rotation) to limit its lifetime. Treat a token without exp as suspicious in production."
---

## Quick answer

A JWT has three dot-separated parts — header, payload, signature — and the first two are just Base64URL-encoded JSON. You can decode them in your own browser console in under a minute, with a snippet you can read in full, and the token never leaves your machine. The worked example below uses a public, long-expired example token, so you can run it yourself and compare your output character for character.

👉 **[Try the JWT Decoder free →](/tools/jwt-decoder-generator/)** — decodes in your browser, nothing sent to a server.

## Why pasting a token into a random decoder is a real risk

JSON Web Tokens are the standard way web apps carry session state, and developers routinely paste live production tokens into generic online decoders to inspect an `exp` or `sub` claim. The problem is what that paste actually does: the token is a live credential. Whoever holds it can present it as you until it expires.

When you paste a valid production token into a third-party site, you have transmitted that credential to an unknown server. If the site logs payloads, if its analytics captures form input, or if it is breached later, your session is compromised — and unlike a password, you cannot simply "change" a token that is already out there; you have to revoke it or wait for it to expire. The safe default is simple: decode locally, in your own browser, with code you can inspect.

## The token we will decode

This is the public example token from the JWT specification's own documentation — it is expired, carries no real credentials, and is safe to print in full:

```text
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
```

Split on the dots and you get the three parts:

1. **Header** — `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9`
2. **Payload** — `eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ`
3. **Signature** — `SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c`

Notice the `-` and `_` characters in the signature: this is Base64**URL** encoding, not plain Base64. Plain Base64 uses `+` and `/`, which are not safe in URLs; Base64URL swaps them for `-` and `_` and drops the `=` padding. Any decoder that forgets that swap will fail on real tokens.

## Step 1: decode it in the console

Open DevTools (F12), go to the Console tab, and paste this. It is the whole decoder — read it before you run it:

```javascript
function base64UrlDecode(segment) {
  let s = segment.replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4) s += "="; // restore the padding Base64URL drops
  const binary = atob(s);
  // atob() returns a binary string; percent-encode it so multi-byte
  // UTF-8 characters (accents, emoji) survive the decode.
  const percent = binary.split("").map(c =>
    "%" + c.charCodeAt(0).toString(16).padStart(2, "0")
  ).join("");
  return decodeURIComponent(percent);
}

function decodeJwt(token) {
  const parts = token.split(".");
  if (parts.length !== 3) {
    throw new Error("not a JWT: expected 3 dot-separated parts, got " + parts.length);
  }
  return {
    header: JSON.parse(base64UrlDecode(parts[0])),
    payload: JSON.parse(base64UrlDecode(parts[1])),
  };
}

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";
console.log(decodeJwt(token));
```

Actual output when this was run on 2026-12-10:

```json
{"header":{"alg":"HS256","typ":"JWT"},"payload":{"sub":"1234567890","name":"John Doe","iat":1516239022}}
```

That is the entire content of the token: it was signed with HMAC-SHA256, belongs to subject `1234567890`, and was issued at Unix time `1516239022`.

## Step 2: check whether it is expired

JWT timestamps are in **seconds** since the Unix epoch, not milliseconds. Convert and compare:

```javascript
const { payload } = decodeJwt(token);
console.log(new Date(payload.iat * 1000).toISOString());
// 2018-01-18T01:30:22.000Z

if (payload.exp) {
  console.log("expires:", new Date(payload.exp * 1000).toISOString());
  console.log("expired:", payload.exp * 1000 < Date.now());
} else {
  console.log("no exp claim — this token never expires on its own");
}
```

Output for this token:

```text
2018-01-18T01:30:22.000Z
no exp claim — this token never expires on its own
```

Two things to take away. First, this example token was issued in January 2018 and has no `exp` claim at all — it is a documentation example, not a production pattern. Second, the `* 1000` matters: `new Date(1516239022)` without it would give you a date in January 1970 and a wrong conclusion. If your expiry check says a token issued yesterday expired in 1970, you forgot the conversion.

## Step 3: the multi-byte trap

`atob()` decodes Base64 into a binary string of single-byte characters. If the payload contains a multi-byte UTF-8 character — an accented name, an emoji — calling `atob()` and reading the result directly produces mojibake or throws. That is why the snippet above percent-encodes the binary string and runs it through `decodeURIComponent()`.

Proof, using a token built with a UTF-8 name (`José García 🎉`, issued 2026-09-21):

```text
{"header":{"alg":"none","typ":"JWT"},"payload":{"sub":"42","name":"José García 🎉","iat":1790000000}}
```

The name round-trips intact. If your decoder mangles names with accents, it is skipping this step.

## Step 4: prove a decoder tool is really offline

The console snippet above is offline by construction — `atob()` is a browser API, no network involved. To check a *tool* (including ours) the same way:

1. Open the tool and open DevTools → Network tab.
2. Turn off your Wi-Fi, or in DevTools press Ctrl+Shift+P and run "Go offline".
3. Paste a token. If the decoded output appears and the Network tab shows **zero requests**, the decoding is genuinely local.
4. If anything fires — an analytics ping, a POST, a fetch — the tool is not fully client-side, whatever its landing page claims.

## What decoding does not do

Decoding tells you what the token **claims**. It does not tell you whether to trust it. The signature (the third segment) exists so the issuer can prove the header and payload were not tampered with. Checking it means recomputing the HMAC with the secret (for HS256) or verifying against the issuer's public key (for RS256/ES256) — a separate step, and one you should never do by handing your secret to a website either.

Practical rules that follow from all of the above:

- **Decode locally.** Console snippet above, or a client-side decoder you have proven offline with the Network-tab test.
- **Never paste a production token into a site you have not vetted.** A live token is a live session.
- **Read `exp` before you debug anything else.** Most "my token stopped working" mysteries are an expired token, a clock-skewed server, or an `iat` in the future.
- **Treat a token without `exp` as a smell.** In production, tokens should expire; if yours does not, the expiry guarantee lives somewhere else in your system — find out where.

## Frequently asked questions

**Q: Can a website steal my JWT if I decode it online?**

A: Yes. Once you paste a JWT into a text box, the website can send that token to its own backend before displaying the decoded result. Treat a live token like a password: it only goes into tools you trust, and preferably into none at all — decode it locally.

**Q: How can I verify a JWT decoder is truly offline?**

A: Turn off your Wi-Fi, open the browser's Network tab, and paste the token. If no outbound requests are made and the decoded output still appears, the decoding happened in your browser.

**Q: Does decoding a JWT verify its signature?**

A: No. Decoding only unpacks the Base64URL segments. Verification recomputes the signature with the secret or public key and compares it — a separate step.

**Q: What if my token has no exp claim?**

A: Then nothing in the token itself limits its lifetime. Your system must be limiting it another way — short-lived sessions, revocation lists, or rotation. If none of those exist either, the token is valid forever, which is a problem.

> Checking expiry? `exp` is in **seconds**, `Date.now()` is in **milliseconds** — see [Unix timestamp: seconds vs milliseconds](/blog/unix-timestamp-seconds-vs-milliseconds/) before comparing them.
