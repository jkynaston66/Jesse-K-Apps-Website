# Jesse K Apps Website

The official static website for Jesse K Apps, LLC. It uses semantic HTML, shared CSS, and a small amount of vanilla JavaScript—no framework, package manager, build step, or external runtime dependency.

## Project structure

- `index.html` — home page
- `products/` — overview and general/business product pages
- `products/jk-mailer/` — browser newsletter product, Free/Pro plans, and studio links
- `sports/` — Jesse K Sports and the canonical LiveEdge product page
- `solutions/` — audience-focused Jesse K Books landing pages
- `products/jesse-k-books/` — product, downloads, Privacy Policy, and User Agreement
- `products/jesse-k-mileage/` — product, Privacy Policy, and User Agreement
- `about/`, `support/`, `privacy/`, `terms/` — company pages
- `assets/css/styles.css` — shared design system and responsive styles
- `assets/js/site.js` — mobile navigation and current-year enhancement
- `assets/favicon.svg` — compact Jesse K Apps brand favicon
- `assets/brand/` — approved Jesse K Apps PNG logo and product-specific SVG icons
- `assets/css/brand.css` — shared brand refinement and logo presentation
- `404.html`, `robots.txt`, `sitemap.xml` — hosting and search support

## Run locally

The pages can be opened directly, but a local server provides clean route behavior:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. No installation is required. A different available local port may also be used.

## Production hosting

The existing production service is the asset-only Cloudflare Worker `jesse-k-apps-website`, in account `e7931d5fa20e92313f776cf1756fa66e`, serving `https://jessekapps.com`. Explicitly select this account and authenticate with an identity that can publish `jesse-k-apps-website`. The existing `jk-mailer-llc` profile is scoped to Mailer and currently returns "No access" for the website; do not assume it can deploy this service. The old personal account also contains a service with the same name, but its domain zone is marked moved and it does not serve the live domain. Preserve the active service and its custom domains. There is no framework build step. `.assetsignore` excludes repository metadata, local state, development scripts, documentation, and duplicate `index 2.html` backup copies from uploads.

Before publication, run `node scripts/validate-site.mjs` and `git diff --check`. Inspect the current deployment with Wrangler. Upload a version with the repository root as its assets directory, retaining the existing compatibility date and settings; verify the preview before deploying that exact version. Do not assume a Git push alone has published the latest source: the live service has previously lagged behind the repository.

## Search and AI discovery

The homepage, product directory, and product pages carry canonical URLs, descriptive titles and descriptions, and JSON-LD. Public product details and FAQs remain readable without JavaScript. Keep `sitemap.xml` and the optional `llms.txt` product index consistent with visible release status and pricing. `llms.txt` is a convenience for tools that use it, not a Google ranking mechanism. The wildcard allow rule in `robots.txt` already allows search crawlers, including OAI-SearchBot.

After publication, submit `https://jessekapps.com/sitemap.xml` in Google Search Console and inspect/request indexing for changed product pages. Use actual Search Console clicks, impressions, queries and indexing status to assess results; structured data and crawl permissions do not guarantee rankings or AI recommendations.

## Updating content

Edit the relevant page's HTML for copy and page-specific content. Update shared colors, spacing, and components in `assets/css/styles.css`. Navigation and footer markup are repeated intentionally so the site remains functional without JavaScript; update those sections across every HTML page when adding routes.
