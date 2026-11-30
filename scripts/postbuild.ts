// Runs after `vite build`: writes one HTML file per route with unique head tags, plus sitemap.xml and robots.txt,
// and reports any [[placeholder]] left in the site. Set VITE_SITE_URL for absolute canonical/OG/sitemap URLs.
import { createServer } from 'vite'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import type { Category, Product } from '../src/data/types'

const dist = 'dist'
const base = (process.env.VITE_SITE_URL ?? '').replace(/\/$/, '')
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const { products, categories } = await vite.ssrLoadModule('/src/data/index.ts')
const { staticPages } = await vite.ssrLoadModule('/src/data/pages.ts')
const { legalDocs } = await vite.ssrLoadModule('/src/data/legal.ts')
const { site } = await vite.ssrLoadModule('/src/config/site.ts')
const { productMeta, pageTitle } = await vite.ssrLoadModule('/src/lib/seo.ts')

interface M { title: string; description: string; path: string; image?: string; type?: string; jsonLd?: object[]; noindex?: boolean }
const routes: M[] = [
  ...staticPages,
  ...(categories as Category[]).map((c) => ({ title: c.name, description: c.description, path: `/categories/${c.slug}` })),
  ...(products as Product[]).map((p) => productMeta(p)),
]
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const template = readFileSync(join(dist, 'index.html'), 'utf8')

function render(m: M) {
  const title = m.path === '/' ? site.name : pageTitle(m.title)
  const url = base + m.path
  const tags = [
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta name="robots" content="${m.noindex ? 'noindex' : 'index,follow'}" />`,
    base && `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:type" content="${m.type === 'product' ? 'product' : 'website'}" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    base && `<meta property="og:url" content="${url}" />`,
    m.image && base && `<meta property="og:image" content="${base}${m.image}" />`,
    `<meta name="twitter:card" content="${m.image ? 'summary_large_image' : 'summary'}" />`,
    ...(m.jsonLd ?? []).map((o) => `<script type="application/ld+json" data-seo="1">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`),
  ].filter(Boolean).join('\n    ')
  return template
    .replace(/<title>.*?<\/title>/s, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description"[^>]*>\s*/, '')
    .replace('</head>', `  ${tags}\n  </head>`)
}

for (const m of routes) {
  const file = m.path === '/' ? join(dist, 'index.html') : join(dist, m.path, 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, render(m))
}
writeFileSync(join(dist, '404.html'), render({ title: 'Page not found', description: 'This page does not exist.', path: '/404', noindex: true }))

if (base) {
  const urls = routes.map((r) => `  <url><loc>${base}${r.path === '/' ? '/' : r.path}</loc></url>`).join('\n')
  writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
  writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`)
} else {
  writeFileSync(join(dist, 'robots.txt'), 'User-agent: *\nAllow: /\n')
  console.warn('! VITE_SITE_URL not set: sitemap.xml skipped and canonical/OG URLs omitted. Set it for production.')
}

// Placeholder report
const hits = new Set<string>()
const scan = (v: unknown) => { const s = JSON.stringify(v); for (const m of s.match(/\[\[[^\]]+\]\]/g) ?? []) hits.add(m) }
scan(site); scan(legalDocs); scan(products)
const noPay = (products as Product[]).filter((p) => !p.paymentUrl).map((p) => p.slug)
if (noPay.length) console.warn(`! ${noPay.length} published product(s) have no paymentUrl (Buy shows Unavailable): ${noPay.join(', ')}`)
console.log(`Prerendered ${routes.length} routes${base ? ', sitemap written' : ''}.`)
if (hits.size) console.warn(`! ${hits.size} placeholder(s) still in content (fill before launch): ${[...hits].join(', ')}`)
await vite.close()
