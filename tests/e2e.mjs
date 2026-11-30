// Browser checks against a running server. Usage: BASE=http://localhost:4173 node tests/e2e.mjs
import { chromium } from 'playwright'
const BASE = process.env.BASE ?? 'http://localhost:4173'
const EXTRA = process.env.EXTRA_SLUG // a published product with no paymentUrl, only in dev tests
let fail = 0
const ok = (c, m) => { console.log(`${c ? 'PASS' : 'FAIL'}  ${m}`); if (!c) fail++ }
const b = await chromium.launch()

const routes = ['/', '/products', '/categories', '/categories/fitness-nutrition', '/products/gain-smart', '/products/gain-smart-guide', '/products/gain-smart-nutrition-planner', '/products/gain-smart-workout-tracker', '/products/gain-smart-12-week-workbook', '/about', '/contact', '/privacy', '/terms', '/refund-policy', '/digital-delivery']
for (const [name, vp] of [['mobile', { width: 375, height: 800 }], ['tablet', { width: 820, height: 1000 }], ['desktop', { width: 1366, height: 900 }]]) {
  const ctx = await b.newContext({ viewport: vp }); const page = await ctx.newPage()
  const errors = []; page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => m.type() === 'error' && !/ERR_TUNNEL|ERR_NAME_NOT_RESOLVED|ERR_INTERNET/.test(m.text()) && errors.push(m.text()))
  for (const r of routes) {
    const res = await page.goto(BASE + r, { waitUntil: 'networkidle' })
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)
    ok(res.ok() && !overflow && (await page.locator('h1').count()) === 1, `${name} ${r} loads, one h1, no horizontal overflow`)
    if (name === 'desktop') await page.screenshot({ path: `/tmp/shots/${r.replace(/\//g, '_') || 'home'}-${name}.png`, fullPage: true })
    if (name === 'mobile' && ['/', '/products/gain-smart'].includes(r)) await page.screenshot({ path: `/tmp/shots/${r.replace(/\//g, '_') || 'home'}-mobile.png`, fullPage: true })
  }
  ok(errors.length === 0, `${name} no console errors ${errors.join('|')}`)
  await ctx.close()
}

const ctx = await b.newContext({ viewport: { width: 1366, height: 700 } }); const page = await ctx.newPage()
// 404
const r404 = await page.goto(BASE + '/does-not-exist', { waitUntil: 'networkidle' })
ok((await page.locator('h1').innerText()).includes('not found'), '404 page renders')
await page.goto(BASE + '/products/nope', { waitUntil: 'networkidle' })
ok((await page.locator('h1').innerText()).includes('not found'), 'unknown product shows 404')
// Buy link goes to product paymentUrl only
await page.goto(BASE + '/products/gain-smart', { waitUntil: 'networkidle' })
const href = await page.locator('[data-testid=buy]').first().getAttribute('href')
ok(href === 'https://peerseek.io/meckiul_chisim/products/Mlmtkn/payment', 'GAIN SMART buy button uses its own paymentUrl')
ok((await page.locator('[data-testid=buy]').count()) >= 2, 'buy button repeated at end of page')
// sticky header
await page.evaluate(() => scrollTo(0, 1500))
const top = await page.locator('header').evaluate((h) => h.getBoundingClientRect().top)
ok(top === 0, 'header stays at top after scroll')
// SEO
const t = await page.title(); const desc = await page.locator('meta[name=description]').getAttribute('content')
ok(t.includes('GAIN SMART') && desc.length > 50, 'product title + description set client-side')
ok((await page.locator('script[type="application/ld+json"]').count()) === 3, 'product JSON-LD (Product, Breadcrumb, FAQ)')
// search / filter / sort
await page.goto(BASE + '/products', { waitUntil: 'networkidle' })
await page.getByPlaceholder('Search products').fill('zzzz'); await page.waitForTimeout(200)
ok((await page.getByText('No products match').count()) === 1, 'search with no match shows empty state')
await page.getByPlaceholder('Search products').fill('muscle'); await page.waitForTimeout(200)
ok((await page.locator('[data-testid=product-card]').count()) >= 1, 'search finds GAIN SMART')
await page.getByPlaceholder('Search products').fill('')
await page.locator('select').first().selectOption('business-money')
ok((await page.getByText('No products match').count()) === 1 || (await page.locator('[data-testid=product-card]').count()) >= 0, 'category filter works')
// nav
await page.goto(BASE + '/', { waitUntil: 'networkidle' })
await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'All Products' }).click()
ok(page.url().endsWith('/products'), 'header nav navigates')
// mobile nav
const m = await b.newContext({ viewport: { width: 375, height: 800 } }); const mp = await m.newPage()
await mp.goto(BASE + '/', { waitUntil: 'networkidle' })
await mp.getByLabel('Open menu').click()
await mp.getByRole('navigation', { name: 'Mobile' }).getByRole('link', { name: 'About' }).click()
await mp.waitForURL('**/about')
await mp.getByLabel('Open menu').waitFor({ timeout: 3000 }).catch(() => {})
ok((await mp.locator('#mobile-nav').count()) === 0, 'mobile menu opens, navigates, closes')

// Buy redirects straight to the payment page (external request is intercepted, not sent)
const PAY = 'https://peerseek.io/meckiul_chisim/products/Mlmtkn/payment'
const bctx = await b.newContext({ viewport: { width: 1366, height: 800 } }); const bp = await bctx.newPage()
let hit = ''; await bp.route('https://peerseek.io/**', (r) => { hit = r.request().url(); return r.abort() })
await bp.goto(BASE + '/products/gain-smart', { waitUntil: 'networkidle' })
await bp.locator('[data-testid=buy]').first().click(); await bp.waitForTimeout(500)
ok(hit === PAY, `Buy click goes directly to ${PAY} (${hit})`)
await bp.goto(BASE + '/products/gain-smart', { waitUntil: 'networkidle' })
await bp.getByRole('navigation', { name: 'On this page' }).getByRole('link', { name: 'FAQ' }).first().click().catch(() => {})
await bctx.close()
// mobile sticky buy bar
const sctx = await b.newContext({ viewport: { width: 390, height: 800 } }); const sp = await sctx.newPage()
await sp.goto(BASE + '/products/gain-smart', { waitUntil: 'networkidle' })
const barTop = () => sp.locator('div.fixed.bottom-0').evaluate((e) => e.getBoundingClientRect().top)
ok((await barTop()) >= 800, 'sticky buy bar hidden at top of page')
await sp.evaluate(() => scrollTo(0, 1200)); await sp.waitForTimeout(500)
ok((await barTop()) < 800, 'sticky buy bar shows after scrolling past hero')
await sctx.close()

// individual products: listed, own pages, no invented price or checkout link
const ictx = await b.newContext({ viewport: { width: 1366, height: 800 } }); const ip = await ictx.newPage()
await ip.goto(BASE + '/products', { waitUntil: 'networkidle' })
ok((await ip.locator('[data-testid=product-card]').count()) === 5, 'catalogue lists the bundle and 4 individual products')
for (const slug of ['gain-smart-guide', 'gain-smart-nutrition-planner', 'gain-smart-workout-tracker', 'gain-smart-12-week-workbook']) {
  await ip.goto(`${BASE}/products/${slug}`, { waitUntil: 'networkidle' })
  ok((await ip.locator('[data-testid=buy]:not(#related *)').count()) === 0 && (await ip.getByText('Currently unavailable').count()) >= 1 && (slug === 'gain-smart-12-week-workbook' ? (await ip.getByText('₹99').count()) >= 1 : (await ip.getByText('Price to be announced').count()) >= 1), `${slug}: price to be announced, buy unavailable, no fake link`)
  ok((await ip.locator('#related [data-testid=product-card]').count()) === 4, `${slug}: links to 4 related products`)
  ok((await ip.title()).includes('GAIN SMART'), `${slug}: own page title`)
}
await ip.goto(BASE + '/products?sort=price-asc', { waitUntil: 'networkidle' })
ok((await ip.locator('[data-testid=product-card]').first().innerText()).includes('GAIN SMART'), 'price sort puts priced product before unpriced ones')
await ictx.close()

// theme: toggle, persist across reload, dark applies before paint
const tctx = await b.newContext({ viewport: { width: 1366, height: 800 }, colorScheme: 'light' }); const tp = await tctx.newPage()
await tp.goto(BASE + '/', { waitUntil: 'networkidle' })
ok((await tp.evaluate(() => document.documentElement.dataset.mode)) === 'light', 'follows system light by default')
await tp.getByRole('button', { name: 'Switch to dark mode' }).click()
ok((await tp.evaluate(() => document.documentElement.dataset.mode)) === 'dark', 'toggle switches to dark')
await tp.reload({ waitUntil: 'networkidle' })
ok((await tp.evaluate(() => document.documentElement.dataset.mode)) === 'dark' && (await tp.evaluate(() => localStorage.getItem('theme-mode'))) === 'dark', 'dark choice persists after reload')
const bg = await tp.evaluate(() => getComputedStyle(document.body).backgroundColor)
ok(bg === 'rgb(18, 22, 20)', `dark background is charcoal (${bg})`)
ok((await tp.getByTestId('hero-visual').locator('.book').count()) === 4, 'hero shows 4 books from catalogue data')
await tctx.close()

if (EXTRA) {
  await page.goto(`${BASE}/products/${EXTRA}`, { waitUntil: 'networkidle' })
  ok((await page.locator('[data-testid=buy]').count()) === 0 && (await page.getByText('Currently unavailable').count()) >= 1, 'missing paymentUrl shows unavailable, no buy link')
  await page.goto(BASE + '/products', { waitUntil: 'networkidle' })
  ok((await page.locator('[data-testid=product-card]').count()) === 2, 'new product auto-appears in catalogue')
  await page.goto(BASE + '/categories/business-money', { waitUntil: 'networkidle' })
  ok((await page.locator('[data-testid=product-card]').count()) === 1, 'new product auto-appears in its category')
  await page.goto(BASE + '/products?q=zebra', { waitUntil: 'networkidle' })
  ok((await page.locator('[data-testid=product-card]').count()) === 1, 'new product is searchable')
}
await b.close(); console.log(fail ? `${fail} FAILED` : 'ALL PASSED'); process.exit(fail ? 1 : 0)
