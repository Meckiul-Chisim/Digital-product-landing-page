# Adding a product

1. Copy `src/data/products/_template.example.ts` to `src/data/products/<slug>.ts` (files starting with `_` are ignored).
2. Fill the fields. `category` must be a slug in `src/data/categories.ts` (add categories there). `type` picks the layout: `guide-bundle`, `ebook`, `template-pack`, `course`, `resource` (see `src/data/productTypes.ts` for section order and headings; the theme colour follows the type, or set `theme`).
3. Set `paymentUrl` to this product's own https checkout link. Leave it out and the page shows "Currently unavailable".
4. Set `status: 'published'` (`draft` and `coming-soon` stay hidden).
5. Optional images: `cover`, `gallery`, `previews` (put files in `public/products/<slug>/`). Without a cover a typographic one is drawn.
6. Run `npm run dev`; the console warns about invalid fields. Run `npm run build` to prerender pages and sitemap.

Bundles: list the contained products' slugs in `bundleIncludes`. The bundle page then shows a "pick a single resource" shortcut strip (cover, price, Buy button) and an "Individual products" tab, built from each product's own data, so there is nothing else to maintain.

Sections only render when you provide data for them. Use only facts you can verify: no invented testimonials, ratings, customer counts or guaranteed results.

Moving to a database later: `src/data/index.ts` is the only loader; replace its glob with a fetch that returns `Product[]`.
