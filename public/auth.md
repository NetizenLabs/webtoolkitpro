# WebToolkit Pro auth.md

Agent registration and access information for https://wtkpro.site
(WebToolkit Pro, operated by Netizen Labs).

## Audience

AI agents and automated clients that want to discover and use WebToolkit
Pro's 160 free developer tools, guides, and public checker APIs.

## Registration

No registration is required, and there is no agent registration endpoint.
WebToolkit Pro has no OAuth authorization server, no user accounts for
tool use, and no API keys for its public tools. Do not attempt to register
an account or obtain a credential: access is anonymous and public.

- Identity type: anonymous
- Registration endpoint: none (not offered)
- Credential issued: none
- Credential use: send no Authorization header; public endpoints accept
  unauthenticated requests

## What agents can use

- Tool directory: https://wtkpro.site/tools/ — 160 tools, most run
  entirely client-side in the browser; server-side checker tools are
  labelled on their pages.
- Guides: https://wtkpro.site/guides/
- LLM directory: https://wtkpro.site/llms.txt
- Sitemap: https://wtkpro.site/sitemap.xml
- API catalog: https://wtkpro.site/.well-known/api-catalog
- OpenAPI description: https://wtkpro.site/openapi.json
- A2A Agent Card: https://wtkpro.site/.well-known/agent-card.json

Public checker APIs (unauthenticated, rate-limited, trailing slash
required), for example:

- `GET https://wtkpro.site/api/ssl-check/?domain=example.com`
- `GET https://wtkpro.site/api/http-headers/?url=https://example.com`
- `GET https://wtkpro.site/api/compression-test/?url=https://example.com`
- `GET https://wtkpro.site/api/site-audit/?url=https://example.com`
- `GET https://wtkpro.site/api/domain-signals/?domain=example.com`

## Identifying your agent

WebToolkit Pro publishes a Web Bot Auth key directory at
https://wtkpro.site/.well-known/http-message-signatures-directory for
verifying requests that WebToolkit Pro itself sends. Agents calling
WebToolkit Pro should identify themselves with a descriptive
`User-Agent` and respect https://wtkpro.site/robots.txt, including its
Content-Signal line (`ai-train=no, search=yes, ai-input=no`): search
indexing is welcome, AI training use is not.

## Limits and fair use

Checker APIs are rate-limited and validate target URLs (public
http/https on ports 80/443 only; private, reserved, and metadata
addresses are rejected). Do not use them to scan third parties you do
not own or have permission to test.

## Contact

Operator: Netizen Labs — https://netizenlabs.online
Site contact: https://wtkpro.site/contact/
