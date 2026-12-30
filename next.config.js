const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})


/** @type {import('next').NextConfig} */
const isDesktop = process.env.TAURI_ENV === 'true';

const nextConfig = {
  output: isDesktop ? 'export' : undefined,
  trailingSlash: true,
  compress: true,
  poweredByHeader: false,
  images: {
    // Enable Next.js built-in image optimizer for WebP/AVIF conversion
    // This is the single biggest LCP win — reduces image size 60-80% on mobile
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2592000, // 30 days
    deviceSizes: [375, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async redirects() {
    if (isDesktop) return [];
    return [
      // 404 Recovery (GSC Crawl Errors)
      { source: '/blog/headless-vs-traditional-cms', destination: '/blog/', permanent: true },
      { source: '/blog/headless-vs-traditional-cms/', destination: '/blog/', permanent: true },
      { source: '/blog/linear-vs-radial-vs-conic-gradients', destination: '/tools/css-generators/', permanent: true },
      { source: '/blog/linear-vs-radial-vs-conic-gradients/', destination: '/tools/css-generators/', permanent: true },

      { source: '/blog/pwa-development-guide', destination: '/blog/', permanent: true },
      { source: '/blog/pwa-development-guide/', destination: '/blog/', permanent: true },
      { source: '/blog/cloud-cost-management', destination: '/blog/', permanent: true },
      { source: '/blog/cloud-cost-management/', destination: '/blog/', permanent: true },
      { source: '/blog/regex-tester-tools-compared', destination: '/tools/regex-tester/', permanent: true },
      { source: '/blog/regex-tester-tools-compared/', destination: '/tools/regex-tester/', permanent: true },
      { source: '/blog/base64-encoding-use-cases', destination: '/tools/base64-encoder-decoder/', permanent: true },
      { source: '/blog/base64-encoding-use-cases/', destination: '/tools/base64-encoder-decoder/', permanent: true },
      { source: '/blog/llms-txt-wordpress-guide', destination: '/blog/', permanent: true },
      { source: '/blog/llms-txt-wordpress-guide/', destination: '/blog/', permanent: true },
      { source: '/blog/diff-tools-for-wordpress', destination: '/blog/', permanent: true },
      { source: '/blog/diff-tools-for-wordpress/', destination: '/blog/', permanent: true },
      { source: '/blog/seo-schema-generator-2026-guide', destination: '/tools/schema-markup-generator/', permanent: true },
      { source: '/blog/seo-schema-generator-2026-guide/', destination: '/tools/schema-markup-generator/', permanent: true },
      { source: '/blog/professional-json-debugging-guide-2026', destination: '/tools/json-formatter/', permanent: true },
      { source: '/blog/professional-json-debugging-guide-2026/', destination: '/tools/json-formatter/', permanent: true },
      { source: '/blog/ai-coding-tools-2026', destination: '/blog/', permanent: true },
      { source: '/blog/ai-coding-tools-2026/', destination: '/blog/', permanent: true },
      { source: '/blog/serverless-computing-future', destination: '/blog/', permanent: true },
      { source: '/blog/serverless-computing-future/', destination: '/blog/', permanent: true },
      { source: '/blog/css-gradients-wordpress', destination: '/tools/css-generators/', permanent: true },
      { source: '/blog/css-gradients-wordpress/', destination: '/tools/css-generators/', permanent: true },
      { source: '/blog/typescript-best-practices-2026', destination: '/blog/', permanent: true },
      { source: '/blog/typescript-best-practices-2026/', destination: '/blog/', permanent: true },

      
      // Wave 2 Consolidation
      { source: '/tools/schema-generator', destination: '/tools/schema-markup-generator/', permanent: true },
      { source: '/tools/schema-validator', destination: '/tools/schema-markup-generator/', permanent: true },
      { source: '/tools/schema-validator-pro', destination: '/tools/schema-markup-generator/', permanent: true },
      { source: '/tools/breadcrumb-schema', destination: '/tools/schema-markup-generator/', permanent: true },
      { source: '/tools/breadcrumb-schema-gen', destination: '/tools/schema-markup-generator/', permanent: true },
      { source: '/tools/qr-code-gen', destination: '/tools/qr-code-generator/', permanent: true },
      { source: '/tools/sql-formatter', destination: '/tools/sql-toolkit/', permanent: true },
      // { source: '/tools/sql-minifier', destination: '/tools/sql-toolkit/', permanent: true },
      { source: '/tools/minify-sql', destination: '/tools/sql-toolkit/', permanent: true },
      { source: '/tools/sql-injection-tester', destination: '/tools/sql-toolkit/', permanent: true },
      { source: '/tools/sql-sanitizer', destination: '/tools/sql-toolkit/', permanent: true },
      { source: '/tools/sql-injection-sanitizer', destination: '/tools/sql-toolkit/', permanent: true },
      { source: '/tools/markdown-to-html', destination: '/tools/markdown-html-converter/', permanent: true },
      { source: '/tools/markdown-converter', destination: '/tools/markdown-html-converter/', permanent: true },
      { source: '/tools/markdown-previewer', destination: '/tools/markdown-html-converter/', permanent: true },
      { source: '/tools/json-to-markdown', destination: '/tools/markdown-html-converter/', permanent: true },
      { source: '/tools/json-to-markdown/', destination: '/tools/markdown-html-converter/', permanent: true },
      
      // Wave 3 Consolidation
      { source: '/tools/binary-converter', destination: '/tools/binary-hex-decimal-converter/', permanent: true },
      { source: '/tools/binary-to-decimal', destination: '/tools/binary-hex-decimal-converter/', permanent: true },
      { source: '/tools/decimal-to-binary', destination: '/tools/binary-hex-decimal-converter/', permanent: true },
      { source: '/tools/binary-to-hex', destination: '/tools/binary-hex-decimal-converter/', permanent: true },
      { source: '/tools/hex-to-binary', destination: '/tools/binary-hex-decimal-converter/', permanent: true },
      { source: '/tools/text-to-binary', destination: '/tools/binary-hex-decimal-converter/', permanent: true },
      { source: '/tools/binary-to-text', destination: '/tools/binary-hex-decimal-converter/', permanent: true },
      { source: '/tools/base64-encoder', destination: '/tools/base64-encoder-decoder/', permanent: true },
      { source: '/tools/base64-to-image', destination: '/tools/base64-encoder-decoder/', permanent: true },
      { source: '/tools/image-to-base64', destination: '/tools/base64-encoder-decoder/', permanent: true },
      { source: '/tools/case-converter', destination: '/tools/text-case-formatter/', permanent: true },
      { source: '/tools/title-case', destination: '/tools/text-case-formatter/', permanent: true },
      { source: '/tools/case-inverter', destination: '/tools/text-case-formatter/', permanent: true },
      { source: '/tools/text-reverser', destination: '/tools/text-case-formatter/', permanent: true },
      { source: '/tools/text-cleaner', destination: '/tools/text-case-formatter/', permanent: true },
      { source: '/tools/whitespace-remover', destination: '/tools/text-case-formatter/', permanent: true },
      { source: '/tools/duplicate-line-remover', destination: '/tools/text-case-formatter/', permanent: true },
      { source: '/tools/jwt-decoder', destination: '/tools/jwt-decoder-generator/', permanent: true },
      { source: '/tools/jwt-decoder/', destination: '/tools/jwt-decoder-generator/', permanent: true },
      { source: '/tools/jwt-signer', destination: '/tools/jwt-decoder-generator/', permanent: true },
      { source: '/tools/jwt-signer/', destination: '/tools/jwt-decoder-generator/', permanent: true },
      { source: '/tools/jwt-debugger', destination: '/tools/jwt-decoder-generator/', permanent: true },
      { source: '/tools/jwt-debugger/', destination: '/tools/jwt-decoder-generator/', permanent: true },
      { source: '/tools/alt-text-audit', destination: '/tools/alt-text-auditor/', permanent: true },
      
      // Wave 4 Consolidation & Cleanup
      { source: '/tools/css-minifier', destination: '/tools/css-formatter-minifier/', permanent: true },
      { source: '/tools/css-formatter', destination: '/tools/css-formatter-minifier/', permanent: true },
      { source: '/tools/css-shadow-gen', destination: '/tools/css-generators/', permanent: true },
      { source: '/tools/css-keyframes', destination: '/tools/css-generators/', permanent: true },
      { source: '/tools/css-gradient-generator', destination: '/tools/css-generators/', permanent: true },
      { source: '/tools/header-inspector', destination: '/tools/http-headers-inspector/', permanent: true },
      { source: '/tools/cache-header-gen', destination: '/tools/http-headers-inspector/', permanent: true },
      { source: '/tools/robots-generator', destination: '/tools/robots-txt-toolkit/', permanent: true },
      { source: '/tools/robots-validator', destination: '/tools/robots-txt-toolkit/', permanent: true },
      { source: '/tools/robots-txt-templates', destination: '/tools/robots-txt-toolkit/', permanent: true },
      { source: '/tools/hex-to-rgb', destination: '/tools/color-converter/', permanent: true },
      { source: '/tools/rgba-to-hex', destination: '/tools/color-converter/', permanent: true },
      { source: '/tools/color-picker', destination: '/tools/color-converter/', permanent: true },
      { source: '/tools/px-to-rem', destination: '/tools/px-rem-converter/', permanent: true },
      { source: '/tools/rem-to-px', destination: '/tools/px-rem-converter/', permanent: true },
      { source: '/tools/browser-compat', destination: '/tools/browser-compat-checker/', permanent: true },
      { source: '/tools/authority-simulation', destination: '/tools/authority-simulator/', permanent: true },
      { source: '/tools/core-web-vitals-guide', destination: '/blog/core-web-vitals-guide/', permanent: true },
      { source: '/tools/seo-audit-checklist', destination: '/blog/seo-audit-checklist/', permanent: true },

      // Tools Consolidation Redirects
      { source: '/tools/json-toolkit', destination: '/tools/json-to-code-generator/', permanent: true },
      { source: '/tools/json-data-converter', destination: '/tools/json-yaml-jsonl-converter/', permanent: true },
      { source: '/tools/uuid-generator', destination: '/tools/bulk-uuid-v4-v7-generator/', permanent: true },
      { source: '/tools/password-suite', destination: '/tools/password-entropy-tester/', permanent: true },
      { source: '/tools/data-converter', destination: '/tools/csv-json-xml-converter/', permanent: true },
      { source: '/tools/csv-to-xml', destination: '/tools/csv-json-xml-converter/', permanent: true },
      { source: '/tools/json-formatter-pro', destination: '/tools/json-formatter/', permanent: true },
      { source: '/tools/json-to-ts', destination: '/tools/json-to-code-generator/', permanent: true },
      { source: '/tools/json-to-go', destination: '/tools/json-to-code-generator/', permanent: true },
      { source: '/tools/json-to-java', destination: '/tools/json-to-code-generator/', permanent: true },
      { source: '/tools/json-to-pydantic', destination: '/tools/json-to-code-generator/', permanent: true },
      { source: '/tools/json-to-prisma', destination: '/tools/json-to-code-generator/', permanent: true },
      { source: '/tools/json-to-yaml', destination: '/tools/json-yaml-jsonl-converter/', permanent: true },
      { source: '/tools/json-to-jsonl', destination: '/tools/json-yaml-jsonl-converter/', permanent: true },
      { source: '/tools/uuid-v4-gen', destination: '/tools/bulk-uuid-v4-v7-generator/', permanent: true },
      { source: '/tools/uuid-v7-generator', destination: '/tools/bulk-uuid-v4-v7-generator/', permanent: true },
      { source: '/tools/password-generator', destination: '/tools/password-entropy-tester/', permanent: true },
      { source: '/tools/password-auditor', destination: '/tools/password-entropy-tester/', permanent: true },
      { source: '/tools/password-tester', destination: '/tools/password-entropy-tester/', permanent: true },
      { source: '/tools/xml-to-csv', destination: '/tools/csv-json-xml-converter/', permanent: true },
      { source: '/tools/json-to-csv', destination: '/tools/csv-json-xml-converter/', permanent: true },
      { source: '/tools/csv-to-json', destination: '/tools/csv-json-xml-converter/', permanent: true },
      { source: '/tools/xml-to-json', destination: '/tools/csv-json-xml-converter/', permanent: true },
      { source: '/tools/json-to-xml', destination: '/tools/csv-json-xml-converter/', permanent: true },
      {
        source: '/blog/iran-conflict-2026-cybersecurity/',
        destination: '/guides/web-security/',
        permanent: true,
      },
      {
        source: '/blog/lirr-strike-2026-remote-dev-tools',
        destination: '/guides/frontend/',
        permanent: true,
      },
      {
        source: '/blog/lirr-strike-2026-remote-dev-tools/',
        destination: '/guides/frontend/',
        permanent: true,
      },
      {
        source: '/blog/trump-xi-summit-2026-tech-impact',
        destination: '/guides/devops/',
        permanent: true,
      },
      {
        source: '/blog/trump-xi-summit-2026-tech-impact/',
        destination: '/guides/devops/',
        permanent: true,
      },
      {
        source: '/blog/supreme-court-2026-privacy-impact',
        destination: '/blog/privacy-first-web-development/',
        permanent: true,
      },
      {
        source: '/blog/supreme-court-2026-privacy-impact/',
        destination: '/blog/privacy-first-web-development/',
        permanent: true,
      },
      // Cuts and Merges (July 2026 consolidation)
      { source: '/blog/ai-cybersecurity-trends', destination: '/blog/', permanent: true },
      { source: '/blog/ai-cybersecurity-trends/', destination: '/blog/', permanent: true },
      { source: '/blog/ai-in-devops-future', destination: '/blog/', permanent: true },
      { source: '/blog/ai-in-devops-future/', destination: '/blog/', permanent: true },
      { source: '/blog/ai-web-dev-workflows-2026', destination: '/blog/', permanent: true },
      { source: '/blog/ai-web-dev-workflows-2026/', destination: '/blog/', permanent: true },
      { source: '/blog/ui-ux-design-trends', destination: '/blog/', permanent: true },
      { source: '/blog/ui-ux-design-trends/', destination: '/blog/', permanent: true },
      { source: '/blog/automated-testing-guide', destination: '/blog/', permanent: true },
      { source: '/blog/automated-testing-guide/', destination: '/blog/', permanent: true },
      { source: '/blog/scalable-database-design', destination: '/blog/', permanent: true },
      { source: '/blog/scalable-database-design/', destination: '/blog/', permanent: true },
      { source: '/blog/enterprise-js-frameworks', destination: '/blog/', permanent: true },
      { source: '/blog/enterprise-js-frameworks/', destination: '/blog/', permanent: true },
      { source: '/blog/how-to-fix-common-json-errors', destination: '/tools/json-formatter/', permanent: true },
      { source: '/blog/how-to-fix-common-json-errors/', destination: '/tools/json-formatter/', permanent: true },
      { source: '/blog/json-formatting-best-practices', destination: '/tools/json-formatter/', permanent: true },
      { source: '/blog/json-formatting-best-practices/', destination: '/tools/json-formatter/', permanent: true },
      { source: '/blog/json-ld-evolution-2026', destination: '/blog/json-ld-schema-tutorial/', permanent: true },
      { source: '/blog/json-ld-evolution-2026/', destination: '/blog/json-ld-schema-tutorial/', permanent: true },
      { source: '/blog/jwt-security-guide', destination: '/blog/jwt-security-best-practices/', permanent: true },
      { source: '/blog/jwt-security-guide/', destination: '/blog/jwt-security-best-practices/', permanent: true },
      { source: '/blog/regex-patterns-every-developer-should-know', destination: '/blog/regex-cheat-sheet-javascript/', permanent: true },
      { source: '/blog/regex-patterns-every-developer-should-know/', destination: '/blog/regex-cheat-sheet-javascript/', permanent: true },
      { source: '/blog/20-must-know-regex-patterns', destination: '/blog/regex-cheat-sheet-javascript/', permanent: true },
      { source: '/blog/20-must-know-regex-patterns/', destination: '/blog/regex-cheat-sheet-javascript/', permanent: true },
      { source: '/blog/password-security-guide', destination: '/guides/web-security/', permanent: true },
      { source: '/blog/password-security-guide/', destination: '/guides/web-security/', permanent: true },
      { source: '/blog/geo-optimization-guide', destination: '/guides/seo/', permanent: true },
      { source: '/blog/geo-optimization-guide/', destination: '/guides/seo/', permanent: true },
      { source: '/blog/ai-seo-optimization-2026', destination: '/guides/seo/', permanent: true },
      { source: '/blog/ai-seo-optimization-2026/', destination: '/guides/seo/', permanent: true },
      { source: '/blog/edge-computing-performance-2026', destination: '/guides/devops/', permanent: true },
      { source: '/blog/edge-computing-performance-2026/', destination: '/guides/devops/', permanent: true },
      { source: '/blog/edge-computing-core-web-vitals', destination: '/guides/devops/', permanent: true },
      { source: '/blog/edge-computing-core-web-vitals/', destination: '/guides/devops/', permanent: true },
      { source: '/blog/server-first-rendering-2026', destination: '/guides/frontend/', permanent: true },
      { source: '/blog/server-first-rendering-2026/', destination: '/guides/frontend/', permanent: true },
      { source: '/blog/cron-expression-examples', destination: '/blog/cron-expression-generator-2026/', permanent: true },
      { source: '/blog/cron-expression-examples/', destination: '/blog/cron-expression-generator-2026/', permanent: true },
      { source: '/blog/llms-txt-generator-guide', destination: '/blog/what-is-llms-txt/', permanent: true },
      { source: '/blog/llms-txt-generator-guide/', destination: '/blog/what-is-llms-txt/', permanent: true },
      
      // Ahrefs 404 Fixes (June 2026)
      { source: '/tools/base64-encode-decode', destination: '/tools/base64-encoder-decoder/', permanent: true },
      { source: '/tools/base64-encode-decode/', destination: '/tools/base64-encoder-decoder/', permanent: true },
      { source: '/blog/what-is-sha256-hashing', destination: '/tools/hash-generator/', permanent: true },
      { source: '/blog/what-is-sha256-hashing/', destination: '/tools/hash-generator/', permanent: true },
      { source: '/tools/nginx-config-generator', destination: '/tools/nginx-generator/', permanent: true },
      { source: '/tools/nginx-config-generator/', destination: '/tools/nginx-generator/', permanent: true },
      { source: '/tools/url-encoder-decoder', destination: '/tools/url-encoder/', permanent: true },
      { source: '/tools/url-encoder-decoder/', destination: '/tools/url-encoder/', permanent: true },
      { source: '/tools/hsts-generator', destination: '/tools/hsts-gen/', permanent: true },
      { source: '/tools/hsts-generator/', destination: '/tools/hsts-gen/', permanent: true },
      { source: '/tools/robots-txt-generator', destination: '/tools/robots-txt-toolkit/', permanent: true },
      { source: '/tools/robots-txt-generator/', destination: '/tools/robots-txt-toolkit/', permanent: true },
      { source: '/blog/rsa-key-pair-generator', destination: '/tools/rsa-key-gen/', permanent: true },
      { source: '/blog/rsa-key-pair-generator/', destination: '/tools/rsa-key-gen/', permanent: true },
      { source: '/tools/meta-tags-generator', destination: '/tools/meta-tag-generator/', permanent: true },
      { source: '/tools/meta-tags-generator/', destination: '/tools/meta-tag-generator/', permanent: true },
      { source: '/blog/markdown-vs-html-content', destination: '/tools/markdown-html-converter/', permanent: true },
      { source: '/blog/markdown-vs-html-content/', destination: '/tools/markdown-html-converter/', permanent: true },
      { source: '/old-page', destination: '/', permanent: true },
      { source: '/old-page/', destination: '/', permanent: true },
      { source: '/old-docs/:slug*', destination: '/tools/', permanent: true },
      { source: '/services/modern-endpoint', destination: '/', permanent: true },
      { source: '/services/modern-endpoint/', destination: '/', permanent: true },
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/login', destination: '/', permanent: true },
      { source: '/login/', destination: '/', permanent: true },
      { source: '/deals/\\$1;', destination: '/', permanent: true },
      { source: '/deals/\\$1;/', destination: '/', permanent: true },
      { source: '/assets/og-image.jpg', destination: '/og-image.jpg', permanent: true },
      { source: '/blog/:path*.jpg', destination: '/og-image.jpg', permanent: true },
      {
        source: '/tools/category/:category',
        destination: '/tools/hub/:category/',
        permanent: true,
      },
      {
        source: '/tools/uuid-v7',
        destination: '/tools/bulk-uuid-v4-v7-generator/',
        permanent: true,
      },
      {
        source: '/tools/uuid-v7/',
        destination: '/tools/bulk-uuid-v4-v7-generator/',
        permanent: true,
      },
      {
        source: '/tools/password-strength-tester',
        destination: '/tools/password-entropy-tester/',
        permanent: true,
      },
      {
        source: '/tools/password-strength-tester/',
        destination: '/tools/password-entropy-tester/',
        permanent: true,
      },
      
      // GSC 404 Renamed Tool Mappings (June 2026)
      { source: '/tools/sql-injection-sanitizer/', destination: '/tools/xss-scanner/', permanent: true },
      { source: '/tools/css-color-extractor', destination: '/tools/color-converter/', permanent: true },
      { source: '/tools/css-color-extractor/', destination: '/tools/color-converter/', permanent: true },
      { source: '/tools/binary-to-hex/', destination: '/tools/binary-hex-decimal-converter/', permanent: true },
      { source: '/tools/xml-to-json/', destination: '/tools/csv-json-xml-converter/', permanent: true },
      { source: '/tools/cdn-finder', destination: '/tools/cdn-readiness-tester/', permanent: true },
      { source: '/tools/cdn-finder/', destination: '/tools/cdn-readiness-tester/', permanent: true },
      { source: '/tools/alt-text-audit/', destination: '/tools/alt-text-auditor/', permanent: true },
      { source: '/tools/json-to-jsonl/', destination: '/tools/json-yaml-jsonl-converter/', permanent: true },
      { source: '/tools/password-auditor/', destination: '/tools/password-entropy-tester/', permanent: true },
      { source: '/tools/px-to-rem/', destination: '/tools/px-rem-converter/', permanent: true },
      { source: '/tools/robots-txt-templates/', destination: '/tools/robots-txt-toolkit/', permanent: true },
      { source: '/tools/contrast-checker', destination: '/tools/color-contrast/', permanent: true },
      { source: '/tools/contrast-checker/', destination: '/tools/color-contrast/', permanent: true },
      
      // Content Audit Thin Article Merges (June 2026)
      { source: '/blog/json-to-pydantic-model-generator', destination: '/guides/json/', permanent: true },
      { source: '/blog/json-to-pydantic-model-generator/', destination: '/guides/json/', permanent: true },
      { source: '/blog/json-to-typescript-interface-converter', destination: '/guides/json/', permanent: true },
      { source: '/blog/json-to-typescript-interface-converter/', destination: '/guides/json/', permanent: true },
      { source: '/blog/css-box-shadow-generator-examples', destination: '/tools/css-generators/', permanent: true },
      { source: '/blog/css-box-shadow-generator-examples/', destination: '/tools/css-generators/', permanent: true },
      { source: '/blog/css-gradient-generator-linear-radial', destination: '/tools/css-generators/', permanent: true },
      { source: '/blog/css-gradient-generator-linear-radial/', destination: '/tools/css-generators/', permanent: true },
      { source: '/blog/generate-jwt-token-online-free', destination: '/guides/jwt/', permanent: true },
      { source: '/blog/generate-jwt-token-online-free/', destination: '/guides/jwt/', permanent: true },
      // SEO Audit 2026: Merged Thin Content Redirects
      { source: '/tools/uk-dashboard', destination: '/tools/hub/', permanent: true },
      { source: '/tools/uk-dashboard/', destination: '/tools/hub/', permanent: true },

      // Blog consolidation batch 1: JSON/JWT (2026-12-22)
      { source: '/blog/what-is-json-complete-guide', destination: '/guides/json/', permanent: true },
      { source: '/blog/what-is-json-complete-guide/', destination: '/guides/json/', permanent: true },
      { source: '/blog/what-is-jwt-complete-guide', destination: '/guides/jwt/', permanent: true },
      { source: '/blog/what-is-jwt-complete-guide/', destination: '/guides/jwt/', permanent: true },
      { source: '/blog/validate-json-format-online', destination: '/tools/json-formatter/', permanent: true },
      { source: '/blog/validate-json-format-online/', destination: '/tools/json-formatter/', permanent: true },
      { source: '/blog/json-to-yaml-converter-offline', destination: '/tools/json-yaml-jsonl-converter/', permanent: true },
      { source: '/blog/json-to-yaml-converter-offline/', destination: '/tools/json-yaml-jsonl-converter/', permanent: true },
      { source: '/blog/csv-to-json-nested-objects-converter', destination: '/tools/csv-json-xml-converter/', permanent: true },
      { source: '/blog/csv-to-json-nested-objects-converter/', destination: '/tools/csv-json-xml-converter/', permanent: true },
      { source: '/blog/json-to-csv-converters-compared', destination: '/blog/flattening-nested-json-csv/', permanent: true },
      { source: '/blog/json-to-csv-converters-compared/', destination: '/blog/flattening-nested-json-csv/', permanent: true },
      { source: '/blog/excel-vs-google-sheets-json', destination: '/guides/json/', permanent: true },
      { source: '/blog/excel-vs-google-sheets-json/', destination: '/guides/json/', permanent: true },
      { source: '/compare/json-formatter-vs-jq', destination: '/blog/json-formatter-vs-jq/', permanent: true },
      { source: '/compare/json-formatter-vs-jq/', destination: '/blog/json-formatter-vs-jq/', permanent: true },
      { source: '/blog/decode-jwt-token-without-library', destination: '/blog/decode-jwt-without-library/', permanent: true },
      { source: '/blog/decode-jwt-token-without-library/', destination: '/blog/decode-jwt-without-library/', permanent: true },
      { source: '/blog/jwt-debugger-privacy-showdown', destination: '/blog/jwt-decoder-tools-compared/', permanent: true },
      { source: '/blog/jwt-debugger-privacy-showdown/', destination: '/blog/jwt-decoder-tools-compared/', permanent: true },
      { source: '/compare/jwt-vs-session-cookies', destination: '/blog/jwt-vs-session-cookies-2026/', permanent: true },
      { source: '/compare/jwt-vs-session-cookies/', destination: '/blog/jwt-vs-session-cookies-2026/', permanent: true },
      { source: '/blog/jwt-vs-paseto-vs-session-tokens', destination: '/blog/jwt-vs-session-cookies-2026/', permanent: true },
      { source: '/blog/jwt-vs-paseto-vs-session-tokens/', destination: '/blog/jwt-vs-session-cookies-2026/', permanent: true },


      // Blog consolidation batch 2: Regex/SEO (2026-12-22)
      { source: '/blog/javascript-regex-multiline-match-guide', destination: '/guides/regex/', permanent: true },
      { source: '/blog/javascript-regex-multiline-match-guide/', destination: '/guides/regex/', permanent: true },
      { source: '/blog/seo-meta-tags-complete-guide', destination: '/guides/seo/', permanent: true },
      { source: '/blog/seo-meta-tags-complete-guide/', destination: '/guides/seo/', permanent: true },
      { source: '/blog/xml-sitemap-best-practices-2026', destination: '/guides/seo/', permanent: true },
      { source: '/blog/xml-sitemap-best-practices-2026/', destination: '/guides/seo/', permanent: true },
      { source: '/blog/geo-future-of-seo', destination: '/guides/seo/', permanent: true },
      { source: '/blog/geo-future-of-seo/', destination: '/guides/seo/', permanent: true },
      { source: '/blog/add-schema-markup-without-plugin', destination: '/blog/json-ld-schema-tutorial/', permanent: true },
      { source: '/blog/add-schema-markup-without-plugin/', destination: '/blog/json-ld-schema-tutorial/', permanent: true },
      { source: '/blog/llms-txt-vs-robots-txt', destination: '/blog/what-is-llms-txt/', permanent: true },
      { source: '/blog/llms-txt-vs-robots-txt/', destination: '/blog/what-is-llms-txt/', permanent: true },
      { source: '/blog/slug-generator-vs-manual-entry', destination: '/blog/url-slug-seo-best-practices/', permanent: true },
      { source: '/blog/slug-generator-vs-manual-entry/', destination: '/blog/url-slug-seo-best-practices/', permanent: true },
      { source: '/compare/301-vs-302-vs-307', destination: '/blog/301-vs-302-vs-307-redirects/', permanent: true },
      { source: '/compare/301-vs-302-vs-307/', destination: '/blog/301-vs-302-vs-307-redirects/', permanent: true },


      // Blog consolidation batch 3: Cron/Web Security (2026-12-22)
      { source: '/blog/cron-expression-guide-examples', destination: '/guides/cron/', permanent: true },
      { source: '/blog/cron-expression-guide-examples/', destination: '/guides/cron/', permanent: true },
      { source: '/blog/cron-syntax-complete-reference', destination: '/guides/cron/', permanent: true },
      { source: '/blog/cron-syntax-complete-reference/', destination: '/guides/cron/', permanent: true },
      { source: '/blog/enterprise-web-security-guide', destination: '/guides/web-security/', permanent: true },
      { source: '/blog/enterprise-web-security-guide/', destination: '/guides/web-security/', permanent: true },
      { source: '/blog/password-security-enterprise-2026', destination: '/guides/web-security/', permanent: true },
      { source: '/blog/password-security-enterprise-2026/', destination: '/guides/web-security/', permanent: true },
      { source: '/blog/how-secure-is-my-password', destination: '/blog/calculate-password-entropy-bits/', permanent: true },
      { source: '/blog/how-secure-is-my-password/', destination: '/blog/calculate-password-entropy-bits/', permanent: true },
      { source: '/blog/base64-network-trace-guide', destination: '/blog/what-is-base64-encoding/', permanent: true },
      { source: '/blog/base64-network-trace-guide/', destination: '/blog/what-is-base64-encoding/', permanent: true },
      { source: '/compare/bcrypt-vs-argon2', destination: '/blog/bcrypt-vs-argon2-password-hashing/', permanent: true },
      { source: '/compare/bcrypt-vs-argon2/', destination: '/blog/bcrypt-vs-argon2-password-hashing/', permanent: true },

      // Blog consolidation batch 4: Favicon/.htaccess (2026-12-22)
      { source: '/blog/add-favicon-wordpress-2026', destination: '/guides/favicon/', permanent: true },
      { source: '/blog/add-favicon-wordpress-2026/', destination: '/guides/favicon/', permanent: true },
      { source: '/blog/favicon-generator-tools-compared', destination: '/tools/favicon-generator/', permanent: true },
      { source: '/blog/favicon-generator-tools-compared/', destination: '/tools/favicon-generator/', permanent: true },
      { source: '/blog/htaccess-cheat-sheet-wordpress', destination: '/guides/htaccess/', permanent: true },
      { source: '/blog/htaccess-cheat-sheet-wordpress/', destination: '/guides/htaccess/', permanent: true },
      { source: '/blog/htaccess-vs-wordpress-redirect-plugins', destination: '/guides/htaccess/', permanent: true },
      { source: '/blog/htaccess-vs-wordpress-redirect-plugins/', destination: '/guides/htaccess/', permanent: true },
      { source: '/blog/favicon-psychology', destination: '/guides/favicon/', permanent: true },
      { source: '/blog/favicon-psychology/', destination: '/guides/favicon/', permanent: true },

      // Blog consolidation batch 5: Performance/CSS pillars + listicles (2026-12-22)
      { source: '/blog/performance-optimization-guide', destination: '/guides/performance/', permanent: true },
      { source: '/blog/performance-optimization-guide/', destination: '/guides/performance/', permanent: true },
      { source: '/blog/3ms-ttfb-performance-study', destination: '/guides/performance/', permanent: true },
      { source: '/blog/3ms-ttfb-performance-study/', destination: '/guides/performance/', permanent: true },
      { source: '/blog/api-latency-study', destination: '/guides/performance/', permanent: true },
      { source: '/blog/api-latency-study/', destination: '/guides/performance/', permanent: true },
      { source: '/blog/llm-latency-ux-impact', destination: '/guides/performance/', permanent: true },
      { source: '/blog/llm-latency-ux-impact/', destination: '/guides/performance/', permanent: true },
      { source: '/compare/gzip-vs-brotli', destination: '/blog/gzip-brotli-compression-web-performance/', permanent: true },
      { source: '/compare/gzip-vs-brotli/', destination: '/blog/gzip-brotli-compression-web-performance/', permanent: true },
      // GSC 404 fix (2026-12-30): /tools/compare variant + absorbed JSON post
      { source: '/tools/compare/gzip-vs-brotli', destination: '/blog/gzip-brotli-compression-web-performance/', permanent: true },
      { source: '/tools/compare/gzip-vs-brotli/', destination: '/blog/gzip-brotli-compression-web-performance/', permanent: true },
      { source: '/blog/the-ultimate-guide-to-json-formatter', destination: '/guides/json/', permanent: true },
      { source: '/blog/the-ultimate-guide-to-json-formatter/', destination: '/guides/json/', permanent: true },
      { source: '/blog/css-units-explained', destination: '/guides/css/', permanent: true },
      { source: '/blog/css-units-explained/', destination: '/guides/css/', permanent: true },
      { source: '/blog/modern-css-architecture', destination: '/guides/css/', permanent: true },
      { source: '/blog/modern-css-architecture/', destination: '/guides/css/', permanent: true },
      { source: '/blog/animate-css-gradients-performance', destination: '/guides/css/', permanent: true },
      { source: '/blog/animate-css-gradients-performance/', destination: '/guides/css/', permanent: true },
      { source: '/blog/css-gradient-generators-compared', destination: '/tools/css-generators/', permanent: true },
      { source: '/blog/css-gradient-generators-compared/', destination: '/tools/css-generators/', permanent: true },
      { source: '/compare/px-vs-rem-vs-em', destination: '/blog/px-to-rem-css-accessibility-guide/', permanent: true },
      { source: '/compare/px-vs-rem-vs-em/', destination: '/blog/px-to-rem-css-accessibility-guide/', permanent: true },
      { source: '/blog/25-free-developer-tools-bookmark', destination: '/tools/', permanent: true },
      { source: '/blog/25-free-developer-tools-bookmark/', destination: '/tools/', permanent: true },
      { source: '/blog/best-developer-tools-for-web-developers', destination: '/tools/', permanent: true },
      { source: '/blog/best-developer-tools-for-web-developers/', destination: '/tools/', permanent: true },
      { source: '/blog/top-10-free-developer-tools-2026', destination: '/tools/', permanent: true },
      { source: '/blog/top-10-free-developer-tools-2026/', destination: '/tools/', permanent: true },
      { source: '/blog/best-online-tools-learning-web-development', destination: '/tools/', permanent: true },
      { source: '/blog/best-online-tools-learning-web-development/', destination: '/tools/', permanent: true },

      // Blog consolidation batch 6: API/UUID/Diff/Accessibility pillars (2026-12-22)
      { source: '/blog/convert-curl-commands-python-requests', destination: '/guides/api-testing/', permanent: true },
      { source: '/blog/convert-curl-commands-python-requests/', destination: '/guides/api-testing/', permanent: true },
      { source: '/blog/curl-to-php-curl-guzzle-guide', destination: '/guides/api-testing/', permanent: true },
      { source: '/blog/curl-to-php-curl-guzzle-guide/', destination: '/guides/api-testing/', permanent: true },
      { source: '/blog/translate-curl-nodejs-fetch-api', destination: '/guides/api-testing/', permanent: true },
      { source: '/blog/translate-curl-nodejs-fetch-api/', destination: '/guides/api-testing/', permanent: true },
      { source: '/blog/debug-cors-errors-api-testing-online', destination: '/guides/api-testing/', permanent: true },
      { source: '/blog/debug-cors-errors-api-testing-online/', destination: '/guides/api-testing/', permanent: true },
      { source: '/blog/uuid-v4-vs-v7-comparison', destination: '/guides/uuid/', permanent: true },
      { source: '/blog/uuid-v4-vs-v7-comparison/', destination: '/guides/uuid/', permanent: true },
      { source: '/blog/uuid-generator-privacy-audit', destination: '/guides/uuid/', permanent: true },
      { source: '/blog/uuid-generator-privacy-audit/', destination: '/guides/uuid/', permanent: true },
      { source: '/blog/best-diff-checker-tools-2026', destination: '/guides/diff/', permanent: true },
      { source: '/blog/best-diff-checker-tools-2026/', destination: '/guides/diff/', permanent: true },
      { source: '/blog/what-is-unified-diff', destination: '/guides/diff/', permanent: true },
      { source: '/blog/what-is-unified-diff/', destination: '/guides/diff/', permanent: true },
      { source: '/blog/web-accessibility-best-practices', destination: '/guides/accessibility/', permanent: true },
      { source: '/blog/web-accessibility-best-practices/', destination: '/guides/accessibility/', permanent: true },
      { source: '/compare/canonical-vs-noindex', destination: '/blog/canonical-url-seo-duplicate-content/', permanent: true },
      { source: '/compare/canonical-vs-noindex/', destination: '/blog/canonical-url-seo-duplicate-content/', permanent: true },

      // Blog consolidation batch 7: Privacy/DevTools pillars (2026-12-22)
      { source: '/blog/why-client-side-tools', destination: '/guides/privacy/', permanent: true },
      { source: '/blog/why-client-side-tools/', destination: '/guides/privacy/', permanent: true },
      { source: '/blog/secure-client-side-tools-privacy', destination: '/guides/privacy/', permanent: true },
      { source: '/blog/secure-client-side-tools-privacy/', destination: '/guides/privacy/', permanent: true },
      { source: '/blog/webtoolkit-pro-trust-network', destination: '/guides/privacy/', permanent: true },
      { source: '/blog/webtoolkit-pro-trust-network/', destination: '/guides/privacy/', permanent: true },
      { source: '/blog/chrome-developer-tools-explained', destination: '/guides/devtools/', permanent: true },
      { source: '/blog/chrome-developer-tools-explained/', destination: '/guides/devtools/', permanent: true },
      { source: '/blog/developer-tools-keyboard-shortcuts', destination: '/guides/devtools/', permanent: true },
      { source: '/blog/developer-tools-keyboard-shortcuts/', destination: '/guides/devtools/', permanent: true },

      // Blog consolidation batch 8: DevOps/WordPress pillars (2026-12-22)
      { source: '/blog/microservices-architecture-guide', destination: '/guides/devops/', permanent: true },
      { source: '/blog/microservices-architecture-guide/', destination: '/guides/devops/', permanent: true },
      { source: '/blog/edge-computing-guide', destination: '/guides/devops/', permanent: true },
      { source: '/blog/edge-computing-guide/', destination: '/guides/devops/', permanent: true },
      { source: '/blog/wordpress-permalink-structures-compared', destination: '/guides/wordpress/', permanent: true },
      { source: '/blog/wordpress-permalink-structures-compared/', destination: '/guides/wordpress/', permanent: true },
      { source: '/blog/wordpress-rest-api-export-csv', destination: '/guides/wordpress/', permanent: true },
      { source: '/blog/wordpress-rest-api-export-csv/', destination: '/guides/wordpress/', permanent: true },

      // Blog consolidation batch 9: Frontend/Encoding pillars, listicles retired (2026-12-23)
      { source: '/blog/server-first-vs-client-rendering-2026', destination: '/guides/frontend/', permanent: true },
      { source: '/blog/server-first-vs-client-rendering-2026/', destination: '/guides/frontend/', permanent: true },
      { source: '/blog/ai-first-development-2026', destination: '/guides/frontend/', permanent: true },
      { source: '/blog/ai-first-development-2026/', destination: '/guides/frontend/', permanent: true },
      { source: '/blog/best-online-wireframe-tools-developers', destination: '/guides/devtools/', permanent: true },
      { source: '/blog/best-online-wireframe-tools-developers/', destination: '/guides/devtools/', permanent: true },
      { source: '/blog/web-tools-2-0-evolution', destination: '/guides/devtools/', permanent: true },
      { source: '/blog/web-tools-2-0-evolution/', destination: '/guides/devtools/', permanent: true },

      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.wtkpro.site' }],
        destination: 'https://wtkpro.site/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'wtkpro-hub.vercel.app' }],
        destination: 'https://wtkpro.site/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'webtoolkit-pro.vercel.app' }],
        destination: 'https://wtkpro.site/:path*',
        permanent: true,
      },
    ]
  },
  // Ensure long-term caching for static assets and security hardening
  async headers() {
    const securityHeaders = [
      {
        key: 'X-Frame-Options',
        value: 'SAMEORIGIN',
      },
      {
        key: 'X-Content-Type-Options',
        value: 'nosniff',
      },
      {
        key: 'Referrer-Policy',
        value: 'strict-origin-when-cross-origin',
      },
      {
        key: 'Content-Security-Policy',
        value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://cdn.jsdelivr.net https://pagead2.googlesyndication.com https://www.googletagmanager.com https://www.google-analytics.com https://adservice.google.com https://va.vercel-scripts.com https://static.cloudflareinsights.com https://vercel.live https://ep2.adtrafficquality.google https://*.google.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net; img-src 'self' data: https://launchnest.io https://pagead2.googlesyndication.com https://www.google-analytics.com https://adservice.google.com https://*.google.com https://*.gstatic.com https://ep1.adtrafficquality.google https://vercel.com https://vercel.live; font-src 'self' https://fonts.gstatic.com https://cdn.jsdelivr.net https://vercel.live; connect-src 'self' https://wtkpro.site https://www.wtkpro.site https://www.google-analytics.com https://stats.g.doubleclick.net https://pagead2.googlesyndication.com https://vitals.vercel-insights.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google https://vercel.live https://cdn.jsdelivr.net https://static.cloudflareinsights.com https://www.googletagmanager.com https://*.google.com https://analytics.google.com wss://*.pusher.com; frame-src 'self' https://googleads.g.doubleclick.net https://*.google.com https://vercel.live https://ep2.adtrafficquality.google; worker-src 'self' blob:; object-src 'none'; upgrade-insecure-requests;",
      },
      {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=()',
      },
      {
        key: 'Strict-Transport-Security',
        value: 'max-age=31536000; includeSubDomains; preload',
      },
      {
        key: 'X-XSS-Protection',
        value: '1; mode=block',
      },
      {
        key: 'Cache-Control',
        value: 'no-transform',
      },
      {
        key: 'X-402-Facilitator',
        value: 'https://stripe.com',
      },
      {
        key: 'X-402-Wallet',
        value: 'acct_1032D82eB69zArt5',
      },
    ]

    if (isDesktop) return [];
    return [
      {
        source: '/',
        headers: [
          ...securityHeaders,
          {
            key: 'Link',
            value: '</llms.txt>; rel="describedby"'
          }
        ]
      },
      {
        source: '/:path*',
        headers: securityHeaders,
      },
      {
        // Kill-switch SW: never cache, always fetch fresh so browsers pick up the unregister immediately
        source: '/sw.js',
        headers: [
          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
          { key: 'Service-Worker-Allowed', value: '/' },
        ],
      },
      {
        // Static assets: 30-day cache with stale-while-revalidate
        source: '/:path*((?!robots\\.txt|sitemap\\.xml).+\\.(?:webp|avif|png|jpg|jpeg|ico|svg|woff2|woff|ttf))',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=2592000, stale-while-revalidate=86400, immutable',
          },
        ],
      },
      {
        // JS/CSS bundles: long cache (Next.js hashes filenames)
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },

    ]
  },
  webpack: (config, { isServer }) => {
    config.experiments = {
      ...config.experiments,
      asyncWebAssembly: true,
    }
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        child_process: false,
      }
    }
    return config
  },
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['lucide-react'],
  }
}

module.exports = withBundleAnalyzer(nextConfig)