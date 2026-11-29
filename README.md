# Digital Product Store

A data-driven storefront for digital products (Vite, React, TypeScript, Tailwind 4, React Router). GAIN SMART is the first catalogue entry; nothing in the code is specific to it.

## Run

```
npm install
npm run dev        # development
npm run build      # typecheck, build, prerender per-route HTML, sitemap, robots
npm run preview    # serve dist on :4173, then: node tests/e2e.mjs
```
Set `VITE_SITE_URL=https://your-domain` at build time for canonical/Open Graph URLs and `sitemap.xml`. The build prints any `[[placeholder]]` still in the content.

## Add a product (no React needed)
See [docs/ADDING-PRODUCTS.md](docs/ADDING-PRODUCTS.md). In short: copy `src/data/products/_template.example.ts` to `<slug>.ts`, fill it in, set `status: 'published'`. The product page, catalogue entry, category listing, search entry and SEO tags appear automatically.

## Payment
Each Buy button links only to that product's own `paymentUrl` (https required). If it is missing or invalid, the page shows "Currently unavailable". There is no generic fallback link, no payment verification in the browser and no public download link. `src/lib/payment.ts` is the single decision point.

## Before launch
- Replace every `[[placeholder]]` (publisher name, dates, contact email, legal text); have legal pages reviewed professionally.
- Set `site.name`, `site.contactEmail` in `src/config/site.ts`.
- Confirm GAIN SMART's price and `paymentUrl` against the live listing.
- Add real cover images (`cover` field) if desired; otherwise a typographic cover is drawn.
- Set `VITE_SITE_URL`.

## Future: secure delivery
Currently the checkout provider delivers files. To self-host delivery later, keep it server-side and separate from this static site: payment-provider webhook (signature verified) → record order → issue a single-use, time-limited signed URL to a private object store → email it. Never place files in `public/`. Add this as a backend (serverless functions) without changing the catalogue format.
