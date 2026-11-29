import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ShieldCheck, Download, Sparkles, BookOpen, Layers3, MoveUpRight } from 'lucide-react'
import { categoriesWithCounts } from '../lib/catalog'
import { products } from '../data'
import { site } from '../config/site'
import { staticPages } from '../data/pages'
import { useSeo } from '../hooks/useSeo'
import { Container, ProductGrid, SectionHeading, Reveal, Cover, PriceTag } from '../components/ui'
import { btn } from '../lib/cn'
import { CategoryIcon } from './Categories'

export default function Home() {
  useSeo({ ...staticPages[0], title: site.name })
  const featured = products.filter((p) => p.featured)
  const leadProduct = featured[0]
  return (
    <>
      <section className="store-hero relative isolate overflow-hidden border-b border-white/[0.07]">
        <div className="hero-grid absolute inset-0 -z-20" />
        <div className="hero-glow hero-glow-one absolute -right-40 -top-40 -z-10" />
        <div className="hero-glow hero-glow-two absolute -bottom-64 left-[28%] -z-10" />
        <Container className="relative grid min-h-[min(760px,calc(100svh-72px))] items-center gap-12 py-14 lg:grid-cols-[1.02fr_.98fr] lg:gap-8 lg:py-12">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.09] px-4 py-2.5 text-[10px] font-bold uppercase tracking-[.2em] text-accent shadow-[0_8px_35px_rgba(87,207,139,.08)]">
              <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-40" /><span className="relative inline-flex size-2 rounded-full bg-accent" /></span>
              A considered collection of digital tools
            </div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[.24em] text-muted">Less noise. More progress.</p>
            <h1 className="max-w-[720px] text-[clamp(3.5rem,6.5vw,6.1rem)] font-extrabold leading-[.94] tracking-[-.075em]">
              Make room for <span className="hero-serif italic font-semibold text-accent">better</span> <span className="block">ideas.</span>
              <span className="hero-outline block">Make them happen.</span>
            </h1>
            <p className="mt-7 max-w-lg text-base leading-8 text-muted sm:text-lg">{site.description}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link to="/products" className={btn() + ' group min-h-12 px-6 shadow-[0_12px_35px_rgba(118,214,161,.18)]'}>Explore the collection <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></Link>
              <Link to="/categories" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-6 text-sm font-semibold text-ink transition-all hover:border-accent/40 hover:bg-accent/[0.07]">Find your focus <MoveUpRight className="size-4 text-accent" /></Link>
            </div>
            <div className="mt-12 grid max-w-xl grid-cols-3 border-t border-white/[0.1] pt-6">
              <div className="pr-3"><Download className="mb-3 size-4 text-accent" /><p className="text-xs font-semibold">Instant access</p><p className="mt-1 text-[10px] text-muted">Digital delivery</p></div>
              <div className="border-x border-white/[0.1] px-4"><ShieldCheck className="mb-3 size-4 text-accent" /><p className="text-xs font-semibold">Secure checkout</p><p className="mt-1 text-[10px] text-muted">Trusted payments</p></div>
              <div className="pl-4"><Sparkles className="mb-3 size-4 text-accent" /><p className="text-xs font-semibold">Made with purpose</p><p className="mt-1 text-[10px] text-muted">Useful by design</p></div>
            </div>
          </div>

          <div className="hero-art relative mx-auto flex w-full max-w-[590px] items-center justify-center py-8 lg:py-0">
            <div className="book-atmosphere book-atmosphere-one" aria-hidden="true">
              <img src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=520&q=85" alt="" loading="lazy" />
            </div>
            <div className="book-atmosphere book-atmosphere-two" aria-hidden="true">
              <img src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=520&q=85" alt="" loading="lazy" />
            </div>
            <div className="hero-orbit absolute aspect-square w-[96%] rounded-full border border-accent/[0.13]" />
            <div className="hero-orbit hero-orbit-inner absolute aspect-square w-[77%] rounded-full border border-dashed border-white/[0.11]" />
            <div className="absolute right-[7%] top-[8%] size-3 rounded-full bg-accent shadow-[0_0_30px_8px_rgba(118,214,161,.3)]" />
            <div className="absolute bottom-[9%] left-[7%] size-2 rounded-full bg-[#d4b77a] shadow-[0_0_24px_7px_rgba(212,183,122,.22)]" />
            {leadProduct ? (
              <Link to={`/products/${leadProduct.slug}`} className="featured-object group relative z-10 w-[76%] max-w-[390px] -rotate-[5deg] transition-transform duration-700 hover:rotate-0 hover:scale-[1.025]">
                <div className="absolute -inset-5 rounded-[2rem] bg-accent/[0.13] blur-2xl" />
                <div className="relative overflow-hidden rounded-[1.65rem] border border-white/15 bg-[#111a15] p-3 shadow-[0_40px_100px_rgba(0,0,0,.6)]">
                  <div className="flex items-center justify-between px-3 py-3 text-[9px] font-bold uppercase tracking-[.2em] text-muted"><span>Featured release / 001</span><span className="flex items-center gap-1.5 text-accent"><span className="size-1.5 rounded-full bg-accent" /> Available now</span></div>
                  <div className="relative aspect-[4/4.4] overflow-hidden rounded-xl border border-white/10 bg-[#17251c]">
                    <Cover product={leadProduct} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5 text-white"><p className="text-[9px] font-bold uppercase tracking-[.22em] text-white/70">{leadProduct.category.replace(/-/g, ' ')}</p><h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight">{leadProduct.name}</h2><p className="mt-1 max-w-[230px] text-xs leading-5 text-white/75">{leadProduct.shortDescription}</p></div>
                  </div>
                  <div className="flex items-center justify-between gap-3 px-3 py-4"><div><p className="text-[9px] uppercase tracking-[.17em] text-muted">Start with a plan</p><div className="mt-1"><PriceTag product={leadProduct} /></div></div><span className="grid size-11 place-items-center rounded-full bg-accent text-accent-ink transition-transform group-hover:rotate-45"><ArrowUpRight className="size-5" /></span></div>
                </div>
              </Link>
            ) : (
              <div className="relative z-10 w-[78%] rounded-[2rem] border border-white/10 bg-surface p-8 shadow-2xl"><Layers3 className="size-10 text-accent" /><p className="mt-8 text-xs uppercase tracking-[.2em] text-accent">The digital collection</p><p className="mt-3 font-display text-4xl font-extrabold">Tools for your next chapter.</p></div>
            )}
            <div className="absolute left-0 top-[20%] z-20 hidden -rotate-6 rounded-2xl border border-white/10 bg-[#121a15]/95 px-4 py-3 shadow-xl backdrop-blur-xl sm:block">
              <div className="flex items-center gap-2"><BookOpen className="size-4 text-accent" /><span className="text-[10px] font-bold uppercase tracking-wider text-muted">Learn something useful</span></div>
            </div>
            <div className="absolute bottom-[13%] right-0 z-20 rounded-2xl border border-white/10 bg-[#121a15]/95 px-4 py-3 shadow-xl backdrop-blur-xl">
              <p className="text-[9px] uppercase tracking-[.18em] text-muted">A better starting point</p><p className="mt-1 text-sm font-bold">Small tools. Real momentum.</p>
            </div>
            <span className="absolute right-0 top-[2%] -z-10 font-display text-[clamp(7rem,17vw,13rem)] font-black leading-none tracking-[-.1em] text-white/[0.025]">01</span>
          </div>
        </Container>
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-px w-[72%] -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      </section>

      {featured.length > 0 && <section className="relative py-20 sm:py-28"><Container><div className="mb-10 flex flex-wrap items-end justify-between gap-6"><SectionHeading eyebrow="The collection / Start here" title="Tools worth your time." intro="Focused digital resources designed to help you learn, organise and move forward with a little more clarity." /><Link to="/products" className="mb-9 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-ink">View the full collection <ArrowUpRight className="size-4" /></Link></div><ProductGrid items={featured} /></Container></section>}

      <section className="relative overflow-hidden border-y border-white/[0.07] bg-[#0d1510] py-20 sm:py-28"><div className="absolute -right-32 top-0 size-[500px] rounded-full bg-accent/[0.07] blur-[120px]" /><Container className="relative"><div className="mb-10 flex flex-wrap items-end justify-between gap-6"><SectionHeading eyebrow="Browse by intention" title="What are you working on?" intro="Find a practical starting point for the next thing you want to make happen." /></div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{categoriesWithCounts().filter((c) => c.count > 0).map((c, i) => (<Link key={c.slug} to={`/categories/${c.slug}`} className="group relative flex min-h-36 items-center gap-5 overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-accent/[0.055]"><span className="absolute -right-3 -top-8 font-display text-8xl font-black tracking-tighter text-white/[0.025] transition-colors group-hover:text-accent/[0.08]">{String(i + 1).padStart(2, '0')}</span><span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-accent/20 bg-accent/[0.08] text-accent transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105"><CategoryIcon name={c.icon} /></span><div className="relative min-w-0 flex-1"><p className="font-bold">{c.name}</p><p className="mt-1 text-xs text-muted">{c.count} resource{c.count === 1 ? '' : 's'} to explore</p></div><ArrowUpRight className="relative size-4 text-muted transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" /></Link>))}</div></Container></section>

      <section className="py-20 sm:py-28"><Container><Reveal><div className="cta-panel relative overflow-hidden rounded-[2rem] border border-accent/20 p-8 sm:p-12 lg:p-16"><div className="cta-ring absolute -right-24 -top-48 size-[520px] rounded-full border border-accent/15" /><div className="cta-ring absolute -right-8 -top-32 size-[360px] rounded-full border border-accent/10" /><div className="relative max-w-2xl"><p className="mb-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.22em] text-accent"><Sparkles className="size-3.5" /> Your next step starts here</p><h2 className="text-4xl font-extrabold leading-[1.02] tracking-[-.055em] sm:text-6xl">Good ideas deserve <span className="text-accent">good tools.</span></h2><p className="mt-5 max-w-xl leading-7 text-muted">Explore practical digital resources designed to help you learn, plan and take action at your own pace.</p><Link to="/products" className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-accent-ink transition-transform hover:-translate-y-0.5">Explore all products <ArrowUpRight className="size-4" /></Link></div></div></Reveal></Container></section>
    </>
  )
}
