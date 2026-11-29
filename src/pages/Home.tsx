import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ShieldCheck, Download, Sparkles } from 'lucide-react'
import { categoriesWithCounts } from '../lib/catalog'
import { products } from '../data'
import { site } from '../config/site'
import { staticPages } from '../data/pages'
import { useSeo } from '../hooks/useSeo'
import { Container, ProductGrid, SectionHeading, Reveal } from '../components/ui'
import { btn } from '../lib/cn'
import { CategoryIcon } from './Categories'

export default function Home() {
  useSeo({ ...staticPages[0], title: site.name })
  const featured = products.filter((p) => p.featured)
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-white/[0.06]">
        <div className="site-grid absolute inset-0 -z-10" />
        <div className="ambient-orb absolute -right-48 -top-44 -z-10 size-[620px]" />
        <Container className="grid min-h-[610px] items-center gap-12 py-20 lg:grid-cols-[1.08fr_.92fr] lg:py-28">
          <div className="max-w-3xl">
            <p className="mb-7 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft/60 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-accent"><Sparkles className="size-3.5" /> Digital tools for your next step</p>
            <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-[76px]">{site.tagline.split(',')[0]}<span className="text-gradient">, made useful.</span></h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">{site.description}</p>
            <div className="mt-9 flex flex-wrap gap-3"><Link to="/products" className={btn()}>Explore the collection <ArrowRight className="size-4" /></Link><Link to="/categories" className={btn('ghost')}>Browse categories</Link></div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/[0.08] pt-6 text-xs text-muted">
              <span className="inline-flex items-center gap-2"><Download className="size-4 text-accent" /> Digital products</span>
              <span className="inline-flex items-center gap-2"><ShieldCheck className="size-4 text-accent" /> Secure checkout</span>
              <span className="inline-flex items-center gap-2"><Sparkles className="size-4 text-accent" /> Practical by design</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="absolute -inset-8 rounded-[3rem] bg-accent/10 blur-3xl" />
            <div className="relative rotate-[-3deg] rounded-[2rem] border border-white/10 bg-[#111a14] p-3 shadow-2xl shadow-black/40 transition-transform duration-700 hover:rotate-0">
              <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0b110d] p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-white/10 pb-5"><span className="text-[10px] font-bold uppercase tracking-[.22em] text-accent">The digital shelf</span><span className="size-2 rounded-full bg-accent shadow-[0_0_16px_rgba(118,214,161,.8)]" /></div>
                <div className="py-8"><p className="text-xs text-muted">Ideas become action.</p><p className="mt-3 max-w-xs font-display text-4xl font-extrabold leading-[1.02]">Tools for a more intentional you.</p><div className="mt-7 h-px bg-white/10" /></div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-accent/20 bg-accent-soft p-4"><span className="text-[10px] uppercase tracking-wider text-accent">Learn</span><p className="mt-8 text-lg font-bold">Guides</p></div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4"><span className="text-[10px] uppercase tracking-wider text-muted">Organise</span><p className="mt-8 text-lg font-bold">Planners</p></div>
                </div>
                <div className="mt-3 flex items-center justify-between rounded-xl bg-white/[0.04] px-4 py-3 text-xs"><span className="text-muted">Curated digital resources</span><ArrowUpRight className="size-4 text-accent" /></div>
              </div>
            </div>
            <div className="absolute -bottom-7 -left-5 rounded-2xl border border-white/10 bg-surface px-5 py-4 shadow-xl shadow-black/30"><p className="text-[10px] uppercase tracking-widest text-muted">Made to be useful</p><p className="mt-1 text-sm font-bold">Simple tools. Clear next steps.</p></div>
          </div>
        </Container>
      </section>
      {featured.length > 0 && <section className="py-20 sm:py-24"><Container><div className="flex flex-wrap items-end justify-between gap-6"><SectionHeading eyebrow="A good place to begin" title="Featured resources" intro="Thoughtfully organised digital products to help turn your plans into progress." /><Link to="/products" className="mb-9 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-ink">View all products <ArrowUpRight className="size-4" /></Link></div><ProductGrid items={featured} /></Container></section>}
      <section className="border-y border-white/[0.06] bg-white/[0.015] py-20 sm:py-24"><Container><SectionHeading eyebrow="Explore your interests" title="Find your starting point" intro="Browse the collection by topic and discover resources that fit what you are working on." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categoriesWithCounts().filter((c) => c.count > 0).map((c) => (
            <Link key={c.slug} to={`/categories/${c.slug}`} className="group flex items-center gap-5 rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40">
              <span className="grid size-12 place-items-center rounded-xl bg-accent-soft text-accent"><CategoryIcon name={c.icon} /></span><div className="min-w-0 flex-1"><p className="font-bold">{c.name}</p><p className="mt-1 text-xs text-muted">{c.count} product{c.count === 1 ? '' : 's'}</p></div><ArrowUpRight className="size-4 text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
            </Link>))}
        </div>
      </Container></section>
      <section className="py-20"><Container><Reveal><div className="relative overflow-hidden rounded-[2rem] border border-accent/20 bg-[#11251a] p-8 sm:p-12 lg:p-16"><div className="ambient-orb absolute -right-20 -top-36 size-96" /><div className="relative max-w-2xl"><p className="mb-4 text-[10px] font-bold uppercase tracking-[.22em] text-accent">Make your next move</p><h2 className="text-3xl font-extrabold sm:text-5xl">A little more clarity. A lot more momentum.</h2><p className="mt-5 max-w-xl leading-7 text-[#a9bcb0]">Explore practical digital resources designed to help you learn, plan and take action at your own pace.</p><Link to="/products" className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-ink transition-transform hover:-translate-y-0.5">Explore all products <ArrowUpRight className="size-4" /></Link></div></div></Reveal></Container></section>
    </>
  )
}
