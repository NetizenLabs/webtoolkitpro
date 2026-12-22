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
      'schema-markup-generator'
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
      'llms-txt-generator'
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
        'JSON-LD structured data (Article, FAQPage, Product, BreadcrumbList) helps search engines understand entities and can earn rich results, but only when it matches visible page content — marking up content users cannot see is a spam-policy violation. You do not need a plugin: a script type="application/ld+json" block in the head or body is enough, generated by hand or with a schema generator.',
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
  }
]
