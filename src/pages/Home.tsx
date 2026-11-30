import { Link } from 'react-router-dom'
import { ArrowRight, Download, FileText, Layers, ShieldCheck, ListChecks, MousePointerClick } from 'lucide-react'
import type { ReactNode } from 'react'
import { products } from '../data'
import { staticPages } from '../data/pages'
import { site } from '../config/site'
import { useSeo } from '../hooks/useSeo'
import { Container, ProductGrid, Reveal, SectionHeading } from '../components/ui'
import { btn } from '../lib/cn'
import { BookStackArt, HeroComposition, OpenBookArt } from '../components/Book'
import { bookItems, bookTitles } from '../lib/books'
import { isBundle } from '../lib/bundle'
import { BundleOffer } from '../components/Bundle'

function Hero() {
  const bundle = products.find(isBundle)
  const lead = bundle ?? products[0]
  // Books in the hero come from the catalogue: the lead product's parts, or the products themselves.
  const items = lead && bookTitles(lead).length >= 2
    ? bookItems(lead).map((b) => ({ title: b.title, label: lead.name, image: b.image?.src }))
    : products.slice(0, 4).map((p) => ({ title: p.name, label: p.type.replace('-', ' ') }))
  return (
    <section className="relative overflow-hidden border-b border-line">
      <OpenBookArt className="pointer-events-none absolute -left-16 top-24 hidden w-[34rem] text-ink opacity-[.045] lg:block" />
      <Container className="relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-8 lg:py-24">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">Digital fitness resources for beginners</p>
          <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-6xl">Eat Better.<br />Train Smarter.<br /><span className="text-accent">Build Stronger.</span></h1>
          <p className="mt-5 max-w-lg text-lg text-muted">Practical, affordable and structured resources for beginners approaching muscle gain: a guide, a nutrition planner, a workout tracker and a 12-week workbook.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/shop" className={btn()}>Shop GAIN SMART <ArrowRight className="size-4" aria-hidden /></Link>
            {bundle && <Link to={`/products/${bundle.slug}`} className={btn('ghost')}>See the complete bundle</Link>}
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {['Buy products individually', 'Digital PDF downloads', 'No physical shipping'].map((t) => <li key={t} className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-accent" aria-hidden />{t}</li>)}
          </ul>
        </div>
        {items.length > 0 && <HeroComposition items={items} photos={site.heroPhotos} />}
      </Container>
    </section>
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
  const bundle = products.find(isBundle)
  const single = products.filter((p) => !isBundle(p))
  return (
    <>
      <Hero />
      {single.length > 0 && (
        <section className="py-16 sm:py-20"><Container>
          <div className="mb-8 flex items-end justify-between gap-4">
            <SectionHeading eyebrow="The collection" title="Choose what you need" intro="Each product stands on its own. Read what is inside, then buy only what fits." />
            <Link to="/shop" className="mb-8 hidden shrink-0 text-sm font-semibold text-accent hover:underline sm:block">Go to the shop</Link>
          </div>
          <Reveal><ProductGrid items={single} /></Reveal>
        </Container></section>
      )}
      {bundle && (
        <section className="border-y border-line bg-surface-2 py-16 sm:py-20"><Container>
          <SectionHeading eyebrow="Complete bundle" title="Or get all four together" />
          <Reveal><BundleOffer bundle={bundle} /></Reveal>
        </Container></section>
      )}
      <section className="py-16 sm:py-20"><Container>
        <SectionHeading eyebrow="Why GAIN SMART" title="Clear products, honest pages" />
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
            <h2 className="text-3xl font-extrabold sm:text-4xl">Start with a plan.</h2>
            <p className="mt-3 text-muted">Educational resources for healthy adults. No promised results, just a clear structure to follow.</p>
            <Link to="/shop" className={`${btn()} mt-7`}>Shop GAIN SMART <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
        </div>
      </Container></section>
    </>
  )
}
