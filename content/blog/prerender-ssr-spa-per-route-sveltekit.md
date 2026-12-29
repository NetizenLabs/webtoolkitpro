---
title: "Prerender, SSR or SPA per Route: How to Choose in SvelteKit"
seoTitle: "SvelteKit Prerender vs SSR vs SPA per Route"
description: "SvelteKit lets you choose prerender, SSR or SPA per route. Match each route group to the right rendering mode, then verify crawler output and page weight."
date: "2026-12-29"
lastUpdated: "2026-12-29"
category: "Developer Tools"
tags: ["SvelteKit", "SSR", "Prerendering"]
keywords: ["sveltekit prerender ssr csr", "sveltekit per route rendering", "adapter-static fallback spa", "sveltekit page options"]
readTime: "8 min read"
tldr: "Do not pick one rendering mode for a whole SvelteKit app. Prerender routes that are the same for everyone, server-render public routes that change often, and make private per-user routes client-only, then verify what crawlers actually receive."
author: "Filip Lauc"
faqs:
  - q: "Can SvelteKit prerender some routes and server-render others?"
    a: "Yes. Page options such as prerender, ssr and csr are exported per route or per layout, and a page can override its layout. Static content can be prerendered while pricing or listings stay server-rendered and private app routes stay client-only."
  - q: "What does ssr = false do in SvelteKit?"
    a: "It skips server rendering for that route, so the browser renders it after JavaScript loads. That suits private dashboards behind a login, but it leaves crawlers with an empty shell, so it should not be set on content pages you want indexed."
  - q: "How do I check what a crawler sees on a SvelteKit page?"
    a: "Fetch the page without JavaScript, for example with curl, and look for the heading and main text in the returned HTML. If they are missing, the content is client-rendered and a crawler that does not run JavaScript sees nothing."
---

*Guest post by Filip Lauc, CEO of Jaspero.*

Most SvelteKit apps I inherit picked one rendering mode on day one and applied it everywhere. Usually it's the default (server-side rendering for everything), sometimes it's an `adapter-static` build with a fallback page, which quietly turns the whole site into a single-page app. Neither is wrong. Applied to every route, both are expensive in a different place.

SvelteKit lets you decide per route, and the decision is three lines of code. The hard part is knowing which line goes where, and checking afterwards that you got what you meant. This is how we do it on client projects and on our own site.

## Why one rendering mode for the whole app rarely fits

A typical product built on SvelteKit has at least three kinds of page:

- **Pages that are the same for everyone and change rarely** : the homepage, docs, blog posts, a tool's description page.
- **Pages that are the same for everyone but change often** : pricing pulled from a database, a public listing, search results.
- **Pages that are different for every user** : dashboards, settings, an editor, anything behind a login.

Prerender everything and the second group goes stale between builds. Server-render everything and you pay for a server round trip on pages that could have been a file on a CDN. Make everything client-only and the first group shows crawlers an empty `<div>`.

The fix is not a smarter global default. It's matching each group to the mode that suits it.

## The three switches

SvelteKit exposes page options you export from `+page.js`, `+page.server.js`, `+layout.js` or `+layout.server.js`. A layout's options apply to every route beneath it, and a page can override them.

```js
export const prerender = true; // render at build time, serve as a static file
export const ssr = false; // skip server rendering, render in the browser only
export const csr = false; // ship no client JavaScript for this page at all
```

That gives you four useful combinations:

| Route kind | prerender | ssr | csr |
| --- | --- | --- | --- |
| Static content (docs, blog, tool landing pages) | true | default | default, or false if nothing is interactive |
| Public but changing (pricing, listings) | false | default | default |
| Private app (dashboard, editor) | false | false | default |
| Pure text page (legal, changelog) | true | default | false |

## The per-route decision

### Prerender what is the same for everyone

Content pages are the easy win. Put the option on the layout so every page in the section inherits it:

```js
// src/routes/docs/+layout.js
export const prerender = true;
```

For dynamic routes, SvelteKit's crawler finds pages by following links from your entry points. If some pages aren't linked from anywhere, list them yourself:

```js
// src/routes/tools/[slug]/+page.js
import { error } from '@sveltejs/kit';
import { tools } from '$lib/catalogue.js';

export const prerender = true;

export function entries() {
 return tools.map((tool) => ({ slug: tool.slug }));
}

export function load({ params }) {
 const tool = tools.find((t) => t.slug === params.slug);
 if (!tool) error(404, 'Tool not found');
 return { tool };
}
```

The build now writes one HTML file per tool. The crawler-visible content (title, description, how-to text) is in that file, no server involved.

### Keep tool UIs interactive without making the page client-only

Browser-based tools are where people reach for `ssr = false` and regret it. The tool itself (a canvas, a PDF library, a WebAssembly module) only makes sense in the browser, but the page around it is exactly what you want indexed.

Prerender the page and load the heavy part after hydration instead:

```svelte<!-- src/routes/tools/[slug]/+page.svelte -->
<script>
 import { onMount } from 'svelte';

 let { data } = $props();
 let Tool = $state(null);

 const widgets = import.meta.glob('/src/lib/widgets/*.svelte');

 onMount(async () => {
 const load = widgets[`/src/lib/widgets/${data.tool.slug}.svelte`];
 if (load) Tool = (await load()).default;
 });
</script>

<svelte:head>
 <title>{data.tool.name}</title>
 <meta name="description" content={data.tool.summary} />
</svelte:head>

<h1>{data.tool.name}</h1>
<p>{data.tool.summary}</p>

{#if Tool}
 <Tool />
{:else}
 <p>Loading the tool…</p>
{/if}
```

`import.meta.glob` gives Vite a separate chunk per widget, so a visitor on the JSON formatter never downloads the image resizer's code. The title, description and explanatory text are in the static HTML for crawlers and for anyone on a slow connection.

### Server-render what is public but changes

Pricing, listings and search results should be in the HTML for crawlers, but a rebuild every time the data changes is a bad trade. Leave them on SSR and let a CDN absorb the load with cache headers:

```js
// src/routes/pricing/+page.server.js
export async function load({ fetch, setHeaders }) {
 const res = await fetch('/api/plans');

 setHeaders({
 'cache-control': 'public, max-age=0, s-maxage=300, stale-while-revalidate=600'
 });

 return { plans: await res.json() };
}
```

Browsers always revalidate, the CDN serves a copy for five minutes and keeps serving the old one while it refreshes. The page is never more than a few minutes behind, and your server sees a fraction of the traffic.

### Keep private app routes client-only

Dashboards and editors are per user, sit behind a login and should never be indexed. Server-rendering them mostly adds latency and complexity (sessions on the server, data fetched twice). Turn SSR off for the whole section:

```js
// src/routes/app/+layout.js
export const ssr = false;
export const prerender = false;
```

Then make sure crawlers don't waste time there. A `noindex` meta tag won't help on its own, because with `ssr = false` nothing in `<svelte:head>` reaches the HTML a crawler downloads. Use a header instead:

```js
// src/hooks.server.js
export async function handle({ event, resolve }) {
 const response = await resolve(event);
 if (event.url.pathname.startsWith('/app')) {
 response.headers.set('x-robots-tag', 'noindex');
 }
 return response;
}
```

Don't also block `/app` in [`robots.txt`](https://wtkpro.site/tools/robots-txt-toolkit/): a crawler that can't request the page never sees the header.

## What to check in the browser before and after a change

Rendering changes are easy to get subtly wrong, so measure the route before and after. Three checks cover most of it.

**1. What a crawler sees.** Fetch the page without JavaScript and look for the content you care about:

```bash
curl -s https://example.com/tools/json-formatter | grep -o '<h1[^>]*>[^<]*'
```

If that comes back empty, the heading is rendered in the browser and a crawler that doesn't run JavaScript sees nothing. In Chrome, DevTools → Command menu → "Disable JavaScript" and a reload shows you the same thing visually.

**2. Page weight.** Measure the HTML and the JavaScript it pulls in, compressed, the way a visitor gets them:

```bash
curl -s --compressed -o /dev/null -w '%{size_download}\n' https://example.com/tools/json-formatter
```

For the JavaScript, the Network panel filtered to JS with "Disable cache" on gives you the total transferred. As a reference point, when I measured one of our own blog posts on jaspero.co with exactly these commands, the HTML was 40.7 KB raw and 11.6 KB compressed, and the nine JavaScript modules it preloads came to about 50 KB compressed. Run the same commands on your routes and keep the numbers next to the change.

**3. Hydration cost.** Record a Performance profile on a mid-range mobile setting (4x CPU slowdown) and look at the long tasks after the HTML arrives. On a prerendered page with a lazily loaded tool, the hydration work should be small and the tool's chunk should show up as a separate request after it. If the tool's code is in the first bundle, the dynamic import isn't splitting the way you expect.

## Common mistakes

### A prerendered page that goes stale

The classic one: someone marks the pricing page `prerender = true` because it's "mostly static", and three weeks later the site still shows last month's prices because nobody triggered a build. Prerender only what you'd be happy to update by deploying. If the data lives in a database or a CMS that non-developers edit, either rebuild on every content change (a webhook from the CMS into your CI) or use SSR with cache headers as above.

A quieter version of the same problem: a prerendered page that reads the date, the user's locale or a feature flag during `load`. The value is frozen at build time. Anything that should differ per request doesn't belong in a prerendered route.

### A client-only route that never gets indexed

The opposite mistake: `ssr = false` set on the root layout, often to work around a library that touches `window` during import. It fixes the error and turns every page into an empty shell for crawlers. Search results show the bare title or nothing.

Fix the library instead. Import it inside `onMount` or behind the `browser` flag from `$app/environment`, and keep `ssr = false` for the routes that truly only exist in the browser.

### Prerendering with a fallback you didn't notice

With `adapter-static` and a `fallback` page, any route you forgot to prerender still "works", because the fallback serves it as a client-rendered SPA. Everything looks fine in the browser. Check the build output for which routes were actually written as HTML, and run the `curl` check above on a few routes you expect to be prerendered.

## A short checklist for your own routes

1. List your routes and put each into one of the three groups: same for everyone and rarely changing, same for everyone but changing, per user.
2. Set `prerender = true` on the layouts of the first group, SSR with `cache-control` on the second, `ssr = false` on the third.
3. Move browser-only libraries into `onMount` or a dynamic import instead of turning SSR off.
4. For every route a crawler should see, run the `curl` check and confirm the heading and main text are in the HTML.
5. Send `x-robots-tag: noindex` on client-only private routes.
6. Measure compressed HTML and JavaScript per route before and after, and keep the numbers with the pull request.
7. After each build, confirm the routes you expect to be prerendered were written as files.

The rendering mode is a per-route property of your app, not a project setting. Treat it that way and you get static-file speed on content, fresh data where it matters and app routes that don't pretend to be web pages. We go deeper into how SvelteKit's output compares with other frameworks in [our SvelteKit vs Next.js performance write-up](https://jaspero.co/blog/sveltekit-vs-nextjs-performance).

---

*Filip Lauc is the CEO of Jaspero, a software development agency in Osijek, Croatia. A full-stack JavaScript developer with over a decade of experience across Angular, Svelte and Node.js, he leads Jaspero's work as a long-term embedded engineering partner for startups and growing businesses.*
