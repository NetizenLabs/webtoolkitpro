export interface GuideCluster {
  slug: string
  title: string
  description: string
  metaTitle: string
  metaDescription: string
  lastUpdated: string
  icon: string
  
  whatYouWillLearn: string[]
  
  // Slugs of the blog articles in this cluster
  articleSlugs: string[]
  
  // Slugs of the tools relevant to this cluster
  toolSlugs: string[]
  
  // A quick reference table for the hub page
  quickReference: {
    title: string
    rows: { key: string; value: string }[]
  }
  
  faqs: {
    q: string
    a: string
  }[]
  // Pillar fields (optional; guides without them render as hubs)
  leadAnswer?: string
  author?: string
  sections?: { heading: string; body: string[] }[]
  sources?: string[]
}

export const GUIDES_DATA: GuideCluster[] = [
  {
    slug: 'jwt',
    title: 'Complete Guide to JWT in 2026',
    description: 'Everything you need to know about JSON Web Tokens. From encoding and decoding to security best practices, expiry handling, and stateless authentication architecture.',
    metaTitle: 'Complete Guide to JSON Web Tokens (JWT) in 2026',
    metaDescription: 'The ultimate technical guide to JWTs. Learn how to securely implement, decode, and manage JSON Web Tokens in modern web applications.',
    lastUpdated: '2026-12-22',
    icon: 'Key',
    whatYouWillLearn: [
      'The exact structure of a JWT (Header, Payload, Signature)',
      'How to decode and verify JWTs without third-party libraries',
      'When to use JWTs vs traditional Session Cookies',
      'How to handle the "TokenExpiredError" gracefully in Node.js',
      'Security best practices to prevent JWT tampering and XSS attacks'
    ],
    articleSlugs: [
      'decode-jwt-without-library',
      'jwt-decode-without-sending-to-server',
      'jwt-security-best-practices',
      'jwt-vs-session-cookies-2026',
      'jwt-token-expiry-error-nodejs',
      'jwt-decoder-tools-compared'
    ],
    toolSlugs: [
      'jwt-decoder-generator',
      'base64-encoder-decoder'
    ],
    leadAnswer: 'A JWT (JSON Web Token, RFC 7519) is a signed, URL-safe string of three Base64URL parts — header, payload and signature — that lets a server verify claims like user id and expiry without a session lookup. The payload is readable by anyone, so a JWT proves integrity, not secrecy.',
    author: 'Abu Sufyan',
    sources: ['RFC 7519 (JSON Web Token)', 'RFC 7515 (JSON Web Signature)'],
    sections: [
      { heading: 'What a JWT is: header, payload, signature', body: [
        'A compact JWT looks like xxxxx.yyyyy.zzzzz. The header names the signing algorithm (for example HS256 or RS256). The payload carries claims: registered claims such as iss (issuer), sub (subject), aud (audience), exp (expiry) and iat (issued at), plus any custom claims your app adds. The signature is computed over the first two parts with a secret or private key.',
        'Because header and payload are only Base64URL-encoded, anyone holding the token can decode and read them. Never put passwords or other secrets in a JWT payload. Verification — checking the signature and the exp claim — is what makes the token trustworthy, and it must happen on the server with the algorithm pinned to the one you expect.',
      ]},
      { heading: 'Decoding vs verifying', body: [
        'Decoding is just Base64URL-decoding the first two parts; it needs no key and proves nothing. That is why pasting a production token into a random online decoder is risky: a server-side tool receives a credential that is usually still valid. Decode locally — in your browser console or with a client-side tool — and treat any token you have pasted into a third-party site as compromised.',
        'Verifying is the server-side step: recompute or check the signature, confirm exp/nbf are in range, and check iss/aud match your service. Libraries such as jsonwebtoken (Node.js) do this; hand-rolled verification is where alg-confusion bugs come from.',
      ]},
      { heading: 'Expiry and revocation', body: [
        'The exp claim is a Unix timestamp. When it passes, verifiers reject the token (Node.js jsonwebtoken throws TokenExpiredError). Short-lived access tokens (minutes) plus refresh tokens are the standard pattern.',
        'Stateless tokens cannot be deleted server-side. To revoke early you need a denylist, token versioning per user, or very short lifetimes — the trade-off against session cookies is covered in the JWT vs session cookies article below.',
      ]},
    ],
    quickReference: {
      title: 'Standard JWT Claims (RFC 7519)',
      rows: [
        { key: 'iss', value: 'Issuer (who created the token)' },
        { key: 'sub', value: 'Subject (who the token refers to)' },
        { key: 'aud', value: 'Audience (who the token is intended for)' },
        { key: 'exp', value: 'Expiration Time (numeric date)' },
        { key: 'nbf', value: 'Not Before (token is invalid before this time)' },
        { key: 'iat', value: 'Issued At (time token was generated)' }
      ]
    },
    faqs: [
      {
        q: 'Are JWTs encrypted?',
        a: 'No, standard JWTs (JWS) are only Base64Url encoded and signed. Anyone who intercepts the token can read the payload. Do not put sensitive data (like passwords) in a JWT payload.'
      },
      {
        q: 'How do I invalidate a JWT before it expires?',
        a: 'Because JWTs are stateless, you cannot "delete" them on the server. You must either use short expiration times combined with refresh tokens, or implement a server-side blacklist for revoked tokens.'
      },
      {
        q: 'How do I decode a JWT without a library?',
        a: 'Split the token on dots, Base64URL-decode the first two parts (replace - with + and _ with /, then pad), and JSON.parse the result. Decoding only reads the claims; it does not verify the signature.'
      },
      {
        q: 'Is it safe to paste my JWT into an online decoder?',
        a: 'Only if decoding happens entirely in your browser. A JWT is a live credential until it expires, so sending it to a server-side decoder hands that server your session. Prefer a client-side tool or your own console.'
      }
    ]
  },
  {
    slug: 'json',
    title: 'Complete Guide to JSON in 2026',
    description: 'Master JavaScript Object Notation. Discover validation techniques, formatting strategies, and how to convert JSON into YAML, CSV, and Type-Safe code.',
    metaTitle: 'Complete Guide to JSON Formatting, Validation & Conversion',
    metaDescription: 'Master JSON (JavaScript Object Notation). Learn formatting best practices, schema validation, and how to convert JSON to TypeScript, YAML, and CSV.',
    lastUpdated: '2026-12-22',
    icon: 'Braces',
    whatYouWillLearn: [
      'The strict syntax rules of RFC 8259',
      'How to format, validate, and minify massive JSON payloads',
      'Differences between JSON, YAML, and JSONL',
      'How to auto-generate TypeScript Interfaces and Pydantic models from JSON',
      'The best CLI vs Browser tools for parsing JSON data'
    ],
    articleSlugs: [
      'json-vs-xml-comparison',
      'json-ld-schema-tutorial',
      'flattening-nested-json-csv',
      'json-formatter-vs-jq',
      'large-json-formatter-benchmark',
      'securing-json-apis'
    ],
    toolSlugs: [
      'json-formatter',
      'csv-json-xml-converter',
      'json-yaml-jsonl-converter',
      'schema-markup-generator',
      'json-schema-validator',
      'yaml-to-json',
      'xml-formatter',
    ],
    leadAnswer: 'JSON (JavaScript Object Notation, RFC 8259) is a text format for structured data built from objects, arrays, strings, numbers, booleans and null. Keys must be double-quoted strings, trailing commas and comments are not allowed, and the same syntax is parsed natively by nearly every programming language.',
    author: 'Abu Sufyan',
    sources: ['RFC 8259 (The JSON Data Interchange Format)', 'ECMA-404'],
    sections: [
      { heading: 'JSON syntax rules (RFC 8259)', body: [
        'A JSON value is an object, array, string, number, true, false or null. Object keys are strings in double quotes — single quotes, unquoted keys, trailing commas and comments are all invalid in strict JSON, and they are the most common reasons a parser rejects a file.',
        'Numbers follow a strict grammar (no leading zeros, no bare decimal point, no NaN or Infinity). Strings support the escapes \\", \\\\, \\/, \\b, \\f, \\n, \\r, \\t and \\uXXXX. Duplicate keys are technically allowed by the grammar but parsers disagree on them; in practice the last value wins, so treat duplicates as a bug.',
      ]},
      { heading: 'Validating and formatting JSON', body: [
        'A formatter pretty-prints valid JSON with indentation; a validator reports whether JSON parses and where it fails. Most "formatter" tools do both: if the input is invalid you get a position error instead of formatted output. When you see an error, check the reported line for a trailing comma, single quotes, or an unescaped quote inside a string first.',
        'For files in the tens of megabytes, browser formatters that render the whole tree can freeze the tab. Stream or query the file with jq instead, or split it before formatting.',
      ]},
      { heading: 'JSON vs YAML, XML and CSV', body: [
        'JSON is the default for APIs because parsers are universal and the format is unambiguous. YAML trades strictness for human-editable config (and adds indentation footguns). XML still wins where document markup, namespaces or schema validation matter. CSV is flat: converting nested JSON to CSV requires flattening objects with dot notation and deciding how arrays are serialized.',
        'JSON also appears in spreadsheets: Excel and Google Sheets can import/export JSON via Power Query or Apps Script, but neither treats nested JSON as a first-class table — flatten first, then import.',
      ]},
    ],
    quickReference: {
      title: 'Valid JSON Data Types',
      rows: [
        { key: 'String', value: 'Must be wrapped in double quotes ("text")' },
        { key: 'Number', value: 'Integers or floating point (no quotes)' },
        { key: 'Object', value: 'Unordered collection of key/value pairs {}' },
        { key: 'Array', value: 'Ordered list of values []' },
        { key: 'Boolean', value: 'true or false (lowercase, no quotes)' },
        { key: 'Null', value: 'null (lowercase, no quotes)' }
      ]
    },
    faqs: [
      {
        q: 'Can JSON keys be numbers or variables?',
        a: 'No. In valid JSON, all keys must be strings enclosed in double quotes.'
      },
      {
        q: 'Can I add comments to a JSON file?',
        a: 'Strictly speaking, the JSON standard does not support comments. If you need comments for configuration files, consider using JSONC (JSON with Comments) or YAML.'
      },
      {
        q: 'Why is my JSON invalid?',
        a: 'The usual causes are trailing commas, single-quoted strings, unquoted keys, comments, or NaN/Infinity values. A validator points at the first position where parsing fails; fix that spot and re-check, since one error can mask later ones.'
      },
      {
        q: 'What is the difference between a JSON formatter and a validator?',
        a: 'A validator only checks that JSON parses and reports errors. A formatter also re-prints valid JSON with consistent indentation (or minifies it). Most online tools combine both.'
      }
    ]
  },
  {
    slug: 'regex',
    title: 'Complete Guide to Regular Expressions',
    description: 'A deep dive into pattern matching. Learn the syntax, lookaheads, lookbehinds, and how to test Regex safely in JavaScript without catastrophic backtracking.',
    metaTitle: 'Complete Guide to Regular Expressions (Regex) for Web Developers',
    metaDescription: 'Master Regular Expressions (Regex). Learn syntax, assertions, lookaheads, and how to safely test and debug patterns without catastrophic backtracking.',
    lastUpdated: '2026-12-22',
    icon: 'TerminalSquare',
    whatYouWillLearn: [
      'The fundamental syntax: anchors, character classes, and quantifiers',
      'Advanced assertions: positive and negative lookaheads/lookbehinds',
      'How to read and decipher complex Regex patterns',
      'How to test your patterns securely in the browser',
      'Common pitfalls like catastrophic backtracking'
    ],
    articleSlugs: [
      'regex-cheat-sheet-javascript',
      'how-to-debug-regex',
      'regex-javascript-vs-python-vs-php'
    ],
    toolSlugs: [
      'regex-tester',
      'regex-explainer'
    ],
    leadAnswer: 'A regular expression is a pattern that describes a set of strings: literals match themselves, character classes like [0-9] match one character from a set, quantifiers like + and {2,4} repeat the previous token, and anchors ^ and $ pin the match to a position. Flags after the closing slash change the rules — g finds every match, i ignores case, m makes ^ and $ match at line boundaries, and s lets . match newlines.',
    author: 'Abu Sufyan',
    sources: ['ECMA-262 (RegExp)', 'MDN Regular Expressions guide'],
    sections: [
      { heading: 'Syntax in one pass: classes, quantifiers, anchors', body: [
        'Read a pattern left to right. \\d is a digit, \\w a word character, \\s whitespace, and . any character except a line break. Square brackets build custom classes ([a-f0-9] for hex), parentheses capture groups, and | alternates. Quantifiers apply to the token before them: * zero or more, + one or more, ? optional, {n,m} between n and m times. Adding ? after a quantifier makes it lazy, matching as little as possible.',
        'Anchors match positions, not characters: ^ start, $ end, \\b a word boundary. Most "my regex matches too much" bugs are a missing anchor or a greedy .* swallowing the rest of the line.',
      ]},
      { heading: 'Flags: g, i, m, s, u, y', body: [
        'The m (multiline) flag only changes ^ and $ so they match at the start and end of each line instead of only the whole string. It does not make . cross line breaks — that is the s (dotAll) flag. To match across lines use [\\s\\S] or enable s; to anchor per line enable m. Windows line endings (\\r\\n) leave a \\r before the \\n, so a $ anchor in multiline mode can appear to fail unless you allow \\r? before it.',
        'The g and y flags make a RegExp stateful: lastIndex advances after each match, so reusing the same regex object with .test() in a loop alternates true/false. Reset lastIndex = 0 or create a fresh regex per test. The u flag enables Unicode code-point handling and is required for \\p{...} property escapes.',
      ]},
      { heading: 'Lookahead, lookbehind, and backtracking safety', body: [
        'Lookaheads (?=...) and (?!...) assert what follows without consuming it; lookbehinds (?<=...) and (?<!...) assert what precedes. They are how you express "a number not followed by px" without capturing the unit. JavaScript supports lookbehind in all modern engines, but older Safari (before 16.4) does not, so check your browser matrix before shipping it.',
        'Catastrophic backtracking happens when nested quantifiers like (a+)+ can partition a failing string exponentially many ways. Keep quantifiers unambiguous, anchor patterns, and test with a long non-matching input before deploying a regex to user-supplied text.',
      ]},
    ],
    quickReference: {
      title: 'Regex Anchors & Quantifiers',
      rows: [
        { key: '^', value: 'Start of string/line' },
        { key: '$', value: 'End of string/line' },
        { key: '*', value: 'Zero or more times' },
        { key: '+', value: 'One or more times' },
        { key: '?', value: 'Zero or one time (optional)' },
        { key: '{n,m}', value: 'Between n and m times' }
      ]
    },
    faqs: [
      {
        q: 'What is a Regex flag?',
        a: 'Flags change how an expression is evaluated. Common flags include "g" (global search), "i" (case-insensitive), and "m" (multiline).'
      },
      {
        q: 'What is catastrophic backtracking?',
        a: 'It occurs when a Regex has heavily nested quantifiers or overlapping alternation, causing the engine to try millions of combinations on a failing string, locking up the CPU.'
      },
      {
        q: 'How do I match across multiple lines in JavaScript?',
        a: 'Use the s (dotAll) flag so . matches line breaks, or use [\\s\\S] instead of .. The m flag does something different: it makes ^ and $ match at line boundaries. You often need both.'
      },
      {
        q: 'Why does my regex alternate between matching and not matching?',
        a: 'With the g or y flag, a RegExp object remembers lastIndex between .test() or .exec() calls. Reusing the same object starts the next search where the last match ended. Reset lastIndex to 0 or create a new regex each time.'
      }
    ]
  },
  {
    slug: 'seo',
    title: 'Complete Technical SEO Guide 2026',
    description: 'Optimize your site for modern search engines and AI crawlers. Covering schema markup, robots.txt, canonicalization, Core Web Vitals, and metadata.',
    metaTitle: 'Complete Technical SEO Guide 2026 | WebToolkit Pro',
    metaDescription: 'Master Technical SEO. Learn how to implement JSON-LD schema, configure robots.txt for AI bots, set canonical URLs, and optimize Core Web Vitals.',
    lastUpdated: '2026-12-22',
    icon: 'LineChart',
    whatYouWillLearn: [
      'How to write perfect Title, Description, and Open Graph tags',
      'The difference between Canonical tags and Noindex directives',
      'How to block or allow specific AI crawlers via robots.txt',
      'How to implement JSON-LD FAQ and Article schema without plugins',
      'Optimizing URL slugs and XML Sitemaps for rapid indexing'
    ],
    articleSlugs: [
      'seo-audit-checklist',
      'canonical-url-seo-duplicate-content',
      'robots-txt-guide-block-ai-crawlers-2026',
      'faq-schema-markup-google-rich-results',
      'json-ld-schema-tutorial',
      'url-slug-seo-best-practices',
      'fix-bad-slugs-without-losing-rankings',
      'what-is-llms-txt',
      'geo-nextjs-2026-guide',
      '301-vs-302-vs-307-redirects'
    ],
    toolSlugs: [
      'site-audit-pro',
      'schema-markup-generator',
      'meta-tag-generator',
      'robots-txt-toolkit',
      'sitemap-generator',
      'sitemap-validator',
      'canonical-checker',
      'redirect-checker',
      'slug-generator',
      'llms-txt-generator',
      'word-counter',
    ],
    leadAnswer: 'Technical SEO is making sure search engines can crawl, index and understand your pages: one canonical URL per page, a robots.txt that does not block what you want ranked, an XML sitemap listing only canonical indexable URLs, unique title and meta description per page, and structured data that matches the visible content. Everything else — speed, internal links, redirects — supports those five.',
    author: 'Abu Sufyan',
    sources: ['Google Search Central documentation', 'Schema.org', 'llmstxt.org proposal'],
    sections: [
      { heading: 'Meta tags that matter (and the ones that do not)', body: [
        'The title tag is your strongest on-page signal and your headline in results; keep it unique per page and front-load the query the page answers. The meta description does not rank you, but it is your ad copy — write it to earn the click. Open Graph tags (og:title, og:description, og:image at 1200x630) control social previews, and twitter:card does the same for X. The meta keywords tag is ignored by Google and Bing; do not spend time on it.',
        'A canonical link element tells search engines which URL is the master copy when duplicates exist (parameters, trailing-slash variants, syndication). It is a strong hint, not a directive: if the canonical target is blocked, redirected or clearly different content, Google may ignore it. Pair it with consistent internal links pointing at the canonical version.',
      ]},
      { heading: 'Robots.txt, sitemaps, and indexing control', body: [
        'Robots.txt controls crawling, not indexing: a blocked URL can still appear in results if other pages link to it, and blocking a page also prevents Google from seeing a noindex tag on it. To keep a page out of the index, allow crawling and add a robots noindex meta tag or X-Robots-Tag header. AI crawlers (GPTBot, ClaudeBot, PerplexityBot and others) each honor their own user-agent token in robots.txt, so allow/block decisions are per-bot.',
        'An XML sitemap should list only canonical, indexable, 200-status URLs — no redirects, no noindex pages, no duplicates. Keep lastmod honest (real change dates only), split files at 50,000 URLs, and reference the sitemap from robots.txt. A sitemap full of dead URLs teaches crawlers to distrust it.',
      ]},
      { heading: 'Structured data, llms.txt, and GEO', body: [
        'JSON-LD structured data (Article, Product, BreadcrumbList, Organization) helps search engines understand entities and can earn rich results where Google still supports them, but only when it matches visible page content — marking up content users cannot see is a spam-policy violation. FAQ rich results ended in Google Search on 7 May 2026, so FAQPage markup no longer changes a Google result. A script type="application/ld+json" block in the head or body is enough, generated by hand or with a schema generator.',
        'llms.txt is a proposed plain-text file at your site root that gives AI systems a curated map of your most important pages and docs. It is not a Google ranking factor and no major crawler guarantees using it, but it is cheap to publish and complements robots.txt: robots.txt says what may be crawled, llms.txt says what is worth reading. Generative Engine Optimization (GEO) is the broader practice of making content citable by AI answers — clear lead answers, structured data, and crawlable server-rendered HTML.',
      ]},
    ],
    quickReference: {
      title: 'Essential Meta Tags',
      rows: [
        { key: '<title>', value: '50-60 characters maximum' },
        { key: '<meta name="description">', value: '150-160 characters maximum' },
        { key: '<link rel="canonical">', value: 'Absolute URL pointing to master copy' },
        { key: 'og:image', value: '1200x630 pixels, < 1MB' },
        { key: 'robots', value: 'index, follow (default) or noindex, nofollow' }
      ]
    },
    faqs: [
      {
        q: 'Does Google still use the meta keywords tag?',
        a: 'No. Google officially stated in 2009 that they do not use the meta keywords tag for web ranking.'
      },
      {
        q: 'How do I test my Schema Markup?',
        a: 'You can use the official Google Rich Results Test tool, or use our Schema Markup Generator which outputs pre-validated JSON-LD.'
      },
      {
        q: 'What should an XML sitemap contain?',
        a: 'Only canonical, indexable URLs that return 200. Exclude redirects, noindex pages, duplicates and parameterized variants, and keep lastmod dates honest — update them only when the page really changes.'
      },
      {
        q: 'Does llms.txt help SEO?',
        a: 'Not directly: it is a proposal for AI systems, not a Google ranking signal. It can still help AI crawlers find your key pages, and it costs almost nothing to publish alongside robots.txt.'
      }
    ]
  },
  {
    slug: 'web-security',
    title: 'Complete Web Security Guide 2026',
    description: 'Secure your applications against modern threats. Learn about AES encryption, secure password hashing, RSA key generation, and preventing XSS.',
    metaTitle: 'Complete Web Security & Cryptography Guide 2026',
    metaDescription: 'A technical guide to web security. Learn how to hash passwords safely, implement AES encryption, configure Content Security Policies, and prevent XSS.',
    lastUpdated: '2026-12-22',
    icon: 'Shield',
    whatYouWillLearn: [
      'Why you should use Argon2 or Bcrypt instead of SHA for passwords',
      'How to encrypt data in the browser using AES-256-GCM',
      'How to generate secure RSA key pairs client-side',
      'Building a strict Content Security Policy (CSP) header',
      'Identifying and preventing Cross-Site Scripting (XSS) vulnerabilities'
    ],
    articleSlugs: [
      'calculate-password-entropy-bits',
      'bcrypt-vs-argon2-password-hashing',
      'aes-encryption-javascript-browser',
      'content-security-policy-generator-guide',
      'sql-injection-testing-beginners-guide',
      'ssl-certificate-expired-check-fix',
      'securing-json-apis'
    ],
    toolSlugs: [
      'password-entropy-tester',
      'bcrypt-hasher',
      'aes-encryption',
      'csp-builder',
      'xss-scanner',
      'rsa-key-gen',
      'argon2-hasher',
      'ssl-checker',
      'hash-generator'
    ],
    leadAnswer: 'Web security is layers, not one product: hash passwords with Argon2id or bcrypt (never encrypt or fast-hash them), encrypt data with authenticated encryption such as AES-256-GCM, ship security headers (CSP, HSTS, nosniff), parameterize every database query, and keep TLS certificates valid. Most breaches exploit a missing layer, not broken cryptography.',
    author: 'Abu Sufyan',
    sources: ['OWASP Top 10', 'OWASP Password Storage Cheat Sheet', 'MDN Web Security'],
    sections: [
      { heading: 'Passwords: entropy, hashing, and storage', body: [
        'Password strength is entropy: length times the size of the character set, measured in bits. Around 60 bits resists offline guessing for a casual account; 80+ bits is the target for anything valuable. A long passphrase usually beats a short complex string because each extra character multiplies the search space.',
        'Store passwords with a slow, salted, memory-hard hash: Argon2id first choice, bcrypt where Argon2 is unavailable. Never SHA-256 or MD5 — GPUs try billions of fast hashes per second. Generate passwords and tokens with a cryptographic RNG (crypto.getRandomValues), never Math.random.',
      ]},
      { heading: 'Encryption and headers in the browser', body: [
        'AES-256-GCM via the Web Crypto API gives confidentiality plus tamper detection; a fresh random IV per message is mandatory, and keys should be derived with PBKDF2 or HKDF, not used raw from a password string.',
        'A strict Content Security Policy (ideally nonce-based) blunts XSS, HSTS forces HTTPS, X-Content-Type-Options: nosniff stops MIME sniffing, and frame-ancestors controls embedding. Deploy CSP in report-only mode first so violations surface before enforcement breaks production.',
      ]},
      { heading: 'Application layer: injection, APIs, TLS', body: [
        'SQL injection is prevented by parameterized queries everywhere — escaping and blocklists fail. For APIs, validate request bodies against a strict schema, check object-level authorization on every record (BOLA), and never trust client-supplied IDs.',
        'An expired TLS certificate breaks trust and traffic at once; automate renewal (ACME/Let\'s Encrypt) and monitor expiry at 30/14/7 days. Zero-trust in practice means authenticate and authorize every request, assume the network is hostile, and log enough to detect abuse.',
      ]},
    ],
    quickReference: {
      title: 'Security Header Checklist',
      rows: [
        { key: 'Content-Security-Policy', value: 'Prevents XSS by restricting resource origins' },
        { key: 'Strict-Transport-Security', value: 'Forces browsers to use HTTPS (HSTS)' },
        { key: 'X-Content-Type-Options', value: 'nosniff (prevents MIME-sniffing)' },
        { key: 'X-Frame-Options', value: 'DENY or SAMEORIGIN (prevents Clickjacking)' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }
      ]
    },
    faqs: [
      {
        q: 'Should I encrypt passwords in my database?',
        a: 'No, you should hash them, not encrypt them. Encryption is reversible if you have the key; hashing is a one-way mathematical function. Use Argon2 or Bcrypt for hashing passwords.'
      },
      {
        q: 'What is the difference between Hashing and Encryption?',
        a: 'Encryption is meant to be decrypted later (requires a key). Hashing is one-way (cannot be reversed). Encryption is for storing secret data; hashing is for verifying data integrity (like passwords or file checksums).'
      },
      {
        q: 'Argon2id or bcrypt for password hashing?',
        a: 'Argon2id if your stack supports it — it is memory-hard, which raises GPU/ASIC attack cost. Bcrypt remains acceptable with a cost factor tuned to roughly 250ms per hash; note its 72-byte password limit.'
      },
      {
        q: 'How many bits of password entropy do I need?',
        a: 'About 60 bits for low-value accounts, 80+ bits for email, banking, or anything that can reset other accounts. Length is the cheapest way to add bits.'
      }
    ]
  },
  {
    slug: 'cron',
    title: 'Complete Guide to Cron Expressions',
    description: 'Read, write, and debug cron schedules: the five fields, special characters, common examples, dialect differences (Unix, Quartz, AWS, Kubernetes), and timezone traps.',
    metaTitle: 'Cron Expression Guide — Syntax, Examples & Dialects',
    metaDescription: 'Master cron syntax: five fields, *, /, -, and , explained, ready-to-use examples, and how Unix, Quartz, AWS EventBridge, and Kubernetes cron differ.',
    lastUpdated: '2026-12-22',
    icon: 'Clock',
    whatYouWillLearn: [
      'The five cron fields and what each position means',
      'Special characters: * , - / and the day-of-month/day-of-week OR rule',
      'Common schedules: hourly, daily, weekly, monthly, weekdays only',
      'Dialect differences: Unix vs Quartz vs AWS vs Kubernetes',
      'Timezone, DST, and environment pitfalls that break jobs silently'
    ],
    articleSlugs: [
      'cron-expression-generator-2026',
      'cron-builders-compared',
      'wordpress-cron-vs-linux-cron'
    ],
    toolSlugs: [
      'cron-generator',
      'cron-descriptor',
      'cron-to-k8s'
    ],
    leadAnswer: 'A cron expression is five fields — minute, hour, day of month, month, day of week — where * means every value, commas list values, hyphens give ranges, and slashes give steps: 0 9 * * 1-5 runs at 09:00 Monday to Friday. When both day fields are restricted, classic cron runs if either matches (OR, not AND).',
    author: 'Abu Sufyan',
    sources: ['crontab(5) man page (Vixie cron)', 'Kubernetes CronJob documentation', 'AWS EventBridge Scheduler documentation'],
    sections: [
      { heading: 'The five fields, left to right', body: [
        'Fields are minute (0-59), hour (0-23), day of month (1-31), month (1-12), and day of week (0-7, where both 0 and 7 are Sunday). * matches every value; */15 in the minute field means every 15 minutes; 1,15 lists two values; 9-17 is a range; steps combine with ranges, so 0-30/10 fires at minutes 0, 10, 20, 30.',
        'Names work in most implementations for month and weekday (JAN, MON), and macros like @daily, @hourly, and @reboot exist in Vixie cron — but not in Kubernetes or AWS, so portable schedules use explicit fields.',
      ]},
      { heading: 'Examples worth memorizing', body: [
        '0 * * * * hourly on the hour. 0 0 * * * daily at midnight. 30 2 * * 0 Sundays at 02:30. 0 9 1 * * 09:00 on the first of the month. */5 * * * * every five minutes. 0 9-17 * * 1-5 on the hour during weekday work hours.',
        'The trap: 0 0 1 * 1 does not mean the first Monday — restricted day-of-month and day-of-week are ORed, so it runs on the 1st and every Monday. For first-Monday logic, schedule weekly and check the date inside the job.',
      ]},
      { heading: 'Dialects: Unix, Quartz, AWS, Kubernetes', body: [
        'Quartz and AWS EventBridge add a seconds field (six fields) and a year field, plus ? for no specific value, L for last, and # for nth weekday — none of which Unix cron understands. Pasting a Quartz expression into crontab fails or, worse, shifts every field. AWS also requires exactly one of day-of-month/day-of-week to be ?.',
        'Kubernetes CronJobs use standard five-field syntax but interpret it in the controller timezone (UTC by default, timeZone field in newer versions), and missed schedules during downtime follow startingDeadlineSeconds. Jenkins adds H for hashed spread to avoid thundering herds.',
      ]},
      { heading: 'Why cron jobs silently fail', body: [
        'Cron runs with a minimal environment: PATH is short, the working directory is the home directory, and shell features depend on SHELL. Use absolute paths, set PATH explicitly, and redirect output to a log — otherwise failures are mailed to a local mailbox nobody reads.',
        'Timezones and DST: servers usually run UTC while humans think local, and a 02:30 job on spring-forward day may never exist. Schedule in UTC, convert deliberately, and test the next few run dates with a parser before deploying.',
      ]},
    ],
    quickReference: {
      title: 'Cron Fields',
      rows: [
        { key: 'Minute', value: '0-59' },
        { key: 'Hour', value: '0-23' },
        { key: 'Day of month', value: '1-31' },
        { key: 'Month', value: '1-12 or JAN-DEC' },
        { key: 'Day of week', value: '0-7 (0 and 7 = Sunday) or SUN-SAT' }
      ]
    },
    faqs: [
      {
        q: 'What does 0 9 * * 1-5 mean?',
        a: 'Run at 09:00 Monday through Friday: minute 0, hour 9, any day of month, any month, weekdays 1-5.'
      },
      {
        q: 'Why did my job run on both the 1st and every Monday?',
        a: 'When day-of-month and day-of-week are both restricted, classic cron ORs them. 0 0 1 * 1 fires on the 1st of the month and on every Monday.'
      },
      {
        q: 'Why does my Quartz/AWS cron expression fail in Linux crontab?',
        a: 'Quartz and AWS use six or seven fields (seconds and year) plus ? L # characters that Unix cron does not support. Convert to five fields and drop the extra characters.'
      },
      {
        q: 'What timezone does cron use?',
        a: 'The system timezone of the machine (often UTC on servers). Kubernetes CronJobs default to the controller timezone unless timeZone is set. Always confirm before scheduling around business hours.'
      }
    ]
  },
  {
    slug: 'favicon',
    title: 'Complete Guide to Favicons',
    description: 'Favicon sizes, formats, HTML tags, Apple touch icons, PWA manifest icons, and adding a favicon to WordPress without a plugin.',
    metaTitle: 'Favicon Guide — Sizes, ICO vs PNG vs SVG & HTML Tags',
    metaDescription: 'Which favicon sizes you actually need (16, 32, 48, 180, 192, 512), ICO vs PNG vs SVG, the exact link tags, and WordPress setup without plugins.',
    lastUpdated: '2026-12-22',
    icon: 'Image',
    whatYouWillLearn: [
      'The six favicon sizes that cover browsers, iOS, Android, and PWAs',
      'ICO vs PNG vs SVG favicons and when to ship each',
      'The exact HTML link tags and web app manifest entries',
      'Adding a favicon to WordPress without a plugin',
      'Why your favicon is not updating (cache) and how to force it'
    ],
    articleSlugs: [
      'favicon-sizes-complete-guide-2026'
    ],
    toolSlugs: [
      'favicon-generator',
      'image-resizer',
      'pwa-manifest'
    ],
    leadAnswer: 'Ship six sizes: 16x16 and 32x32 PNG (or one multi-size ICO) for browser tabs, 48x48 for Windows/search, 180x180 Apple touch icon, and 192x192 plus 512x512 PNG in the web app manifest for Android and PWAs. An SVG favicon with a PNG fallback covers modern browsers crisply at any size.',
    author: 'Abu Sufyan',
    sources: ['MDN Web Docs: rel=icon', 'web.dev: Add a web app manifest', 'Google Search Central: Define a favicon for Google Search'],
    sections: [
      { heading: 'The sizes that matter', body: [
        'Browser tabs render 16x16 (32x32 on retina). Google Search wants a square favicon that is a multiple of 48px, so 48x48 or larger. iOS home-screen bookmarks use the 180x180 apple-touch-icon. Android and installable PWAs read 192x192 and 512x512 icons from the manifest, with purpose maskable for adaptive shapes.',
        'Start from one square master of at least 512x512 with padding for maskable safe zones (keep the logo inside the center 80 percent), then generate down. Upscaling a 32x32 source is the usual cause of blurry home-screen icons.',
      ]},
      { heading: 'ICO, PNG, or SVG', body: [
        'ICO is a container that can hold 16, 32, and 48px images in one file and is still the safest default at /favicon.ico, which browsers request even without a link tag. PNG is universal for declared icons. SVG favicons scale perfectly and support dark-mode media queries inside the file, but Safari support arrived late, so keep a PNG or ICO fallback.',
        'Declare them in order: SVG first for browsers that support it, then PNG sizes, then the ICO. Browsers pick the best match they understand.',
      ]},
      { heading: 'The HTML and manifest tags', body: [
        'In the head: link rel=icon type=image/svg+xml, link rel=icon type=image/png sizes=32x32 and 16x16, link rel=apple-touch-icon sizes=180x180, and link rel=manifest pointing at site.webmanifest. The manifest lists 192 and 512 icons with purpose any and maskable entries.',
        'Google requires the favicon URL to be crawlable (not blocked by robots.txt), on the same domain as the homepage, and stable — frequently changing favicon URLs delay updates in search results.',
      ]},
      { heading: 'WordPress without a plugin, and cache traps', body: [
        'WordPress core has a Site Icon setting (Customizer, Site Identity) that generates sizes from a 512x512 upload. For full control, upload the generated files to the theme or site root and add the link tags via the child theme header or a small wp_head hook — no plugin needed, and nothing extra loads on every page.',
        'Favicons cache aggressively. If the old icon persists, version the URL (favicon.ico?v=2), hard-refresh, and check the file directly in the browser. Search engines can take days to weeks to refresh a favicon after the tags change.',
      ]},
    ],
    quickReference: {
      title: 'Favicon Sizes',
      rows: [
        { key: '16x16 / 32x32', value: 'Browser tab (PNG or ICO)' },
        { key: '48x48', value: 'Windows, Google Search (multiple of 48)' },
        { key: '180x180', value: 'Apple touch icon (iOS home screen)' },
        { key: '192x192 / 512x512', value: 'Android + PWA manifest, maskable' },
        { key: 'SVG', value: 'Modern browsers, dark-mode aware, PNG fallback' }
      ]
    },
    faqs: [
      { q: 'What favicon sizes do I need in 2026?', a: '16x16 and 32x32 for tabs, 48x48 for search and Windows, 180x180 for Apple devices, and 192x192 plus 512x512 in the manifest for Android and PWAs. An SVG with PNG fallback is a good modern addition.' },
      { q: 'ICO or PNG favicon?', a: 'Ship both: a multi-size favicon.ico at the root for maximum compatibility, declared PNG sizes for tabs and touch icons, and optionally an SVG for crisp rendering in modern browsers.' },
      { q: 'Why is my new favicon not showing?', a: 'Browser and search caches hold favicons for days. Version the file URL with a query string, hard-refresh, verify the tags in page source, and make sure robots.txt does not block the icon.' },
      { q: 'How do I add a favicon to WordPress without a plugin?', a: 'Use Customizer > Site Identity > Site Icon with a 512x512 image, or upload generated icons and add the link tags through a child theme or wp_head hook for full size and manifest control.' }
    ]
  },
  {
    slug: 'htaccess',
    title: 'Complete Guide to .htaccess',
    description: 'Apache .htaccess redirects, rewrites, security headers, caching and compression rules — and how to test them without taking the site down.',
    metaTitle: '.htaccess Guide — Redirects, Rewrites & Security Rules',
    metaDescription: 'Write safe .htaccess rules: 301 redirects, HTTPS and www forcing, security headers, caching, and why server-level rules beat redirect plugins.',
    lastUpdated: '2026-12-22',
    icon: 'Server',
    whatYouWillLearn: [
      'Redirect, RedirectMatch, and RewriteRule: which to use when',
      'Forcing HTTPS and www/non-www in the right order',
      'Security headers, directory protection, and file blocking',
      'Caching and compression directives that actually help',
      'Testing rules safely before they 500 the site'
    ],
    articleSlugs: [
      'test-htaccess-redirects',
      '301-vs-302-vs-307-redirects'
    ],
    toolSlugs: [
      'htaccess-generator',
      'redirect-checker',
      'http-headers-inspector'
    ],
    leadAnswer: '.htaccess is Apache per-directory configuration: use Redirect 301 for simple path moves, RewriteRule with conditions for host, HTTPS, and pattern logic, and Header directives for security headers. Rules run before PHP, which is why they are faster than WordPress redirect plugins — and why one syntax error returns a 500 for the whole directory.',
    author: 'Abu Sufyan',
    sources: ['Apache httpd documentation: .htaccess files', 'Apache mod_rewrite documentation', 'Apache mod_headers documentation'],
    sections: [
      { heading: 'Redirects: Redirect vs RewriteRule', body: [
        'Redirect 301 /old-page/ https://example.com/new-page/ handles exact path moves with no regex. RedirectMatch adds regex capture for patterns. Reach for RewriteEngine and RewriteRule only when the rule depends on conditions: host name, HTTPS state, query strings, or file existence.',
        'Order matters: specific rules before general ones, and add the L flag to stop processing after a match. Canonical host and HTTPS forcing should come first so later rules see the final URL, and every redirect should land in one hop — chains waste crawl budget and slow users.',
      ]},
      { heading: 'HTTPS, www, and trailing-slash canonicalization', body: [
        'The standard block checks RewriteCond %{HTTPS} off and redirects to https, then a second condition normalizes www or non-www. Behind a proxy or CDN, %{HTTPS} may always read off — use the X-Forwarded-Proto header condition instead or you will create a redirect loop.',
        'Test each combination (http/https x www/non-www) and confirm exactly one 301 to the canonical URL. The redirect checker traces the chain hop by hop.',
      ]},
      { heading: 'Security hardening', body: [
        'Useful defaults: Options -Indexes to stop directory listing, FilesMatch blocks denying access to wp-config.php, .env, and backup files, and Header set for Strict-Transport-Security, X-Content-Type-Options nosniff, X-Frame-Options or frame-ancestors, and Referrer-Policy.',
        'WordPress note: keep custom rules outside the BEGIN WordPress / END WordPress markers, because WordPress rewrites that block when permalink settings are saved.',
      ]},
      { heading: '.htaccess vs redirect plugins, and safe testing', body: [
        'Server-level rules execute in Apache before PHP boots, so a redirect costs a fraction of the TTFB of a plugin that loads WordPress, queries the database, and then redirects. Plugins win on convenience and logging; .htaccess wins on speed and on working even when WordPress is broken.',
        'Safe workflow: back up the file, test on staging or with curl -I against a rule you can revert in seconds, change one rule at a time, and keep FTP or hosting-panel access ready — a syntax error is a site-wide 500 until fixed. Nginx does not read .htaccess at all; rules must be translated into server blocks.',
      ]},
    ],
    quickReference: {
      title: '.htaccess Essentials',
      rows: [
        { key: 'Redirect 301', value: 'Exact path move, no regex' },
        { key: 'RedirectMatch 301', value: 'Regex path patterns with capture' },
        { key: 'RewriteCond + RewriteRule', value: 'Host, HTTPS, query, file conditions' },
        { key: 'Header set', value: 'Security and caching response headers' },
        { key: 'Options -Indexes', value: 'Disable directory listing' }
      ]
    },
    faqs: [
      { q: 'Why does my .htaccess change cause a 500 error?', a: 'A syntax error, a directive from a module that is not loaded (for example mod_headers), or AllowOverride restrictions. Revert the last change, then re-add rules one at a time and check the Apache error log for the exact line.' },
      { q: '.htaccess redirects or a WordPress plugin?', a: '.htaccess runs before PHP and is measurably faster, with no database hit. Plugins are easier to manage and log. For a handful of important redirects, server-level rules are the better default.' },
      { q: 'Does .htaccess work on Nginx?', a: 'No. Nginx ignores .htaccess entirely; redirects and headers go in the server block configuration, and changes require a config reload.' },
      { q: 'How do I force HTTPS in .htaccess without a redirect loop?', a: 'Check RewriteCond %{HTTPS} off before redirecting, and behind a CDN or proxy check X-Forwarded-Proto instead, because Apache may see plain HTTP from the proxy even for HTTPS visitors.' }
    ]
  },
  {
    slug: 'performance',
    title: 'Complete Guide to Web Performance',
    description: 'Core Web Vitals, TTFB, compression, caching, and API latency: how to measure what users actually feel and fix the slowest part first.',
    metaTitle: 'Web Performance Guide — Core Web Vitals, TTFB & Compression',
    metaDescription: 'Fix LCP, CLS, and INP, cut TTFB, enable Brotli, and measure API latency. A practical web performance guide with thresholds and tools.',
    lastUpdated: '2026-12-22',
    icon: 'Gauge',
    whatYouWillLearn: [
      'Core Web Vitals thresholds: LCP, CLS, and INP at the 75th percentile',
      'TTFB: what it measures, what is fast, and what inflates it',
      'Brotli vs gzip and the caching headers that matter',
      'API and LLM latency: budgets, streaming, and perceived speed',
      'How to measure with field data instead of one Lighthouse run'
    ],
    articleSlugs: [
      'core-web-vitals-guide',
      'gzip-brotli-compression-web-performance'
    ],
    toolSlugs: [
      'compression-test',
      'site-audit-pro',
      'load-time-estimator',
      'api-latency-calculator',
      'critical-css-gen',
      'image-compressor-pro',
      'image-resizer',
    ],
    leadAnswer: 'Web performance is three user-felt numbers: LCP (largest content painted, good under 2.5s), CLS (layout shift, good under 0.1), and INP (interaction response, good under 200ms), all judged at the 75th percentile of real visits. Fix them in order of user impact: server response (TTFB) gates LCP, reserved space prevents CLS, and less main-thread JavaScript fixes INP.',
    author: 'Abu Sufyan',
    sources: ['web.dev: Core Web Vitals', 'web.dev: Time to First Byte', 'MDN Web Docs: Compression'],
    sections: [
      { heading: 'Core Web Vitals: LCP, CLS, INP', body: [
        'Largest Contentful Paint is usually the hero image or headline. The common fixes are boring and effective: serve the hero in a modern format at the right size, preload it, never lazy-load it, and cut render-blocking CSS and fonts. In Next.js that means next/image with priority on the LCP element and font display swap.',
        'Cumulative Layout Shift comes from content arriving without reserved space: images without width and height, ads and embeds, web fonts swapping, and banners injected above existing content. Reserve aspect-ratio boxes for media and slots for anything injected.',
        'Interaction to Next Paint measures how fast the page responds to taps and clicks. Long JavaScript tasks on the main thread are the usual cause; break work up, defer non-critical scripts, and move heavy computation off the interaction path. A perfect lab score with bad field INP still fails users.',
      ]},
      { heading: 'TTFB: the server gate', body: [
        'Time to First Byte is DNS plus connection plus server processing plus first byte transfer. Under 200ms is excellent, under 800ms is the web.dev good threshold. A 3ms TTFB is only possible on a warm edge cache or localhost; real users add network distance, so judge TTFB from field data by region, not one curl from your desk.',
        'Inflators: uncached database queries per request, redirect chains before the document, cold serverless starts, and no CDN. Fixes: cache HTML at the edge where content allows, keep redirects to one hop, and put static assets on long-lived immutable cache headers.',
      ]},
      { heading: 'Compression and caching', body: [
        'Brotli typically beats gzip by 15 to 25 percent on text at comparable settings, and every modern browser supports it over HTTPS. Enable Brotli first, gzip as fallback, and verify the Content-Encoding header on HTML, CSS, and JS — compression configured but not applied to HTML is a common miss.',
        'Pair compression with caching: hashed static assets get Cache-Control public, max-age=31536000, immutable; HTML gets short or revalidated caching (ETag or stale-while-revalidate) so deploys are not stuck behind stale pages.',
      ]},
      { heading: 'API and LLM latency, and measuring honestly', body: [
        'For APIs, budget latency per hop and measure p50 and p95, not averages: one slow query or third-party call dominates the tail. Parallelize independent calls, cache idempotent GETs, and set timeouts so a hung dependency cannot hang the page.',
        'LLM responses are latency-bound by generation: stream tokens so first output appears in hundreds of milliseconds, show progress honestly, and cache deterministic answers. Perceived speed is time to first useful output, not total completion.',
        'Measure with field data (CrUX, analytics RUM) at the 75th percentile over 28 days for Core Web Vitals, and use lab tools like Lighthouse to debug, not to declare victory. One fast run on office Wi-Fi proves almost nothing about a mid-range phone on 4G.',
      ]},
    ],
    quickReference: {
      title: 'Performance Thresholds',
      rows: [
        { key: 'LCP', value: 'Good under 2.5s (75th percentile)' },
        { key: 'CLS', value: 'Good under 0.1' },
        { key: 'INP', value: 'Good under 200ms' },
        { key: 'TTFB', value: 'Good under 800ms, excellent under 200ms' },
        { key: 'Compression', value: 'Brotli first, gzip fallback, verify headers' }
      ]
    },
    faqs: [
      { q: 'What is a good LCP score?', a: 'Under 2.5 seconds at the 75th percentile of real visits is good, 2.5 to 4 seconds needs improvement, and over 4 seconds is poor. Field data counts for rankings, not a single Lighthouse run.' },
      { q: 'What is a good TTFB?', a: 'Under 800ms is the good threshold and under 200ms is excellent. Judge it from real-user data by region; localhost or warm-cache numbers like 3ms do not represent distant users.' },
      { q: 'Brotli or gzip?', a: 'Brotli where supported — usually 15 to 25 percent smaller than gzip on text — with gzip as the fallback for older clients. Verify Content-Encoding on the actual HTML response.' },
      { q: 'Why is my Lighthouse score 100 but rankings and users still suffer?', a: 'Lighthouse is one lab run on fast hardware. Rankings and users use field data across real devices and networks, including INP from real interactions. Check CrUX or RUM at the 75th percentile.' }
    ]
  },
  {
    slug: 'css',
    title: 'Complete Guide to Modern CSS',
    description: 'CSS units (px, rem, em, vw, ch), gradients, architecture that scales, and animation performance — the parts of CSS that decide whether a UI holds together.',
    metaTitle: 'CSS Guide — Units, Gradients, Architecture & Animation',
    metaDescription: 'px vs rem vs em, fluid units with clamp, gradient syntax, scalable CSS architecture, and animating without jank. A practical modern CSS guide.',
    lastUpdated: '2026-12-22',
    icon: 'Palette',
    whatYouWillLearn: [
      'px, rem, em, %, vw/vh, and ch: which unit for which job',
      'Fluid type and spacing with clamp() instead of breakpoint jumps',
      'Linear, radial, and conic gradients, and animating them cheaply',
      'CSS architecture: layers, custom properties, and naming that scales',
      'Animation performance: transform and opacity vs layout properties'
    ],
    articleSlugs: [
      'px-to-rem-css-accessibility-guide'
    ],
    toolSlugs: [
      'css-generators',
      'css-formatter-minifier',
      'css-unit-converter',
      'px-rem-converter',
      'color-converter',
      'color-contrast',
    ],
    leadAnswer: 'Use rem for font sizes and spacing that should respect the user font-size setting (1rem is 16px by default, so 16px = 1rem and 24px = 1.5rem), px for borders and hairlines, em when a component should scale with its own font size, and clamp() with vw for fluid sizing between a floor and a ceiling. Architecture-wise, cascade layers plus custom properties beat specificity wars.',
    author: 'Abu Sufyan',
    sources: ['MDN Web Docs: CSS values and units', 'MDN Web Docs: Using CSS gradients', 'web.dev: Learn CSS'],
    sections: [
      { heading: 'Units: px, rem, em, and viewport units', body: [
        'rem is relative to the root font size, so layouts in rem scale when a user raises their browser font size — that is the accessibility argument for rem typography. em is relative to the element own font size, which compounds when nested; it suits component-internal spacing like button padding tied to button text.',
        'Viewport units size against the window: vw and vh, with svh, lvh, and dvh variants that account for mobile browser chrome showing and hiding. The ch unit is the width of the 0 glyph, handy for readable line length around 60 to 75ch. Percentages resolve against the containing block, except transforms, which use the element itself.',
        'Fluid sizing with clamp(min, preferred, max) — for example clamp(1rem, 0.5rem + 2vw, 2rem) — scales smoothly and removes most font-size media queries.',
      ]},
      { heading: 'Gradients and animating them', body: [
        'linear-gradient takes a direction and color stops; radial-gradient spreads from a center point; conic-gradient sweeps around a point, which is how pie charts and color wheels are drawn in pure CSS. Hard stops (two stops at the same position) make stripes and checkerboards.',
        'Animating background-position on an oversized gradient is cheap; animating the gradient stops themselves forces repaint every frame. For smooth motion, animate transform and opacity, which the compositor handles without layout or paint, and respect prefers-reduced-motion.',
      ]},
      { heading: 'Architecture that scales', body: [
        'Modern CSS architecture is mostly about controlling the cascade: @layer orders reset, base, components, and utilities so later layers win without specificity escalation. Custom properties carry design tokens (color, spacing, radius) and enable theming by redefining variables under a data-theme attribute.',
        'Naming still matters: a light convention like BEM or utility classes keeps selectors flat and predictable. The failure mode to avoid is deep descendant selectors and !important patches, which make every later change a negotiation with earlier CSS.',
        'Container queries size components by their container instead of the viewport, which is what component-based design actually wanted from media queries. Use media queries for page layout, container queries for reusable components.',
      ]},
      { heading: 'Performance rules', body: [
        'Animate transform and opacity only; width, height, top, and left trigger layout on every frame. will-change is a hint for known-heavy animations, not a default — overuse costs memory.',
        'Ship less CSS: remove unused rules, minify, and inline only critical above-the-fold styles. A formatter/minifier pass plus compression usually cuts CSS transfer by well over half.',
      ]},
    ],
    quickReference: {
      title: 'CSS Units at a Glance',
      rows: [
        { key: 'rem', value: 'Root-relative; type and spacing, respects user font size' },
        { key: 'em', value: 'Element font-relative; component-internal spacing' },
        { key: 'px', value: 'Borders, hairlines, fixed details' },
        { key: 'vw / svh / dvh', value: 'Viewport-relative; fluid and full-height layouts' },
        { key: 'clamp()', value: 'Fluid sizing between floor and ceiling' }
      ]
    },
    faqs: [
      { q: 'How many px is 1rem?', a: '16px at the default root font size. So 24px = 1.5rem, 32px = 2rem, and 14px = 0.875rem. If the root font size changes, rem values scale with it.' },
      { q: 'rem or em for font size?', a: 'rem for predictable, accessible sizing that follows the user root setting. em compounds through nesting, so reserve it for spacing inside a component that should scale with that component text.' },
      { q: 'Why is my gradient animation janky?', a: 'Animating gradient stops or background size repaints every frame. Animate background-position on an oversized gradient, or better, transform and opacity, which run on the compositor.' },
      { q: 'Do I still need BEM with cascade layers?', a: 'Layers control cascade order; naming controls predictability. Flat, single-class selectors (BEM or utilities) plus layers is the combination that scales without specificity wars.' }
    ]
  },
  {
    slug: 'api-testing',
    title: 'Complete Guide to API Testing with cURL',
    description: 'Convert cURL to Python, Node.js fetch, and PHP, debug CORS errors, and test REST endpoints from the browser or terminal.',
    metaTitle: 'API Testing Guide — cURL to Python, Node & PHP, CORS Fixes',
    metaDescription: 'Convert cURL commands to Python requests, Node.js fetch, and PHP, fix CORS errors, and test REST API endpoints without Postman.',
    lastUpdated: '2026-12-22',
    icon: 'Globe',
    whatYouWillLearn: [
      'Anatomy of a cURL command: method, headers, auth, and body',
      'cURL to Python requests, Node.js fetch, and PHP conversions',
      'Why CORS errors happen and how to fix them server-side',
      'Testing REST endpoints: status codes, headers, and payloads'
    ],
    articleSlugs: ['test-rest-api-endpoints-browser-no-postman', 'securing-json-apis'],
    toolSlugs: ['curl-converter', 'api-endpoint-verifier', 'http-headers-inspector', 'json-formatter',
      'http-status-codes',
      'timestamp-converter',
    ],
    leadAnswer: 'Most API debugging is three skills: reading a cURL command (method, URL, headers, body), translating it faithfully into your language (Python requests, Node.js fetch, or PHP), and recognizing browser-only failures like CORS, which are server header problems, not code problems. Master those and Postman becomes optional.',
    author: 'Abu Sufyan',
    sources: ['curl.se documentation', 'MDN: CORS', 'MDN: Fetch API'],
    sections: [
      { heading: 'Anatomy of a cURL command', body: [
        'curl -X POST https://api.example.com/users -H "Authorization: Bearer TOKEN" -H "Content-Type: application/json" -d \'{"name":"Ada"}\' breaks down as: -X sets the method (implied by -d, which defaults to POST), each -H adds a header, and -d sends the request body. Add -i to see response headers, -v for the full exchange including TLS, and -s to silence progress output in scripts.',
        'The two headers that cause most failures are Authorization (missing or expired token gives 401) and Content-Type (sending JSON without application/json often gives 400 or 415). When an API works in cURL but fails in code, diff these first.',
      ]},
      { heading: 'cURL to Python, Node.js, and PHP', body: [
        'Python requests: requests.post(url, headers={...}, json={...}) — use json= for a dict body so requests sets Content-Type and serializes for you; use data= only for form encoding. Node.js fetch (built in since Node 18): await fetch(url, { method, headers, body: JSON.stringify(...) }) — remember fetch does not throw on 404/500, check response.ok. PHP: use Guzzle (new Client, $client->post($url, [\'json\' => [...], \'headers\' => [...]])) or ext-curl with CURLOPT_POSTFIELDS and CURLOPT_HTTPHEADER.',
        'Translation traps are identical in every language: cURL -d sends application/x-www-form-urlencoded unless you set the JSON header, cookies from -b must become a Cookie header, and basic auth -u user:pass becomes an Authorization: Basic base64 header. A converter tool handles the mechanical parts; verify auth and content type by hand.',
      ]},
      { heading: 'CORS: the browser-only error', body: [
        'CORS (Cross-Origin Resource Sharing) is enforced by browsers, not servers: your API call succeeds in cURL and Postman but fails in the browser because the response lacks Access-Control-Allow-Origin for your origin. Non-simple requests (custom headers, JSON content type, methods beyond GET/HEAD/POST) first trigger a preflight OPTIONS request that must return Access-Control-Allow-Methods and Access-Control-Allow-Headers covering what you sent.',
        'The fix is always server-side: allow the specific origin (not * when credentials are involved), echo allowed headers, and handle OPTIONS. Adding CORS headers in frontend code, or disabling browser security, only hides the problem from yourself.',
      ]},
      { heading: 'Testing REST endpoints without Postman', body: [
        'A minimal test loop: send the request, check the status code class (2xx success, 3xx redirect, 4xx your fault, 5xx server fault), inspect response headers (Content-Type, cache, rate-limit), then validate the JSON body shape. Browser-based testers run fetch from your machine, so they inherit CORS rules; server-side checkers do not, which is why the same endpoint can pass in one and fail in the other.',
        'Keep a saved cURL command per endpoint as your regression test: it is portable, diffable in git, and paste-able into bug reports. Redact tokens before sharing.',
      ]},
    ],
    quickReference: {
      title: 'cURL Flags That Matter',
      rows: [
        { key: '-X POST', value: 'Set HTTP method' },
        { key: '-H "Name: value"', value: 'Add a request header' },
        { key: '-d \'{...}\'', value: 'Send body (implies POST)' },
        { key: '-i / -v', value: 'Show response headers / verbose exchange' },
        { key: '-u user:pass', value: 'Basic auth' },
        { key: '-L', value: 'Follow redirects' }
      ]
    },
    faqs: [
      { q: 'How do I convert cURL to Python requests?', a: 'Map -X to the requests method, -H pairs to a headers dict, and -d JSON to json={...}. For example: requests.post(url, headers={"Authorization": "Bearer T"}, json={"name": "Ada"}).' },
      { q: 'Why does my API work in cURL but fail in the browser?', a: 'Almost always CORS: browsers block reading cross-origin responses without Access-Control-Allow-Origin. cURL is not a browser, so it never enforces CORS. Fix the headers on the server.' },
      { q: 'Does fetch throw on a 500 error?', a: 'No. fetch only rejects on network failure. Check response.ok or response.status yourself before parsing the body.' },
      { q: 'How do I test an API without Postman?', a: 'Use cURL in a terminal, your browser devtools Network tab (right-click, copy as cURL), or an online endpoint tester. Save the working cURL command as your repeatable test.' }
    ]
  },
  {
    slug: 'uuid',
    title: 'Complete Guide to UUIDs',
    description: 'UUID v4 vs v7, database primary keys, collision math, and privacy: when each version is the right choice.',
    metaTitle: 'UUID Guide — v4 vs v7, Database Keys & Collision Risk',
    metaDescription: 'UUID v4 vs v7 explained: randomness, time ordering, database index performance, collision probability, and privacy trade-offs.',
    lastUpdated: '2026-12-22',
    icon: 'Hash',
    whatYouWillLearn: [
      'UUID structure: 128 bits, version and variant nibbles',
      'v4 (random) vs v7 (time-ordered) and when to use each',
      'Why v7 suits database primary keys and v4 suits public IDs',
      'Collision probability and what a UUID leaks about you'
    ],
    articleSlugs: ['uuid-v7-database-primary-key-generator'],
    toolSlugs: ['bulk-uuid-v4-v7-generator'],
    leadAnswer: 'A UUID is a 128-bit identifier written as 32 hex digits in five groups. Version 4 is fully random (122 random bits) and leaks nothing; version 7 (RFC 9562) embeds a millisecond timestamp first, so IDs sort by creation time and insert efficiently into database indexes — at the cost of revealing when each ID was created.',
    author: 'Abu Sufyan',
    sources: ['RFC 9562 (UUIDs)', 'RFC 4122 (obsoleted by RFC 9562)'],
    sections: [
      { heading: 'UUID anatomy', body: [
        'Example: 550e8400-e29b-41d4-a716-446655440000. The first digit of the third group is the version (4 here, 7 for time-ordered). The first digit of the fourth group is the variant, almost always 8, 9, a, or b for RFC-style UUIDs. Everything else is version-specific payload.',
        'Store UUIDs as a native uuid type or 16-byte binary in databases, not as 36-character strings: half the size, faster comparisons, and no case-sensitivity surprises.',
      ]},
      { heading: 'v4 vs v7', body: [
        'v4 draws 122 bits from a cryptographic random generator. Collision risk is negligible: you would need about 2.7 quintillion UUIDs for a 50% chance of one collision. Use v4 for public-facing IDs, tokens-adjacent identifiers, and anything where creation time should stay private.',
        'v7 puts a 48-bit Unix millisecond timestamp in the most significant bits, then randomness. IDs generated later sort after earlier ones, which makes B-tree inserts append-mostly instead of scattering across the index — the main reason v7 is recommended for database primary keys. The trade-off: anyone seeing a v7 UUID knows when it was created, to the millisecond.',
      ]},
      { heading: 'Privacy and generation', body: [
        'Older v1 UUIDs embedded the generating machine MAC address; v4 and v7 do not. But where you generate matters: a server-side generator logs every ID it issues, while client-side generation with crypto.randomUUID() (v4) or a local v7 implementation keeps IDs off the wire until you use them.',
        'Never use Math.random() for UUIDs: it is not cryptographically secure and its output is predictable. crypto.randomUUID() is built into modern browsers and Node.js.',
      ]},
    ],
    quickReference: {
      title: 'UUID Versions at a Glance',
      rows: [
        { key: 'v4', value: 'Random; public IDs, privacy-sensitive' },
        { key: 'v7', value: 'Time-ordered; database primary keys' },
        { key: 'v1', value: 'Legacy; leaks MAC address, avoid' },
        { key: 'Storage', value: '16-byte binary / native uuid type' }
      ]
    },
    faqs: [
      { q: 'Should I use UUID v4 or v7 as a database primary key?', a: 'v7. Its time-ordered prefix keeps index inserts append-mostly, avoiding the page splits and cache churn random v4 keys cause in B-tree indexes.' },
      { q: 'Can two UUID v4s collide?', a: 'Practically no. With 122 random bits, generating a billion UUIDs per second for 85 years gives roughly a 50% chance of a single collision.' },
      { q: 'Does a UUID reveal when it was created?', a: 'v7 yes, to the millisecond, by design. v4 reveals nothing. Choose based on whether creation time is sensitive.' },
      { q: 'Is it safe to generate UUIDs in the browser?', a: 'Yes with crypto.randomUUID() or a CSPRNG-backed library. Avoid Math.random()-based generators, and prefer client-side generation so IDs are not logged by a generator server.' }
    ]
  },
  {
    slug: 'diff',
    title: 'Complete Guide to Diff and Unified Diff Format',
    description: 'How diff algorithms work, how to read unified diff hunks, and how to compare text and code accurately.',
    metaTitle: 'Diff Guide — Unified Diff Format & How Diff Algorithms Work',
    metaDescription: 'Read unified diffs (+, -, @@ hunks), understand the Myers algorithm, and compare text or code without false differences.',
    lastUpdated: '2026-12-22',
    icon: 'GitCompare',
    whatYouWillLearn: [
      'Reading unified diff: ---, +++, @@ hunks, context lines',
      'How the Myers algorithm finds a minimal edit script',
      'Line diff vs word diff vs character diff',
      'False differences: whitespace, line endings, trailing newline'
    ],
    articleSlugs: ['how-diff-algorithms-work-myers'],
    toolSlugs: ['diff-checker', 'code-diff'],
    leadAnswer: 'A diff is a minimal edit script turning one text into another. Unified diff format writes it as hunks: @@ -a,b +c,d @@ headers, lines prefixed - (removed), + (added), or a space (context). The Myers algorithm finds that script in O(ND) time, which is why git diff is fast even on large files.',
    author: 'Abu Sufyan',
    sources: ['GNU diffutils manual: Unified Format', 'Myers 1986: An O(ND) Algorithm and Its Variations'],
    sections: [
      { heading: 'Reading a unified diff', body: [
        'The header --- a/file and +++ b/file names the old and new versions. Each hunk starts with @@ -start,count +start,count @@: the first pair locates the hunk in the old file, the second in the new file. Inside, - lines exist only in the old file, + lines only in the new, and space-prefixed lines are unchanged context (three lines by default).',
        'A changed line appears as one - line followed by one + line. There is no explicit "modified" marker; pairing them up is the reader\'s job, which is why side-by-side diff views highlight within-line changes separately.',
      ]},
      { heading: 'How the algorithm works', body: [
        'Diff is a shortest-edit problem: delete and insert as few lines as possible to transform A into B. The Myers O(ND) algorithm explores edit graphs diagonally, where N is total lines and D is the size of the edit script — small changes in big files are found almost instantly. Git also offers patience and histogram algorithms, which anchor on unique lines and often produce more readable hunks for code.',
        'Minimal is not always most readable: moving a function can render as delete-plus-insert in a confusing place. When a diff looks wrong, try a different algorithm before assuming the change is wrong.',
      ]},
      { heading: 'Choosing granularity and avoiding false diffs', body: [
        'Line diff suits code; word diff suits prose; character diff suits short strings, passwords, and config values. The classic false differences are CRLF vs LF line endings, trailing whitespace, a missing final newline ("\\ No newline at end of file"), and tabs vs spaces. Normalize those before comparing, or every line shows as changed.',
        'For privacy, diff locally: pasting proprietary code or secrets into a server-side diff tool sends both versions off your machine. Client-side diff tools compute in the browser.',
      ]},
    ],
    quickReference: {
      title: 'Unified Diff Symbols',
      rows: [
        { key: '--- / +++', value: 'Old file / new file headers' },
        { key: '@@ -a,b +c,d @@', value: 'Hunk location in old and new file' },
        { key: '- line', value: 'Removed line' },
        { key: '+ line', value: 'Added line' },
        { key: '  line', value: 'Unchanged context line' }
      ]
    },
    faqs: [
      { q: 'What does @@ -1,3 +1,4 @@ mean?', a: 'The hunk starts at line 1 of the old file and covers 3 lines; in the new file it starts at line 1 and covers 4 lines. The extra line is an addition inside the hunk.' },
      { q: 'Why does every line show as changed?', a: 'Usually line endings (CRLF vs LF) or whitespace conversion. Normalize line endings and check trailing whitespace before diffing.' },
      { q: 'Line diff or word diff for documents?', a: 'Word diff for prose, where one changed word should not flag a whole paragraph. Line diff for code, where lines are the unit of change.' },
      { q: 'Is it safe to diff code online?', a: 'Only with a client-side tool that computes in your browser. Server-side diff tools receive both versions of your code.' }
    ]
  },
  {
    slug: 'accessibility',
    title: 'Complete Guide to Web Accessibility',
    description: 'WCAG contrast ratios, keyboard navigation, semantic HTML, and focus states: the checks that catch most accessibility failures.',
    metaTitle: 'Web Accessibility Guide — WCAG Contrast, Keyboard & Semantics',
    metaDescription: 'Meet WCAG 2.2 AA: 4.5:1 text contrast, keyboard access, visible focus, semantic HTML, and alt text, with practical checks.',
    lastUpdated: '2026-12-22',
    icon: 'Accessibility',
    whatYouWillLearn: [
      'WCAG levels A, AA, AAA and which to target',
      'Contrast ratios: 4.5:1 normal text, 3:1 large text and UI',
      'Keyboard navigation and visible focus indicators',
      'Semantic HTML, labels, and alt text that actually help'
    ],
    articleSlugs: ['wcag-color-contrast-requirements-2026', 'px-to-rem-css-accessibility-guide'],
    toolSlugs: ['color-contrast',
      'color-converter',
    ],
    leadAnswer: 'Web accessibility (WCAG 2.2 AA, the legal baseline in most jurisdictions) comes down to four checks most sites fail: text contrast at least 4.5:1 (3:1 for large text), everything operable by keyboard with a visible focus indicator, semantic HTML so assistive tech can parse the page, and text alternatives for images and controls.',
    author: 'Abu Sufyan',
    sources: ['W3C: WCAG 2.2', 'MDN: Accessibility'],
    sections: [
      { heading: 'WCAG levels and contrast', body: [
        'WCAG conformance levels are A (minimum), AA (the standard target; referenced by the ADA, Section 508, and the European Accessibility Act), and AAA (enhanced, rarely required site-wide). Contrast is a luminance ratio from 1:1 to 21:1: AA requires 4.5:1 for normal text, 3:1 for large text (18pt, or 14pt bold), and 3:1 for UI components and focus indicators.',
        'Light gray placeholder-style text on white is the most common failure. Check pairs with a contrast tool during design, not after launch; brand colors often need a darker text variant.',
      ]},
      { heading: 'Keyboard and focus', body: [
        'Every interactive element must be reachable and operable with Tab, Shift+Tab, Enter, Space, and arrow keys where the pattern expects them. divs with click handlers are invisible to keyboards; use button and a elements, which bring focusability and key handling for free.',
        'Never remove the focus outline without replacing it: :focus-visible styles with at least 3:1 contrast against adjacent colors are an AA requirement. Test by tabbing through the page yourself; if you cannot tell where you are, neither can a keyboard user.',
      ]},
      { heading: 'Semantics, labels, and alt text', body: [
        'Use landmarks (header, nav, main, footer), one h1, and headings in order: screen reader users navigate by headings the way sighted users scan. Every form input needs a programmatically associated label element; placeholder text is not a label and disappears while typing.',
        'Alt text describes the image\'s purpose, not its appearance: alt="Sales rose 20% in Q3" beats alt="bar chart". Decorative images get empty alt="" so assistive tech skips them. Icon-only buttons need an aria-label naming the action.',
      ]},
      { heading: 'Motion, targets, and text scaling', body: [
        'Respect prefers-reduced-motion for animation, keep touch targets at least 24x24 CSS pixels (44x44 is the comfortable guideline), and size text in rem so browser font settings scale it. Content must survive 200% zoom without horizontal scrolling or clipped controls.',
      ]},
    ],
    quickReference: {
      title: 'WCAG AA Numbers',
      rows: [
        { key: 'Normal text contrast', value: '4.5:1 minimum' },
        { key: 'Large text / UI contrast', value: '3:1 minimum' },
        { key: 'Focus indicator', value: 'Visible, 3:1 against adjacent colors' },
        { key: 'Target size (AA minimum)', value: '24x24 CSS px' },
        { key: 'Text resize', value: '200% without loss of content' }
      ]
    },
    faqs: [
      { q: 'What contrast ratio does WCAG AA require?', a: '4.5:1 for normal text, 3:1 for large text (18pt or 14pt bold) and for UI components and focus indicators.' },
      { q: 'Is AA or AAA the right target?', a: 'AA. It is the level laws and procurement rules reference. AAA site-wide is usually impractical (7:1 text contrast); apply AAA selectively where cheap.' },
      { q: 'How do I test keyboard accessibility?', a: 'Unplug the mouse and Tab through the page. You should reach every control in a logical order, always see the focus indicator, and activate everything with Enter or Space.' },
      { q: 'Does alt text help SEO?', a: 'It helps image search and accessibility directly; for page ranking it is at most a minor signal. Write it for users who cannot see the image.' }
    ]
  },
  {
    slug: 'privacy',
    title: 'Privacy-First Developer Tools: The Client-Side Guide',
    description: 'Why server-side online tools leak the data you paste into them, how client-side processing works, and how to verify a tool never sends your input anywhere.',
    metaTitle: 'Client-Side Tools & Privacy Guide — Verify Before You Paste',
    metaDescription: 'Are online developer tools safe? How server-side tools log your JSON, JWTs and keys, how client-side tools avoid it, and the Network-tab check that proves it.',
    lastUpdated: '2026-12-22',
    icon: 'Lock',
    whatYouWillLearn: [
      'Where pasted data goes in a server-side tool: logs, RAM, analytics',
      'How client-side tools process locally with JavaScript, WASM and Web Workers',
      'The two-minute verification: Network tab and airplane-mode audit',
      'Why client-side is necessary but not sufficient for safety'
    ],
    articleSlugs: ['privacy-first-web-development', 'how-to-remove-exif-data-online'],
    toolSlugs: ['hash-generator', 'password-entropy-tester', 'base64-encoder-decoder', 'jwt-decoder-generator'],
    leadAnswer: 'An online tool is only as private as where it computes. Server-side tools receive everything you paste — production JSON, JWTs, Base64 credentials — into their logs, memory and analytics. Client-side tools run the same logic in your browser, so the input never leaves your machine. You do not have to take that on faith: the DevTools Network tab shows every request a page makes while you use it.',
    author: 'Abu Sufyan',
    sources: ['MDN: Web Crypto API', 'MDN: Content Security Policy', 'W3C: Service Workers', 'OWASP: Sensitive Data Exposure'],
    sections: [
      { heading: 'Server-side tools leak by design', body: [
        'When a formatter, decoder or generator processes on a server, your input travels over the network and exists in that server\'s request handling, application logs, error traces, load-balancer logs and often third-party analytics or session-replay scripts. The operator may honestly intend to store nothing, but the data has still left your control and passed through systems you cannot audit.',
        'The risky pastes are routine: a production JSON payload with customer records into a formatter, a live JWT into a decoder (the token itself is a credential until it expires), a Base64 blob that decodes to an API key, a regex tested against real log lines. Each is a small, unrecorded data transfer to an unknown party — the pattern behind many accidental disclosures.',
      ]},
      { heading: 'What client-side processing actually means', body: [
        'A client-side tool ships its logic to your browser as JavaScript or WebAssembly and computes locally: parsing, formatting, hashing and encoding happen in your machine\'s memory, with Web Workers keeping heavy work off the UI thread. Done properly there is no request carrying your input at all, which also means no network latency, no upload size limits, and — with a service worker caching the app — the tool keeps working offline.',
        'Cryptography is where implementation quality shows. Passwords, tokens and keys must come from the Web Crypto API (crypto.getRandomValues or crypto.randomUUID), which draws on the operating system entropy pool. Math.random is a predictable pseudo-random generator and is never acceptable for secrets, however convenient it looks in sample code.',
      ]},
      { heading: 'Verify before you paste: the two-minute audit', body: [
        'Open DevTools, go to the Network tab, clear it, then use the tool with dummy data. A genuinely client-side tool makes no request containing your input when you click format, decode or generate — at most you will see the page assets load once. If a POST fires on every keystroke or button press, your data is leaving, whatever the marketing copy says.',
        'The airplane-mode audit is the blunt version: load the tool, disconnect from the network, and use it. If it still works, processing is local. Also check what else the page loads: analytics, ads and chat widgets are third-party scripts with full access to the page, including your pasted text, unless a strict Content Security Policy restricts them. And a tool that saves your input to localStorage has merely moved the exposure — localStorage is readable by any script on the origin, so secrets should not be persisted there.',
      ]},
      { heading: 'Privacy as architecture, not a promise', body: [
        'The durable fix is data minimization by architecture: if the server never receives the data, it cannot log, leak or be compelled to produce it, and whole categories of compliance overhead (retention, deletion, breach notification for that data) shrink because there is nothing to retain. That is privacy-by-design in its most concrete form, and it is why the same standard should apply consistently across every tool in a suite rather than as a per-page claim.',
        'Client-side is not automatically safe, though. Cross-site scripting on the tool page, a compromised third-party script, or a malicious browser extension can still read what you paste. Prefer tools with a restrictive CSP, few third-party scripts, and a named operator; for the most sensitive material, a local CLI (jq, openssl, base64) removes the browser from the equation entirely.',
      ]},
    ],
    quickReference: {
      title: 'Client-Side Verification Checklist',
      rows: [
        { key: 'Network tab', value: 'No request carries your input while using the tool' },
        { key: 'Airplane mode', value: 'Tool still works after load, offline' },
        { key: 'Third-party scripts', value: 'Few or none; strict Content Security Policy' },
        { key: 'Randomness', value: 'crypto.getRandomValues, never Math.random' },
        { key: 'Persistence', value: 'Secrets not saved to localStorage' }
      ]
    },
    faqs: [
      { q: 'Are online developer tools safe to use?', a: 'It depends where they compute. Server-side tools receive everything you paste into their infrastructure and logs. Client-side tools process in your browser and send nothing. Verify with the Network tab before pasting anything sensitive.' },
      { q: 'Can an online JSON formatter steal my data?', a: 'A server-side one receives your full payload by design, and it can be logged or retained regardless of stated policy. A client-side formatter never transmits it. The same applies to JWT decoders and Base64 tools — a pasted token or encoded key is a live credential.' },
      { q: 'How do I verify a tool is really client-side?', a: 'Clear the DevTools Network tab, use the tool with dummy data, and confirm no request carries your input. Then load the page, go offline, and confirm it still works. Both checks together take about two minutes.' },
      { q: 'Does client-side processing make a tool completely safe?', a: 'No. XSS flaws, third-party scripts on the page, and malicious extensions can still read pasted data. Client-side removes the server from the trust equation; a strict CSP and minimal third-party scripts handle much of the rest. For top-sensitivity data, use a local CLI.' }
    ]
  },
  {
    slug: 'devtools',
    title: 'Complete Guide to Browser DevTools',
    description: 'Chrome, Firefox and Safari developer tools: inspect elements, debug JavaScript with breakpoints, read the Network tab, and the shortcuts worth memorizing.',
    metaTitle: 'Browser DevTools Guide — Inspect, Debug & Shortcuts',
    metaDescription: 'Open and use Chrome, Firefox and Safari DevTools: Elements, Console, Sources breakpoints, Network tab, device emulation, and essential keyboard shortcuts.',
    lastUpdated: '2026-12-22',
    icon: 'Code2',
    whatYouWillLearn: [
      'Opening DevTools in Chrome, Firefox and Safari',
      'The panels that matter: Elements, Console, Sources, Network, Application',
      'Debugging JavaScript with breakpoints instead of console.log',
      'Shortcuts: inspect element, command menu, file search, hard reload'
    ],
    articleSlugs: ['how-to-use-devtools-network-tab'],
    toolSlugs: ['json-formatter', 'http-headers-inspector', 'base64-encoder-decoder', 'jwt-decoder-generator',
      'timestamp-converter',
      'http-status-codes',
    ],
    leadAnswer: 'Browser DevTools are built into Chrome, Firefox and Safari: press F12 or Ctrl+Shift+I (Cmd+Option+I on Mac) to open them. Five panels cover most work — Elements for HTML/CSS, Console for JavaScript, Sources for breakpoints, Network for requests, and Application for storage — and a handful of shortcuts (inspect element, command menu, file search) make them fast.',
    author: 'Abu Sufyan',
    sources: ['Chrome DevTools documentation (developer.chrome.com)', 'MDN: What are browser developer tools?', 'Firefox DevTools documentation (firefox-source-docs.mozilla.org)'],
    sections: [
      { heading: 'Opening DevTools and the main panels', body: [
        'Chrome and Edge: F12 or Ctrl+Shift+I (Cmd+Option+I on Mac). Firefox: F12 or Ctrl+Shift+I as well. Safari: enable the Develop menu in Settings, then Cmd+Option+I; inspect element is Cmd+Option+C. Right-clicking any element and choosing Inspect opens DevTools focused on that node in every browser.',
        'Elements shows the live DOM and applied CSS — edit styles inline to test fixes before touching code. Console runs JavaScript in page context and logs errors. Sources holds your files and breakpoints. Network records every request with status, timing and payload. Application shows cookies, localStorage and service workers. Performance and Memory matter when a page is slow or leaking, not for everyday debugging.',
      ]},
      { heading: 'Inspecting and debugging JavaScript', body: [
        'In Elements, the selected node is available in the Console as $0, and $$(\'selector\') is shorthand for querySelectorAll. Style edits in the Styles pane are live but temporary; copy the winning values back into your source.',
        'For logic bugs, set breakpoints in Sources (click a line number, or add a debugger statement) and step through with F10 (step over) and F11 (step into) while watching scope variables — this beats scattering console.log and reloading. Conditional breakpoints pause only when an expression is true, and the pause-on-exceptions toggle stops at the throw site. Local Overrides (Chrome) or persistent edits let you test a fix against the live site across reloads. The device toolbar (Ctrl+Shift+M) emulates mobile viewports, touch and network throttling.',
      ]},
      { heading: 'The Network tab in brief', body: [
        'Network answers three questions: did the request happen, what did the server say, and where did the time go. Filter by Fetch/XHR to see API calls, read the status code first (401/403 auth, 404 wrong URL, 500 server fault, CORS errors are browser-enforced and fixed server-side), then check headers and the response body. The waterfall shows DNS, connection, waiting (TTFB) and download phases, which separates a slow server from a heavy payload.',
        'Right-click any request to copy it as a cURL command for terminal reproduction, use Disable cache plus a hard reload (Ctrl+Shift+R) when stale assets confuse you, and throttle to Slow 4G to see what mobile users experience. The linked Network-tab article goes deeper on filtering, preflight requests and blocking requests to test failure states.',
      ]},
      { heading: 'Shortcuts worth memorizing', body: [
        'Ctrl+Shift+C (Cmd+Option+C) toggles inspect-element mode; Ctrl+Shift+J opens straight to the Console. Inside DevTools, Ctrl+Shift+P opens the command menu — type to run anything, including screenshot capture and panel switching — and Ctrl+P fuzzy-searches project files. Esc toggles the console drawer from any panel, and Ctrl+F searches within the current panel.',
        'Firefox mirrors most Chrome bindings; Safari differs more (Cmd+Option+C inspect, Cmd+Option+I console) and its shortcuts only work after enabling the Develop menu. If F12 triggers a laptop function key instead, use the Ctrl+Shift+I combination or right-click Inspect. Chrome lets you remap DevTools shortcuts in Settings if the defaults clash with your OS.',
      ]},
    ],
    quickReference: {
      title: 'Essential DevTools Shortcuts',
      rows: [
        { key: 'F12 / Ctrl+Shift+I', value: 'Open DevTools (Cmd+Option+I on Mac)' },
        { key: 'Ctrl+Shift+C', value: 'Inspect element mode' },
        { key: 'Ctrl+Shift+J', value: 'Open Console directly' },
        { key: 'Ctrl+Shift+P', value: 'Command menu' },
        { key: 'Ctrl+P', value: 'Search project files' },
        { key: 'Ctrl+Shift+R', value: 'Hard reload, bypass cache' },
        { key: 'Ctrl+Shift+M', value: 'Toggle device toolbar' },
        { key: 'Esc', value: 'Toggle console drawer' }
      ]
    },
    faqs: [
      { q: 'How do I open developer tools in Chrome?', a: 'Press F12 or Ctrl+Shift+I (Cmd+Option+I on Mac), or right-click the page and choose Inspect. Ctrl+Shift+J opens DevTools directly on the Console panel.' },
      { q: 'How do I clear cache and hard reload with DevTools?', a: 'With DevTools open, right-click the reload button and choose Empty Cache and Hard Reload, or press Ctrl+Shift+R. Ticking Disable cache in the Network tab prevents caching while DevTools stays open.' },
      { q: 'Can DevTools simulate a mobile device?', a: 'Yes. The device toolbar (Ctrl+Shift+M) emulates viewport size, device pixel ratio, touch input and network throttling. It approximates layout and performance; real-device testing still catches browser-engine differences.' },
      { q: 'How do I pause JavaScript execution to inspect state?', a: 'Set a breakpoint in the Sources panel by clicking a line number, or add a debugger statement in code. Execution pauses there and you can inspect scope variables and step with F10/F11.' }
    ]
  },
  {
    slug: 'devops',
    title: 'DevOps & Deployment Architecture Guide',
    description: 'Microservices vs monolith trade-offs, bounded contexts and sagas, Docker Compose, Nginx reverse proxies, Kubernetes YAML, and edge computing with V8 isolates.',
    metaTitle: 'DevOps Guide — Microservices, Docker, Kubernetes & Edge',
    metaDescription: 'When microservices help and when they hurt, saga consistency, Docker Compose vs Kubernetes, Nginx reverse proxies, and edge computing trade-offs explained.',
    lastUpdated: '2026-12-22',
    icon: 'Network',
    whatYouWillLearn: [
      'Monolith vs microservices: bounded contexts, data ownership, distributed monolith trap',
      'Distributed consistency with sagas, plus tracing and mTLS between services',
      'Deployment shapes: Docker Compose, Nginx reverse proxy, Kubernetes manifests',
      'Edge computing: anycast, V8 isolates vs containers, CAP and eventual consistency'
    ],
    articleSlugs: ['docker-compose-generator-tutorial', 'nginx-config-generator-reverse-proxy', 'kubernetes-yaml-validator-guide', 'dns-propagation-how-long-check'],
    toolSlugs: ['docker-compose-gen', 'dockerfile-generator', 'nginx-generator', 'k8s-yaml-validator', 'cron-to-k8s',
      'yaml-formatter',
      'subnet-calculator',
    ],
    leadAnswer: 'Start with a modular monolith and split services only where independent scaling or deployment is worth the network cost. Microservices buy fault isolation and autonomous deploys, but every boundary adds distributed transactions, tracing and operational overhead. The same trade-off runs through deployment: Docker Compose for one host, Kubernetes for many, Nginx in front either way, and edge runtimes when distance to the user is the bottleneck.',
    author: 'Abu Sufyan',
    sources: ['Kubernetes documentation (kubernetes.io)', 'Docker Compose documentation (docs.docker.com)', 'NGINX documentation (nginx.org)', 'OpenTelemetry documentation (opentelemetry.io)', 'Cloudflare Workers documentation: How Workers works'],
    sections: [
      { heading: 'Monolith vs microservices: split on bounded contexts', body: [
        'A monolith keeps calls in-process and data in one database, so a transaction either commits or rolls back and debugging means reading one log. Its failure mode is coupling: one slow subsystem can exhaust shared threads and connection pools and take unrelated features down with it, and every change deploys together.',
        'Microservices answer that with boundaries drawn on domain-driven-design bounded contexts: each service owns its data exclusively and other services reach it only through APIs or events, never through shared tables or back-door SQL joins. Two services writing the same tables is a distributed monolith — network latency and partial failure on top of the same coupling. Split where a part genuinely needs independent scaling, deployment cadence or fault isolation; a small team with one product usually ships faster as a modular monolith with clean internal boundaries that can be extracted later.',
      ]},
      { heading: 'Consistency, tracing and trust between services', body: [
        'Across service databases there is no single ACID transaction, and two-phase commit locks resources across the network. The saga pattern replaces it with a sequence of local transactions, each with a compensating action that undoes it semantically — cancel the order, refund the payment, release the reservation — so a failure midway restores eventual consistency instead of rolling back. In choreography, services react to events on a broker: decoupled, but the overall flow is hard to follow. In orchestration, a central coordinator commands each step and its compensation: easier to trace, but the coordinator is a critical component to run well. Either way, steps must be idempotent, because retries will deliver some of them twice.',
        'Observability is a prerequisite, not an add-on. With OpenTelemetry, the entry point starts a trace and every service propagates the trace context header on outgoing HTTP or gRPC calls, so one request can be followed across containers to the hop that added the latency or returned the error. Service-to-service traffic also crosses a real network now, so encrypt and authenticate it — mutual TLS, often via a service mesh sidecar, gives each workload an identity instead of trusting anything inside the perimeter.',
      ]},
      { heading: 'Deployment shapes: Compose, Nginx, Kubernetes', body: [
        'Docker Compose describes a multi-container stack — services, volumes, networks, healthchecks — in one YAML file and runs it on a single host. That is the right size for local development, staging and small production deployments. The linked Compose tutorial covers scaffolding services and healthchecks, and the generator tools produce a starting file you then review.',
        'Kubernetes is the multi-host answer: declarative manifests for Deployments, Services and CronJobs, with scheduling, rolling updates and self-healing, at the cost of a much larger operational surface. Validate manifests before applying them — a wrong apiVersion or indentation error fails at deploy time, not build time; the linked YAML validator guide covers the checks, and kubectl apply --dry-run=server catches schema problems against the real cluster. In front of either shape, Nginx commonly terminates TLS and reverse-proxies to the app, handling caching, request-size limits and header forwarding; the linked Nginx guide walks through that configuration.',
      ]},
      { heading: 'Edge computing: moving code to the user', body: [
        'Distance is latency no code optimization removes: a round trip across an ocean costs tens of milliseconds in fiber before any processing. Edge platforms deploy your code to points of presence near users and use anycast routing so each request lands on a nearby node, which cuts time to first byte for global audiences.',
        'The runtime model differs from containers. Platforms such as Cloudflare Workers run V8 isolates — sandboxed contexts inside a shared process — instead of a container per instance, so startup is fast and there is effectively no cold start, but there is no filesystem, no raw sockets and no full Node.js standard library; code must use web-standard APIs like fetch. State is the harder constraint: under the CAP theorem a globally replicated store that stays available during partitions must accept eventual consistency, resolving concurrent writes with rules such as last-write-wins or CRDTs. Edge fits auth checks, routing, personalization and cache logic well; heavy compute and strongly consistent writes still belong in a region.',
      ]},
    ],
    quickReference: {
      title: 'Architecture Decision Cheatsheet',
      rows: [
        { key: 'Modular monolith', value: 'Default start; one deploy, ACID transactions, split later' },
        { key: 'Microservices', value: 'Independent scale/deploy per bounded context; saga + tracing required' },
        { key: 'Docker Compose', value: 'Multi-container stack on one host; dev, staging, small prod' },
        { key: 'Kubernetes', value: 'Multi-host scheduling and self-healing; higher ops cost' },
        { key: 'Nginx reverse proxy', value: 'TLS termination, caching, routing in front of the app' },
        { key: 'Edge isolates', value: 'Code near users, web APIs only, eventual consistency for state' }
      ]
    },
    faqs: [
      { q: 'When should a monolith become microservices?', a: 'When a specific part needs independent scaling, deployment or fault isolation and the team can operate distributed systems: tracing, service discovery, and eventual consistency. Splitting earlier usually trades simple in-process calls for network failure modes without a payoff.' },
      { q: 'What is a distributed monolith?', a: 'Services that are deployed separately but still coupled — typically sharing one database or requiring lockstep releases. You pay microservices costs (latency, partial failure) while keeping monolith coupling. Each service owning its data exclusively is the test.' },
      { q: 'Docker Compose or Kubernetes?', a: 'Compose runs a container stack on one host from a single YAML file and suits development and small deployments. Kubernetes schedules containers across hosts with rolling updates and self-healing, and suits larger production systems willing to carry its operational complexity.' },
      { q: 'What is the difference between V8 isolates and containers?', a: 'A container packages an app with its own filesystem and runtime processes. A V8 isolate is a sandboxed JavaScript context inside a shared process, so edge platforms start it almost instantly, but it has no filesystem or full Node.js APIs — only web-standard APIs such as fetch.' }
    ]
  },
  {
    slug: 'wordpress',
    title: 'WordPress Permalinks, REST API & Export Guide',
    description: 'Choosing a permalink structure, migrating URLs with 301 redirects, exporting posts and orders through the WordPress REST API to CSV, and authenticating safely.',
    metaTitle: 'WordPress Guide — Permalinks, REST API & CSV Export',
    metaDescription: 'Best WordPress permalink structure, how to change permalinks with 301 redirects, and how to export WordPress data to CSV via the REST API without a plugin.',
    lastUpdated: '2026-12-22',
    icon: 'Settings',
    whatYouWillLearn: [
      'Permalink structures compared: plain, day and name, post name, category-based',
      'Changing permalinks safely with server-level 301 redirects',
      'Exporting via the REST API: endpoints, per_page limits, pagination headers',
      'Authentication: application passwords and WooCommerce keys, least privilege'
    ],
    articleSlugs: ['wordpress-cron-vs-linux-cron'],
    toolSlugs: ['slug-generator', 'htaccess-generator', 'csv-json-xml-converter'],
    leadAnswer: 'Use the Post name permalink structure (/%postname%/) for most sites: clean, stable URLs that do not change when you recategorize or update a post. If you change structure on a live site, 301-redirect every old pattern at server level first. For data export, skip heavy plugins: the REST API at /wp-json/wp/v2/ returns JSON you can paginate through and convert to CSV locally.',
    author: 'Abu Sufyan',
    sources: ['WordPress.org: Permalinks', 'WordPress REST API Handbook (developer.wordpress.org)', 'WordPress.org: Application Passwords', 'WooCommerce REST API documentation'],
    sections: [
      { heading: 'Permalink structures compared', body: [
        'WordPress default Plain structure (?p=123) always works but produces opaque URLs that are hard to read, share and cache. Day and name (/2026/05/18/post-name/) suits high-volume news archives, yet bakes the publication date into every URL, so updated evergreen content still looks old in search results. Category-based structures (/%category%/%postname%/) add topical context but bind the URL to taxonomy: move a post to another category and its URL changes, breaking existing links unless each move gets a redirect.',
        'Post name (/%postname%/) is the standard recommendation: short, keyword-bearing and stable across category and date changes. Mechanically, clean URLs work because the web server rewrites them to index.php — Apache via the mod_rewrite block WordPress writes into .htaccess, Nginx via a try_files rule — and WordPress then resolves the slug against the posts table. Keep slugs short and descriptive when publishing; the slug generator tool normalizes titles into URL-safe form.',
      ]},
      { heading: 'Changing permalinks without losing traffic', body: [
        'On a live site, changing the structure without redirects turns every indexed and linked URL into a 404. Add permanent 301 rules at server level before or alongside the switch, above the default WordPress block in .htaccess. For example, moving from day-and-name to post name: RewriteRule ^[0-9]{4}/[0-9]{2}/[0-9]{2}/([^/]+)/?$ /$1/ [R=301,L] strips the date segments and lands on the slug. Category prefixes strip the same way, but watch for slug collisions between categories and for pages whose slug matches a category name.',
        'After switching, test representative old URLs (a post, a page, an archive, an attachment), update internal links and the sitemap to the new form, and monitor 404s in Search Console for patterns the rules missed. One redirect hop only: old URL straight to final URL, never through an intermediate structure. The .htaccess generator helps assemble the surrounding rules — HTTPS forcing, www canonicalization — without hand-writing each one.',
      ]},
      { heading: 'Exporting data through the REST API', body: [
        'The REST API is on by default: GET /wp-json/wp/v2/posts returns published posts as JSON, with sibling routes for pages, media, categories and users, and WooCommerce adds /wp-json/wc/v3/orders. Filter with query parameters (status, categories, after/before dates, search) and request only the fields you need with _fields to keep payloads small.',
        'Pagination is capped at 100 items per request (per_page=100). Read the X-WP-Total and X-WP-TotalPages response headers and loop page=1..N until you have the full set; stopping at the first page is the classic silent-truncation bug. To make a spreadsheet, flatten each item to one row — nested fields such as title.rendered and excerpt.rendered become plain columns, arrays like categories join into one cell — then serialize as CSV with proper quoting (wrap fields in double quotes and double any internal quotes). The CSV/JSON/XML converter does the flatten-and-serialize step locally in your browser, so exported data is not uploaded anywhere.',
      ]},
      { heading: 'Authentication and keeping exports safe', body: [
        'Public content needs no credentials. Anything private — draft posts, user lists, WooCommerce orders — requires authentication over HTTPS. Since WordPress 5.6, application passwords (Users, then Profile, then Application Passwords) give each integration its own revocable credential for Basic Auth, so a leaked key is revoked without changing the account password. WooCommerce issues its own consumer key and secret pairs under Settings, Advanced, REST API, scoped to read or read/write.',
        'Treat those keys as passwords: least-privilege user, read-only scope for exports, never the main administrator password, and never embedded in public front-end JavaScript where any visitor can extract them. Run exports from a script or a local tool instead. Scheduled jobs are the other operational trap on WordPress — WP-Cron only fires when pages load, so the linked article covers replacing it with a real system cron.',
      ]},
    ],
    quickReference: {
      title: 'WordPress Quick Reference',
      rows: [
        { key: 'Recommended permalinks', value: '/%postname%/ — stable across category and date changes' },
        { key: 'Structure change', value: 'Server-level 301s for every old pattern, then switch' },
        { key: 'REST base route', value: '/wp-json/wp/v2/posts (pages, media, users, categories)' },
        { key: 'Pagination', value: 'per_page max 100; loop using X-WP-TotalPages header' },
        { key: 'Private data auth', value: 'Application passwords (WP 5.6+) over HTTPS, revocable' },
        { key: 'WooCommerce orders', value: '/wp-json/wc/v3/orders with consumer key/secret' }
      ]
    },
    faqs: [
      { q: 'What is the best WordPress permalink structure for SEO?', a: 'Post name (/%postname%/) for most sites: short, descriptive and stable. Dates make evergreen content look old, and category prefixes change the URL whenever taxonomy changes. Whatever you choose, keep slugs short and do not change structure without 301 redirects.' },
      { q: 'How do I change permalinks without breaking links?', a: 'Add server-level 301 redirect rules mapping each old URL pattern to the new one (for example stripping date segments in .htaccess), switch the setting, then test old post, page and archive URLs and watch Search Console 404s for missed patterns.' },
      { q: 'How do I export WordPress posts to CSV without a plugin?', a: 'Fetch /wp-json/wp/v2/posts?per_page=100, loop through pages using the X-WP-TotalPages header, flatten each post to a row (title.rendered becomes the title column), and convert the JSON to CSV. A client-side converter keeps the data on your machine.' },
      { q: 'How do I authenticate WordPress REST API requests?', a: 'Create an application password under Users, Profile, Application Passwords (WordPress 5.6+) and send it with Basic Auth over HTTPS. Each application gets its own revocable password; never use the main account password or expose keys in public JavaScript.' }
    ]
  },
  {
    slug: 'frontend',
    title: 'Frontend Rendering & Build Tools Guide',
    description: 'Server-first vs client rendering, Next.js vs Vite, bundlers and hydration, and AI-assisted development workflows with rules files and ignore lists.',
    metaTitle: 'Frontend Guide — Rendering, Next.js vs Vite & AI Workflow',
    metaDescription: 'Choose server-first or client rendering, Next.js or Vite, and set up AI coding assistants with project rules and ignore files that keep secrets out of context.',
    lastUpdated: '2026-12-23',
    icon: 'Layout',
    whatYouWillLearn: [
      'Rendering models compared: CSR, SSR, SSG, ISR and partial prerendering',
      'Next.js vs Vite: framework vs build tool, and when each wins',
      'Hydration cost and why shipping less JavaScript fixes INP',
      'AI-assisted development setup: rules files, ignore lists, review discipline'
    ],
    articleSlugs: ['nextjs-vs-vite-comparison'],
    toolSlugs: ['js-minifier', 'css-formatter-minifier', 'html-beautifier', 'meta-tag-generator',
      'html-formatter',
      'markdown-html-converter',
      'lorem-ipsum',
    ],
    leadAnswer: 'Render on the server (or at build time) everything that is the same for every visitor, and ship client JavaScript only for the parts that are genuinely interactive. Next.js is a full framework with server rendering, routing and data fetching built in; Vite is a fast build tool and dev server for single-page apps. Choose Next.js when SEO, first paint or server data matter, Vite when the app lives behind a login and interactivity is the product.',
    author: 'Abu Sufyan',
    sources: ['Next.js documentation (nextjs.org)', 'Vite documentation (vite.dev)', 'web.dev: Rendering on the Web', 'MDN: Hydration'],
    sections: [
      { heading: 'Rendering models: where the HTML is made', body: [
        'Client-side rendering (CSR) ships an empty shell plus JavaScript; the browser fetches data and builds the page. It is simple to host and fine behind a login, but first paint waits on the bundle and crawlers see less content. Server-side rendering (SSR) builds HTML per request, so content arrives readable and indexable, at the cost of server work on every hit. Static generation (SSG) builds HTML once at deploy time — fastest and cheapest — and incremental static regeneration (ISR) refreshes individual pages in the background after a revalidation window.',
        'Partial prerendering splits the difference: a static shell streams instantly while dynamic holes (cart, personalization, live data) fill in from the server. The practical rule is per-route, not per-app: marketing and content pages static or server-rendered, dashboards client-rendered, and anything personalized isolated so it does not force the whole page dynamic.',
      ]},
      { heading: 'Hydration: the hidden cost of server HTML', body: [
        'Server-rendered React still ships JavaScript to attach event handlers — hydration. Until it finishes, the page looks ready but does not respond, and a large bundle blocks the main thread, which is exactly what the INP metric punishes. Server components and islands architectures cut this by rendering non-interactive parts to HTML with zero client JavaScript and hydrating only interactive islands.',
        'Measure before optimizing: check how much JavaScript a route ships, split code per route, lazy-load below-the-fold widgets, and prefer native elements (details, dialog, form) over JavaScript reimplementations. Minifying and compressing help transfer size; not shipping the code at all helps more.',
      ]},
      { heading: 'Next.js vs Vite: framework vs build tool', body: [
        'They solve different layers. Vite is a dev server and bundler: instant startup through native ES modules in development, Rollup-based production builds, and freedom to pick your own router, data layer and hosting. Next.js is a framework on top of React (and its own bundler): file-based routing, server components, SSR/SSG/ISR, API routes and image optimization included, with conventions you follow rather than choices you make.',
        'Pick Next.js for content, commerce and anything that must rank or paint fast on first visit. Pick Vite for internal tools, dashboards and embedded widgets where a server adds cost without benefit. The linked comparison walks through migration trade-offs in detail; the common mistake is adopting a framework for a login-walled app, or hand-rolling SSR onto a SPA that needed a framework.',
      ]},
      { heading: 'AI-assisted development without leaking your codebase', body: [
        'AI coding assistants (Cursor, Claude, GitHub Copilot and similar) work best with project context: a rules file describing stack, conventions and commands, plus an ignore file excluding secrets, generated output, vendored code and large fixtures from indexing — the same discipline as .gitignore, applied to what the model may read. Keep .env files and credentials out of context entirely; an assistant that cannot see a secret cannot paste it into a suggestion.',
        'Treat generated code like a fast junior developer: useful drafts, mandatory review. Run the same tests, type checks and linters you would for human code, read diffs before accepting them, and be extra careful with authentication, payments and data-deletion paths. Small, well-scoped prompts with the relevant files named beat whole-repo requests, both for quality and for token cost.',
      ]},
    ],
    quickReference: {
      title: 'Frontend Decision Cheatsheet',
      rows: [
        { key: 'Content / SEO pages', value: 'SSG or SSR — HTML arrives readable and indexable' },
        { key: 'Login-walled app', value: 'CSR with Vite — interactivity is the product' },
        { key: 'Mixed static + personal', value: 'Partial prerendering: static shell, dynamic holes' },
        { key: 'Slow INP', value: 'Ship less JavaScript; hydrate islands, not the page' },
        { key: 'Next.js', value: 'Framework: routing, SSR/SSG/ISR, server components' },
        { key: 'Vite', value: 'Build tool: fast dev server, SPA bundling, your choices' },
        { key: 'AI assistants', value: 'Rules file + ignore secrets; review every diff' }
      ]
    },
    faqs: [
      { q: 'Should I use Next.js or Vite?', a: 'Next.js if the site needs SEO, fast first paint, or server-side data — it is a full framework with SSR, SSG and routing built in. Vite if you are building a login-walled single-page app or internal tool and want a fast build tool without framework conventions.' },
      { q: 'What is the difference between SSR, SSG and CSR?', a: 'CSR builds the page in the browser from JavaScript. SSR builds HTML on the server per request. SSG builds HTML once at deploy time. SSG is fastest, SSR handles per-request data, CSR suits interactive apps behind a login.' },
      { q: 'What is hydration and why does it hurt performance?', a: 'Hydration is the browser running JavaScript to make server-rendered HTML interactive. A large bundle blocks the main thread, so the page looks ready but ignores clicks — measured as poor INP. Server components and islands reduce how much code hydrates.' },
      { q: 'How do I stop AI coding tools reading my secrets?', a: 'Add an ignore file for the assistant (for example .cursorignore) excluding .env files, credentials, generated output and vendored code, keep secrets in a manager rather than the repo, and review generated diffs before accepting them.' }
    ]
  },
  {
    slug: 'encoding',
    title: 'Encoding Guide: Base64, URL & HTML Encoding',
    description: 'Base64 and Base64URL, percent-encoding for URLs, HTML entities, and hex — what each encoding is for, size overhead, and why encoding is not encryption.',
    metaTitle: 'Encoding Guide — Base64, URL Encoding & HTML Entities',
    metaDescription: 'Base64 vs Base64URL, when to percent-encode URLs, HTML entity escaping, and hex encoding explained, with size overhead and safety rules.',
    lastUpdated: '2026-12-23',
    icon: 'Binary',
    whatYouWillLearn: [
      'How Base64 works: 3 bytes to 4 characters, padding, 33% overhead',
      'Base64URL differences and why JWTs and URLs use it',
      'Percent-encoding rules for URL components vs whole URLs',
      'HTML entity escaping and where it prevents XSS',
      'Why encoding is not encryption and never protects secrets'
    ],
    articleSlugs: ['what-is-base64-encoding'],
    toolSlugs: ['base64-encoder-decoder', 'url-encoder', 'html-encoder', 'binary-hex-decimal-converter', 'hash-generator',
      'morse-code',
    ],
    leadAnswer: 'Encoding rewrites data so it survives a channel that only accepts certain characters: Base64 turns binary into 64 safe ASCII characters at 33% size overhead, percent-encoding escapes reserved characters in URLs, and HTML entities escape markup characters in text. None of it is encryption — anyone can decode it, so never treat encoded data as secret.',
    author: 'Abu Sufyan',
    sources: ['RFC 4648 (Base64)', 'RFC 3986 (URI percent-encoding)', 'MDN: encodeURIComponent', 'WHATWG HTML Standard (character references)'],
    sections: [
      { heading: 'Base64: binary in a text channel', body: [
        'Base64 groups input into 3-byte chunks and writes each as four characters from a 64-character alphabet (A-Z, a-z, 0-9, +, /), padding the final group with = when the input is not a multiple of three. Output is therefore about 33% larger than input — the price of fitting binary into email bodies, JSON strings, data URLs and HTTP headers.',
        'Base64URL (RFC 4648 section 5) swaps + and / for - and _ and usually drops padding, so the result is safe inside URLs and filenames without further escaping. That is the variant JWTs use for header, payload and signature. Decoders should accept both alphabets and missing padding, and reject characters outside the alphabet rather than silently skipping them.',
      ]},
      { heading: 'Percent-encoding: URLs have reserved characters', body: [
        'In a URL, characters like /, ?, #, & and = have structural meaning. Percent-encoding writes any other byte as % followed by two hex digits — a space becomes %20, and non-ASCII text is first encoded as UTF-8 bytes, each percent-encoded. Encode components (a query value, a path segment) with encodeURIComponent; encoding a whole URL with it would escape the :// and break it, while encodeURI leaves structural characters intact and is only for complete URLs.',
        'Two traps: plus means space only in application/x-www-form-urlencoded query strings, not in path segments; and double-encoding (%2520) happens when an already-encoded value passes through an encoder again — decode once at the boundary, encode once at output.',
      ]},
      { heading: 'HTML entities: text that must not become markup', body: [
        'When user text is inserted into HTML, characters like <, >, & and quotes must be escaped as entities (&lt;, &gt;, &amp;, &quot;) so the browser shows them as text instead of parsing them as tags or attributes. This is the core defense against cross-site scripting in server-rendered pages; frameworks like React escape by default, and the danger returns wherever raw-HTML escape hatches are used.',
        'Context matters: escaping for HTML text differs from escaping inside an attribute, a script block, or a URL. Use the encoder for the exact context, and never build HTML by string-concatenating untrusted input.',
      ]},
      { heading: 'Encoding is not encryption', body: [
        'Every encoding here is reversible by design with no key: a Base64 blob in a config file, cookie or JWT payload is readable by anyone who copies it. For secrecy use real encryption (AES-GCM with a managed key), for integrity use a hash or HMAC, and for passwords use a password hash such as bcrypt or Argon2 — three different tools for three different jobs.',
        'Where you encode also matters for privacy: pasting tokens or documents into a server-side decoder uploads them. Client-side tools decode in your browser, so the data never leaves the device. The linked article covers safe Base64 decoding in depth.',
      ]},
    ],
    quickReference: {
      title: 'Encoding Cheatsheet',
      rows: [
        { key: 'Base64', value: 'Binary to ASCII, +33% size, = padding (RFC 4648)' },
        { key: 'Base64URL', value: '- and _ instead of + and /, padding optional; JWTs, URLs' },
        { key: 'Percent-encoding', value: '%XX per UTF-8 byte; encode components, not whole URLs' },
        { key: 'HTML entities', value: '&lt; &gt; &amp; &quot; — text must not become markup' },
        { key: 'Hex', value: '2 chars per byte, +100% size; hashes, colors, debugging' },
        { key: 'Secrecy', value: 'Encryption (AES-GCM), never encoding' },
        { key: 'Passwords', value: 'bcrypt / Argon2 hashing, never Base64' }
      ]
    },
    faqs: [
      { q: 'Is Base64 encryption?', a: 'No. Base64 is an encoding with no key; anyone can decode it instantly. It makes binary data safe for text channels but provides zero secrecy. Use AES-GCM for encryption and bcrypt or Argon2 for passwords.' },
      { q: 'Why is Base64 output larger than the input?', a: 'It writes 3 input bytes as 4 ASCII characters, so output grows by about 33%, plus padding. That overhead is the cost of fitting binary into text-only channels like JSON, email and data URLs.' },
      { q: 'What is the difference between Base64 and Base64URL?', a: 'Base64URL replaces + and / with - and _ and usually omits = padding, making it safe in URLs and filenames. JWTs use Base64URL for all three parts.' },
      { q: 'When should I use encodeURIComponent vs encodeURI?', a: 'encodeURIComponent for individual values such as a query parameter or path segment — it escapes /, ?, & and =. encodeURI only for a complete URL whose structure must stay intact.' }
    ]
  }
]
