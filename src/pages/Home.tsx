import { Link } from 'react-router-dom'
import { ArrowRight, Download, FileText, Layers, ShieldCheck, ListChecks, MousePointerClick } from 'lucide-react'
import type { ReactNode } from 'react'
import { categoriesWithCounts } from '../lib/catalog'
import { products } from '../data'
import { staticPages } from '../data/pages'
import { site } from '../config/site'
import { useSeo } from '../hooks/useSeo'
import { BuyButton, Container, PriceTag, ProductGrid, Reveal, SectionHeading } from '../components/ui'
import { btn } from '../lib/cn'
import { BookStackArt, HeroComposition, OpenBookArt, ProductVisual } from '../components/Book'
import type { Product } from '../data/types'
import { bookItems, bookTitles } from '../lib/books'
import { CategoryIcon } from './Categories'

function Hero() {
  const lead = products.find((p) => p.featured) ?? products[0]
  // Books in the hero come from the catalogue: the lead product's parts, or the products themselves.
  const items = lead && bookTitles(lead).length >= 2
    ? bookItems(lead).map((b) => ({ title: b.title, label: lead.name, image: b.image?.src }))
    : products.slice(0, 4).map((p) => ({ title: p.name, label: p.type.replace('-', ' ') }))
  return (
    <section className="relative overflow-hidden border-b border-line">
      <OpenBookArt className="pointer-events-none absolute -left-16 top-24 hidden w-[34rem] text-ink opacity-[.045] lg:block" />
      <Container className="relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-8 lg:py-24">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">Digital guides, planners and templates</p>
          <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-6xl">Made to be used, not just downloaded.</h1>
          <p className="mt-5 max-w-lg text-lg text-muted">{site.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/products" className={btn()}>Browse products <ArrowRight className="size-4" aria-hidden /></Link>
            {lead && <Link to={`/products/${lead.slug}`} className={btn('ghost')}>See {lead.name}</Link>}
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {['Digital download', 'No physical shipping', 'One-time payment'].map((t) => <li key={t} className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-accent" aria-hidden />{t}</li>)}
          </ul>
        </div>
        {items.length > 0 && <HeroComposition items={items} photos={site.heroPhotos} />}
      </Container>
    </section>
  )
}

/** Larger layout used when the catalogue has a single featured product. */
function FeatureCard({ product }: { product: Product }) {
  return (
    <article className="group grid overflow-hidden rounded-lg border border-line bg-surface md:grid-cols-2" data-testid="product-card" data-theme={product.theme}>
      <ProductVisual product={product} large className="aspect-[4/3] rounded-none md:aspect-auto md:min-h-80" />
      <div className="flex flex-col justify-center gap-3 p-6 sm:p-10">
        <p className="text-xs capitalize text-muted">{product.category.replace(/-/g, ' ')}{product.badge ? ` · ${product.badge}` : ''}</p>
        <h3 className="text-2xl font-extrabold sm:text-3xl"><Link to={`/products/${product.slug}`} className="hover:text-accent">{product.name}</Link></h3>
        <p className="text-muted">{product.shortDescription}</p>
        <ul className="my-1 space-y-1 text-sm">{product.contents.slice(0, 4).map((c) => <li key={c.title} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />{c.title}{c.detail && <span className="text-muted">· {c.detail.split(' · ')[0]}</span>}</li>)}</ul>
        <PriceTag product={product} />
        <div className="mt-2 flex flex-wrap gap-3"><div className="w-44"><BuyButton product={product} compact className="w-full" /></div><Link to={`/products/${product.slug}`} className={btn('ghost')}>View details</Link></div>
      </div>
    </article>
  )
}

const why: { icon: ReactNode; title: string; text: string }[] = [
  { icon: <ListChecks />, title: 'Itemised contents', text: 'Every product page lists exactly what is inside, down to the files.' },
  { icon: <FileText />, title: 'Plain-language pages', text: 'Descriptions say what a product is and who it is for, with no promised results.' },
  { icon: <ShieldCheck />, title: 'Separate checkout', text: 'Payment happens with the checkout provider. This site never handles card details.' },
  { icon: <Download />, title: 'Download and keep', text: 'Digital files you can open on any device or print. Nothing is shipped.' },
]
const steps = [
  { icon: <Layers />, title: 'Choose', text: 'Browse by category and read what is included.' },
  { icon: <MousePointerClick />, title: 'Check out', text: 'Buy from the product page through its checkout link.' },
  { icon: <Download />, title: 'Download', text: 'Follow the instructions on your order page to get your files.' },
]

export default function Home() {
  useSeo({ ...staticPages[0], title: site.name })
  const featured = products.filter((p) => p.featured)
  const shown = featured.length ? featured : products
  return (
    <>
      <Hero />
      {shown.length > 0 && (
        <section className="py-16 sm:py-20"><Container>
          <div className="mb-8 flex items-end justify-between gap-4">
            <SectionHeading eyebrow="Featured" title="Start here" />
            <Link to="/products" className="mb-8 hidden shrink-0 text-sm font-semibold text-accent hover:underline sm:block">View all products</Link>
          </div>
          <Reveal>{shown.length === 1 ? <FeatureCard product={shown[0]} /> : <ProductGrid items={shown} />}</Reveal>
        </Container></section>
      )}
      <section className="border-y border-line bg-surface-2 py-16 sm:py-20"><Container>
        <SectionHeading eyebrow="Browse" title="Find your category" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categoriesWithCounts().filter((c) => c.count > 0).map((c, i) => (
            <Reveal key={c.slug}>
              <Link to={`/categories/${c.slug}`} className="group flex h-full items-center gap-4 rounded-lg border border-line bg-surface p-5 transition hover:-translate-y-0.5 hover:border-accent hover:shadow-[var(--shadow)]">
                <CategoryIcon name={c.icon} />
                <div className="flex-1"><p className="font-bold">{c.name}</p><p className="text-sm text-muted">{c.count} product{c.count === 1 ? '' : 's'}</p></div>
                <span className="text-xs tabular-nums text-muted">{String(i + 1).padStart(2, '0')}</span>
                <ArrowRight className="size-4 text-muted transition group-hover:translate-x-1 group-hover:text-accent" aria-hidden />
              </Link>
            </Reveal>))}
        </div>
      </Container></section>
      <section className="py-16 sm:py-20"><Container>
        <SectionHeading eyebrow="Why this store" title="Clear products, honest pages" />
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {why.map((w) => (
            <Reveal key={w.title}><div className="border-t-2 border-accent pt-5">
              <span className="text-accent [&>svg]:size-6" aria-hidden>{w.icon}</span>
              <h3 className="mt-3 font-bold">{w.title}</h3><p className="mt-1 text-sm text-muted">{w.text}</p>
            </div></Reveal>))}
        </div>
      </Container></section>
      <section className="border-t border-line bg-surface-2 py-16 sm:py-20"><Container>
        <SectionHeading eyebrow="How it works" title="Three steps" />
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="relative rounded-lg border border-line bg-surface p-6">
              <span className="absolute right-5 top-4 font-display text-4xl font-extrabold text-line">{i + 1}</span>
              <span className="text-accent [&>svg]:size-6" aria-hidden>{s.icon}</span>
              <h3 className="mt-3 font-bold">{s.title}</h3><p className="mt-1 text-sm text-muted">{s.text}</p>
            </li>))}
        </ol>
      </Container></section>
      <section className="py-16 sm:py-20"><Container>
        <div className="stage grain relative overflow-hidden rounded-lg border border-line px-6 py-14 sm:px-12">
          <BookStackArt className="pointer-events-none absolute -right-4 bottom-0 hidden w-64 text-ink opacity-[.08] sm:block" />
          <div className="relative max-w-xl">
            <h2 className="text-3xl font-extrabold sm:text-4xl">Find something worth keeping.</h2>
            <p className="mt-3 text-muted">Every product lists what is inside before you buy.</p>
            <Link to="/products" className={`${btn()} mt-7`}>Browse all products <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
        </div>
      </Container></section>
    </>
  )
}
