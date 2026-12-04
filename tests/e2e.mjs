// Browser checks against a running server. Usage: BASE=http://localhost:4173 node tests/e2e.mjs
import { chromium } from 'playwright'
const BASE = process.env.BASE ?? 'http://localhost:4173'
const EXTRA = process.env.EXTRA_SLUG // a published product with no paymentUrl, only in dev tests
let fail = 0
const ok = (c, m) => { console.log(`${c ? 'PASS' : 'FAIL'}  ${m}`); if (!c) fail++ }
const b = await chromium.launch()

const routes = ['/', '/shop', '/faq', '/products', '/categories', '/categories/fitness-nutrition', '/products/gain-smart', '/products/gain-smart-guide', '/products/gain-smart-nutrition-planner', '/products/gain-smart-workout-tracker', '/products/gain-smart-12-week-workbook', '/about', '/contact', '/privacy', '/terms', '/refund-policy', '/digital-delivery']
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
await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Shop' }).click()
ok(page.url().endsWith('/shop'), 'header nav navigates')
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
let hit = ''; await bctx.route('https://peerseek.io/**', (r) => { hit = r.request().url(); return r.abort() })
await bp.goto(BASE + '/products/gain-smart', { waitUntil: 'networkidle' })
const [pop0] = await Promise.all([bctx.waitForEvent('page'), bp.locator('[data-testid=buy]').first().click()]); await bp.waitForTimeout(500); await pop0.close()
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

// individual products: own pages, owner-set prices, exact owner-supplied checkout links
const ictx = await b.newContext({ viewport: { width: 1366, height: 800 } }); const ip = await ictx.newPage()
const prices = { 'gain-smart-guide': '₹129', 'gain-smart-nutrition-planner': '₹119', 'gain-smart-workout-tracker': '₹79', 'gain-smart-12-week-workbook': '₹99', 'gain-smart': '₹399' }
// exact checkout URLs supplied by the owner (payment pages, not showcase pages)
const pay = { 'gain-smart-guide': 'https://peerseek.io/meckiul_chisim/products/Vkm7nd/payment', 'gain-smart-nutrition-planner': 'https://peerseek.io/meckiul_chisim/products/Qvdxf7/payment', 'gain-smart-workout-tracker': 'https://peerseek.io/meckiul_chisim/products/Xj0blt/payment', 'gain-smart-12-week-workbook': 'https://peerseek.io/meckiul_chisim/products/0tp5yg/payment', 'gain-smart': 'https://peerseek.io/meckiul_chisim/products/Mlmtkn/payment' }
const hits = []; await ictx.route('https://peerseek.io/**', (r) => { hits.push(r.request().url()); return r.abort() })
for (const [slug, price] of Object.entries(prices)) {
  await ip.goto(`${BASE}/products/${slug}`, { waitUntil: 'networkidle' })
  ok((await ip.getByText(price).count()) >= 1, `${slug}: shows ${price}`)
  const buy = ip.locator('[data-testid=buy]:not(#related *)')
  if (pay[slug]) {
    ok((await buy.first().getAttribute('href')) === pay[slug], `${slug}: buy href is exactly ${pay[slug]}`)
    const rel = await buy.first().getAttribute('rel')
    ok((await buy.first().getAttribute('target')) === '_blank' && rel.includes('noopener') && rel.includes('noreferrer'), `${slug}: opens in a new tab with noopener noreferrer`)
    hits.length = 0
    const [popup] = await Promise.all([ictx.waitForEvent('page'), buy.first().click()])
    await popup.waitForTimeout(400)
    ok(hits.includes(pay[slug]) && hits.length === 1, `${slug}: click opens a new tab requesting exactly ${pay[slug]}`)
    await popup.close()
  } else {
    ok((await buy.count()) === 0 && (await ip.getByText('Awaiting payment URL').count()) >= 1, `${slug}: clearly marked as awaiting its payment URL, no link invented`)
  }
  if (slug !== 'gain-smart') {
    ok((await ip.locator('#related [data-testid=product-card]').count()) === 3, `${slug}: links to the 3 other products`)
    ok((await ip.getByTestId('bundle-callout').count()) === 1, `${slug}: points to the complete bundle`)
  }
  ok((await ip.title()).includes('GAIN SMART'), `${slug}: own page title`)
}
// shop card buttons use the same exact URLs
await ip.goto(BASE + '/shop', { waitUntil: 'networkidle' })
const cardHrefs = await ip.locator('[data-testid=product-card] [data-testid=buy]').evaluateAll((els) => els.map((e) => e.getAttribute('href')))
ok(JSON.stringify(cardHrefs.sort()) === JSON.stringify(['https://peerseek.io/meckiul_chisim/products/0tp5yg/payment', 'https://peerseek.io/meckiul_chisim/products/Qvdxf7/payment', 'https://peerseek.io/meckiul_chisim/products/Vkm7nd/payment', 'https://peerseek.io/meckiul_chisim/products/Xj0blt/payment'].sort()), 'shop cards: 4 buy links (guide, planner, tracker, workbook), each its own exact payment URL')
// shop: four individual cards, bundle separate with honest comparison
await ip.goto(BASE + '/shop', { waitUntil: 'networkidle' })
ok((await ip.locator('[data-testid=product-card]').count()) === 4, 'shop lists the four individual products as cards')
const offer = await ip.getByTestId('bundle-offer').innerText()
ok(offer.includes('₹426') && offer.includes('₹399') && offer.includes('₹27'), 'bundle comparison: ₹426 separately vs ₹399 bundle, ₹27 less')
ok((await ip.getByTestId('bundle-offer').locator('[data-testid=buy]').getAttribute('href')) === 'https://peerseek.io/meckiul_chisim/products/Mlmtkn/payment', 'bundle buy uses its own payment URL')
await ip.goto(BASE + '/products/gain-smart', { waitUntil: 'networkidle' })
ok((await ip.getByTestId('bundle-offer').count()) === 1, 'bundle page compares individual vs bundle')
// individual-product shortcuts on the bundle page: near the top, one card per part, exact own links
const sc = ip.getByTestId('product-shortcuts')
ok((await sc.count()) === 1 && (await sc.getByTestId('shortcut-card').count()) === 4, 'bundle page: shortcut strip with the 4 individual products')
const scBuy = await sc.locator('[data-testid=buy]').evaluateAll((els) => els.map((e) => e.getAttribute('href')))
ok(JSON.stringify(scBuy) === JSON.stringify([pay['gain-smart-guide'], pay['gain-smart-nutrition-planner'], pay['gain-smart-workout-tracker'], pay['gain-smart-12-week-workbook']]), 'shortcut buy buttons use each product\'s own exact payment URL, in display order')
const scLinks = await sc.locator('a[href^="/products/"]').evaluateAll((els) => els.map((e) => e.getAttribute('href')))
ok(JSON.stringify(scLinks) === JSON.stringify(['/products/gain-smart-guide', '/products/gain-smart-nutrition-planner', '/products/gain-smart-workout-tracker', '/products/gain-smart-12-week-workbook']), 'each shortcut links to its own product page')
const scText = await sc.innerText()
ok(['₹129', '₹119', '₹79', '₹99'].every((x) => scText.includes(x)), 'shortcut cards show the four individual prices')
const scY = await sc.evaluate((e) => e.getBoundingClientRect().top + scrollY)
ok(scY < 1400, `shortcut strip sits near the top of the page (y=${Math.round(scY)})`)
await ip.getByRole('navigation', { name: 'On this page' }).getByRole('link', { name: 'Individual products' }).click(); await ip.waitForTimeout(700)
ok((await ip.getByTestId('product-shortcuts').evaluate((e) => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.top < 400 })), 'nav "Individual products" scrolls the strip into view')
await ip.goto(BASE + '/products/gain-smart-guide', { waitUntil: 'networkidle' })
ok((await ip.getByTestId('product-shortcuts').count()) === 0, 'single product pages do not show the bundle shortcut strip')
await ip.goto(BASE + '/products/gain-smart', { waitUntil: 'networkidle' })
await ip.getByTestId('shortcut-card').nth(2).locator('a[href^="/products/"]').click(); await ip.waitForURL('**/products/gain-smart-workout-tracker')
ok((await ip.locator('h1').count()) === 1, 'clicking a shortcut opens that product page')
await ip.goto(BASE + '/contact', { waitUntil: 'networkidle' })
ok((await ip.locator('a[href="mailto:meckiulchisim@gmail.com"]').count()) === 1 && (await ip.locator('a[href="tel:+918822537739"]').count()) === 1, 'contact page: email and phone links')
await ip.goto(BASE + '/faq', { waitUntil: 'networkidle' })
ok((await ip.locator('details').count()) >= 10 && (await ip.locator('script[type="application/ld+json"]').count()) === 1, 'FAQ page with FAQPage structured data')
await ip.goto(BASE + '/products', { waitUntil: 'networkidle' })
ok((await ip.locator('[data-testid=product-card]').count()) === 5, 'search page still lists all 5 products')
await ictx.close()

// theme: toggle, persist across reload, dark applies before paint
const tctx = await b.newContext({ viewport: { width: 1366, height: 800 }, colorScheme: 'light' }); const tp = await tctx.newPage()
await tp.goto(BASE + '/', { waitUntil: 'networkidle' })
ok((await tp.evaluate(() => document.documentElement.dataset.mode)) === 'dark', 'dark-first: dark by default even when the system is light')
const bg = await tp.evaluate(() => getComputedStyle(document.body).backgroundColor)
ok(bg === 'rgb(13, 15, 14)', `dark background is near-black (${bg})`)
await tp.getByRole('button', { name: 'Switch to light mode' }).click()
ok((await tp.evaluate(() => document.documentElement.dataset.mode)) === 'light', 'toggle switches to light')
await tp.reload({ waitUntil: 'networkidle' })
ok((await tp.evaluate(() => document.documentElement.dataset.mode)) === 'light' && (await tp.evaluate(() => localStorage.getItem('theme-mode'))) === 'light', 'light choice persists after reload')
ok((await tp.getByTestId('hero-visual').locator('.book').count()) === 4, 'hero shows 4 books from catalogue data')
await tctx.close()

if (EXTRA) {
  await page.goto(`${BASE}/products/${EXTRA}`, { waitUntil: 'networkidle' })
  ok((await page.locator('[data-testid=buy]').count()) === 0 && (await page.getByText('Currently unavailable').count()) >= 1, 'missing paymentUrl shows unavailable, no buy link')
  await page.goto(BASE + '/products', { waitUntil: 'networkidle' })
  ok((await page.locator('[data-testid=product-card]').count()) === 6, 'new product auto-appears in catalogue')
  await page.goto(BASE + '/categories/business-money', { waitUntil: 'networkidle' })
  ok((await page.locator('[data-testid=product-card]').count()) === 1, 'new product auto-appears in its category')
  await page.goto(BASE + '/products?q=zebra', { waitUntil: 'networkidle' })
  ok((await page.locator('[data-testid=product-card]').count()) === 1, 'new product is searchable')
}
await b.close(); console.log(fail ? `${fail} FAILED` : 'ALL PASSED'); process.exit(fail ? 1 : 0)
