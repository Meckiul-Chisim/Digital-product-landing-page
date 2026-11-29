import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { Check, ChevronDown } from 'lucide-react'
import type { Product } from '../data/types'
import { btn, cn } from '../lib/cn'
import { site } from '../config/site'
import { getPurchaseState } from '../lib/payment'
import { discountPercent, formatPrice } from '../lib/format'

export const Container = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn('mx-auto w-full max-w-6xl px-4 sm:px-6', className)}>{children}</div>
)

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.4, ease: 'easeOut' }}>{children}</motion.div>
  )
}

export const SectionHeading = ({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) => (
  <div className="mb-8 max-w-2xl">
    {eyebrow && <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>}
    <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
    {intro && <p className="mt-3 text-muted">{intro}</p>}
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
    <a href={s.url} className={cn(btn(), className)} data-testid="buy"
      {...(site.checkoutOpensInNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : { rel: 'noopener' })}>
      Buy now · {formatPrice(product.price, product.currency)}
    </a>
  )
}

export function PriceTag({ product }: { product: Product }) {
  const d = discountPercent(product)
  return (
    <span className="inline-flex items-baseline gap-2">
      <span className="text-lg font-bold">{formatPrice(product.price, product.currency)}</span>
      {d > 0 && <span className="text-sm text-muted line-through">{formatPrice(product.originalPrice!, product.currency)}</span>}
    </span>
  )
}

/** Typographic cover, used when a product has no image. Keeps every product looking intentional. */
export function Cover({ product, className }: { product: Product; className?: string }) {
  if (product.cover)
    return <img src={product.cover.src} alt={product.cover.alt} loading="lazy" decoding="async" width={product.cover.width} height={product.cover.height} className={cn('h-full w-full object-cover', className)} />
  return (
    <div data-theme={product.theme} role="img" aria-label={`${product.name} cover`}
      className={cn('flex h-full w-full flex-col justify-between bg-accent p-5 text-accent-ink', className)}>
      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-80">{product.type.replace('-', ' ')}</span>
      <span className="font-display text-2xl font-extrabold leading-tight tracking-tight">{product.name}</span>
    </div>
  )
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link to={`/products/${product.slug}`} className="group flex flex-col overflow-hidden rounded-lg border border-line bg-surface transition-shadow hover:shadow-md" data-testid="product-card">
      <div className="aspect-[4/3] overflow-hidden"><Cover product={product} /></div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center gap-2 text-xs text-muted">
          <span>{product.category.replace(/-/g, ' ')}</span>
          {product.badge && <span className="rounded bg-accent-soft px-1.5 py-0.5 font-medium text-accent">{product.badge}</span>}
        </div>
        <h3 className="text-lg font-bold group-hover:text-accent">{product.name}</h3>
        <p className="text-sm text-muted">{product.shortDescription}</p>
        <div className="mt-auto pt-3"><PriceTag product={product} /></div>
      </div>
    </Link>
  )
}

export const ProductGrid = ({ items }: { items: Product[] }) => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
)

export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-1.5">
            {it.to ? <Link to={it.to} className="hover:text-ink">{it.label}</Link> : <span aria-current="page" className="text-ink">{it.label}</span>}
            {i < items.length - 1 && <span aria-hidden>/</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-lg border border-line bg-surface">
      {items.map((f) => (
        <details key={f.q} className="group p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
            {f.q}<ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <p className="mt-3 text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  )
}

export const CheckList = ({ items, cols = 2 }: { items: string[]; cols?: 1 | 2 }) => (
  <ul className={cn('grid gap-2', cols === 2 && 'sm:grid-cols-2')}>
    {items.map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden /><span>{t}</span></li>)}
  </ul>
)
