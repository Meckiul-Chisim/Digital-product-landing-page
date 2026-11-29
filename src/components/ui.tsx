import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { Check, ChevronDown, ArrowUpRight, FileDown } from 'lucide-react'
import type { Product } from '../data/types'
import { btn, cn } from '../lib/cn'
import { site } from '../config/site'
import { getPurchaseState } from '../lib/payment'
import { discountPercent, formatPrice } from '../lib/format'

export const Container = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn('mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8', className)}>{children}</div>
)

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-48px' }} transition={{ duration: 0.5, ease: 'easeOut' }}>{children}</motion.div>
  )
}

export const SectionHeading = ({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) => (
  <div className="mb-9 max-w-2xl">
    {eyebrow && <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-accent">{eyebrow}</p>}
    <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h2>
    {intro && <p className="mt-4 max-w-xl leading-7 text-muted">{intro}</p>}
  </div>
)

/** Renders text, wrapping [[placeholders]] in a visible highlight. */
export function Text({ children }: { children: string }) {
  return <>{children.split(/(\[\[[^\]]+\]\])/g).map((part, i) => (part.startsWith('[[') ? <mark key={i} className="placeholder">{part}</mark> : part))}</>
}

export function BuyButton({ product, className }: { product: Product; className?: string }) {
  const s = getPurchaseState(product)
  if (!s.available)
    return (
      <div className={className}>
        <button disabled className={cn(btn('ghost'), 'w-full cursor-not-allowed opacity-70')}>Currently unavailable</button>
        <p className="mt-2 text-xs text-muted">{s.reason}</p>
      </div>
    )
  return (
    <a href={s.url} className={cn(btn(), 'group inline-flex items-center justify-center gap-2', className)} data-testid="buy"
      {...(site.checkoutOpensInNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : { rel: 'noopener' })}>
      Get instant access <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
    </a>
  )
}

export function PriceTag({ product }: { product: Product }) {
  const d = discountPercent(product)
  return (
    <span className="inline-flex flex-wrap items-baseline gap-2">
      <span className="text-xl font-extrabold tracking-tight">{formatPrice(product.price, product.currency)}</span>
      {d > 0 && <><span className="text-sm text-muted line-through'>{formatPrice(product.originalPrice!, product.currency)}</span><span className="rounded-full bg-accent-soft px-2 py-1 text-[10px] font-bold text-accent">{d}% off</span></>}
    </span>
  )
}

/** Typographic cover, used when a product has no image. */
export function Cover({ product, className }: { product: Product; className?: string }) {
  if (product.cover)
    return <img src={product.cover.src} alt={product.cover.alt} loading="lazy" decoding="async" width={product.cover.width} height={product.cover.height} className={cn('h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]', className)} />
  return (
    <div data-theme={product.theme} role="img" aria-label={`${product.name} cover`}
      className={cn('relative flex h-full w-full flex-col justify-between overflow-hidden bg-accent p-6 text-accent-ink', className)}>
      <span className="absolute -right-10 -top-16 size-56 rounded-full border border-current/15" />
      <span className="absolute -right-2 -top-8 size-40 rounded-full border border-current/15" />
      <span className="relative text-[10px] font-bold uppercase tracking-[0.24em] opacity-75">{product.type.replace('-', ' ')}</span>
      <span className="relative max-w-[80%] font-display text-3xl font-extrabold leading-[0.98] tracking-tight sm:text-4xl">{product.name}</span>
      <span className="relative flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] opacity-70"><FileDown className="size-3.5" /> Digital edition</span>
    </div>
  )
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link to={`/products/${product.slug}`} className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_70px_rgba(0,0,0,.28)]" data-testid="product-card">
      <div className="relative aspect-[5/4] overflow-hidden bg-surface-raised">
        <Cover product={product} />
        <span className="absolute bottom-3 right-3 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">Explore product <ArrowUpRight className="ml-1 inline size-3" /></span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
          <span>{product.category.replace(/-/g, ' ')}</span>
          {product.badge && <span className="rounded-full bg-accent-soft px-2 py-1 text-accent">{product.badge}</span>}
        </div>
        <h3 className="text-xl font-bold transition-colors group-hover:text-accent">{product.name}</h3>
        <p className="line-clamp-2 text-sm leading-6 text-muted">{product.shortDescription}</p>
        <div className="mt-auto flex items-center justify-between border-t border-line pt-4"><PriceTag product={product} /><span className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink"><ArrowUpRight className="size-4" /></span></div>
      </div>
    </Link>
  )
}

export const ProductGrid = ({ items }: { items: Product[] }) => (
  <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
)

export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8 text-xs text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-2">
            {it.to ? <Link to={it.to} className="transition-colors hover:text-accent">{it.label}</Link> : <span aria-current="page" className="text-ink">{it.label}</span>}
            {i < items.length - 1 && <span aria-hidden className="text-white/20">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
      {items.map((f) => (
        <details key={f.q} className="group p-5 sm:p-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold transition-colors hover:text-accent">
            {f.q}<ChevronDown className="size-4 shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  )
}

export const CheckList = ({ items, cols = 2 }: { items: string[]; cols?: 1 | 2 }) => (
  <ul className={cn('grid gap-3', cols === 2 && 'sm:grid-cols-2')}>
    {items.map((t) => <li key={t} className="flex gap-3 rounded-xl border border-line bg-surface p-4 text-sm leading-6"><Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden /><span>{t}</span></li>)}
  </ul>
)
