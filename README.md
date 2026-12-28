<div align="center">
  <img src="https://wtkpro.site/logo-optimized.webp" width="120" alt="WebToolkit Pro Logo" />
  <h1>WebToolkit Pro</h1>
  <p><b>160 free developer tools that run in your browser. Open source, no sign-up.</b></p>

  [![Website](https://img.shields.io/badge/Live-wtkpro.site-00D4B4?style=for-the-badge&logo=google-chrome&logoColor=121212)](https://wtkpro.site/)
  [![GitHub stars](https://img.shields.io/github/stars/NetizenLabs/webtoolkitpro?style=for-the-badge&color=0094FF)](https://github.com/NetizenLabs/webtoolkitpro/stargazers)
  [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

  <h3><a href="https://wtkpro.site/">Explore the Tools</a> | <a href="https://wtkpro.site/blog/">Read the Journals</a> | <a href="https://wtkpro.site/pricing/">Enterprise Desktop</a></h3>
</div>

---

## Support the Project
If a tool here saved you time, a star helps other developers find the project. Bug reports and tool requests in Issues help more.

## 🛡️ Why Open Source?
We believe that manipulating sensitive payloads, formatting database strings, or decoding proprietary JWTs should never involve sending your data to a remote server. 

By open-sourcing **WebToolkit Pro**, we make the privacy claim checkable: inspect the source and verify it yourself. Most tools process input locally in your browser; the exceptions are tools that must check a live URL or domain (for example redirect or DNS checks), and those pages say so.

## 🌟 Featured Public Utilities
*   **[JSON Formatter](https://wtkpro.site/tools/json-formatter/)** - Format, validate and repair JSON locally.
*   **[Robots.txt Validator & Tester](https://wtkpro.site/tools/robots-txt-toolkit/)** - Validate, test and generate robots.txt rules.
*   **[.htaccess Tester & Generator](https://wtkpro.site/tools/htaccess-generator/)** - Test rewrite rules and 301 redirects.
*   **[Cron Expression Generator](https://wtkpro.site/tools/cron-generator/)** - Build and explain crontab schedules.
*   **[Base64 Encoder & Decoder](https://wtkpro.site/tools/base64-encoder-decoder/)** - Encode, decode and make data URIs.
*   **[Diff Checker](https://wtkpro.site/tools/diff-checker/)** - Compare text and code with a unified diff.
*   **[PX to REM Converter](https://wtkpro.site/tools/px-rem-converter/)** - Convert px/rem with common values.
*   **[Password Generator](https://wtkpro.site/tools/password-generator/)** - Generate passwords locally in the browser.

*Full directory: [all 160 tools](https://wtkpro.site/tools/) · [guides](https://wtkpro.site/guides/) · [blog](https://wtkpro.site/blog/)*

---

## 🏢 Enterprise & Corporate Compliance
While the web application is fully open-source and free for public use, we also provide a commercial **Air-Gapped Enterprise Desktop Application**. 

If you operate in a **SOC 2, HIPAA, or GDPR** regulated environment and need automated offline audit trails, localized cryptographic logs, and strict PII isolation protocols, you can upgrade to the Enterprise license.
👉 [**Explore Enterprise Compliance**](https://wtkpro.site/pricing/)

---

## 🛠️ Technical Architecture & V2.0 Compliance
* **Framework:** Next.js App Router (React 18)
* **Styling:** Tailwind CSS & Glassmorphism UI
* **Performance:** Static Site Generation (SSG) deployed on Edge Networks
* **Processing:** Client-side for most tools; live URL/domain checks are labelled on-page

## 🤝 Contributing to WebToolkit Pro
We actively welcome the developer community to contribute new tools, optimize existing algorithms, or write technical journals! 

1. **Fork** the repository.
2. **Create a branch** (`git checkout -b feature/awesome-new-tool`).
3. **Commit your changes** (`git commit -m 'Add awesome new tool'`).
4. **Push to the branch** (`git push origin feature/awesome-new-tool`).
5. **Open a Pull Request**.

Please keep contributions truthful: no invented ratings, prices or testing claims in tool pages or docs.

---
<div align="center">
  <i>Engineered with precision by <a href="https://abusufyan.xyz/">Abu Sufyan</a>.</i>
</div>

---

## 🔎 IndexNow (Bing / Yandex / Naver / Seznam)

This site notifies [IndexNow](https://www.indexnow.org/) participating search engines when pages change. Google does not participate; submission is a crawl hint, not an indexing guarantee.

- **Key file:** `public/6d189025483f441e958ab690ecd9d797.txt` — Next.js serves `public/` at the site root, so it is reachable at `https://wtkpro.site/6d189025483f441e958ab690ecd9d797.txt` and contains only the key. The key is public by design (not a secret), but **the file must stay in place**: if it disappears or its contents change, IndexNow submissions are rejected.
- **Ping script:** `scripts/indexnow-ping.mjs` (Node 18+, no dependencies). It fetches the live `https://wtkpro.site/sitemap.xml`, parses URLs and `<lastmod>` values, and POSTs them to `https://api.indexnow.org/indexnow`, which relays to all participating engines — notify one endpoint only.
- **When to run:** after a deploy is live, never during the build, so the key file and submitted URLs are reachable. Run manually, or from a Vercel deploy hook / post-deploy step outside this repo (no GitHub workflow is used):

  ```bash
  node scripts/indexnow-ping.mjs --dry-run           # preview only, submits nothing
  node scripts/indexnow-ping.mjs                     # submit all sitemap URLs
  node scripts/indexnow-ping.mjs --since 2026-12-22  # only URLs with <lastmod> on/after that date
  ```

- **Verify:** confirm the site in [Bing Webmaster Tools](https://www.bing.com/webmasters/) (it can import verified properties from Google Search Console), then check the IndexNow report there for submission receipts. Data typically appears ~48 hours after adding a site.
- **Note:** `scripts/submit-indexnow.js` is the older local-URL-list submitter; prefer `indexnow-ping.mjs` (sitemap-driven, `--dry-run`, single shared endpoint) and do not run both for the same deploy.
