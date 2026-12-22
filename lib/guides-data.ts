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
      'critical-css-gen'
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
      'color-converter'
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
  }
]
