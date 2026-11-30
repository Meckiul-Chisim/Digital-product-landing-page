import { Link } from 'react-router-dom'
import { Check, PackageCheck } from 'lucide-react'
import type { Product } from '../data/types'
import { formatPrice } from '../lib/format'
import { partsOf, savings } from '../lib/bundle'
import { products } from '../data'
import { BuyButton, PriceTag } from './ui'
import { Book } from './Book'

/** Side-by-side: buy the products one at a time, or take the complete bundle. All numbers come from product data. */
export function BundleOffer({ bundle }: { bundle: Product }) {
  const parts = partsOf(bundle, products)
  const s = savings(bundle, parts)
  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]" data-testid="bundle-offer">
      <div className="rounded-lg border border-line bg-surface p-6 sm:p-8">
        <h3 className="text-xl font-bold">Buy individually</h3>
        <p className="mt-1 text-sm text-muted">Pick only what you need. Each product has its own checkout.</p>
        <ul className="mt-5 divide-y divide-line">
          {parts.map((p) => (
            <li key={p.id} className="flex items-center justify-between gap-4 py-3">
              <Link to={`/products/${p.slug}`} className="min-w-0 font-medium hover:text-accent">{p.name.replace(/^GAIN SMART:?\s*/, '')}</Link>
              <span className="shrink-0 font-semibold">{p.price !== undefined ? formatPrice(p.price, p.currency) : '-'}</span>
            </li>
          ))}
        </ul>
        {s && <p className="mt-4 flex justify-between border-t border-line pt-4 text-sm text-muted"><span>All four, bought separately</span><span className="font-semibold text-ink">{formatPrice(s.separate, bundle.currency)}</span></p>}
      </div>
      <div className="relative overflow-hidden rounded-lg border-2 border-accent bg-accent-soft p-6 sm:p-8" data-theme={bundle.theme}>
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent"><PackageCheck className="size-4" aria-hidden />Complete bundle</p>
        <h3 className="mt-2 text-xl font-bold">{bundle.name}</h3>
        <p className="mt-1 text-sm text-muted">Includes all {parts.length} products above.</p>
        <ul className="mt-4 space-y-1.5 text-sm">
          {parts.map((p) => <li key={p.id} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />{p.name.replace(/^GAIN SMART:?\s*/, '')}</li>)}
        </ul>
        <div className="mt-5"><PriceTag product={bundle} /></div>
        {s && s.saved > 0 && <p className="mt-1 text-sm text-muted">{formatPrice(s.saved, bundle.currency)} less than buying all four separately ({s.percent}%).</p>}
        <div className="mt-5 flex flex-wrap gap-3"><div className="w-48"><BuyButton product={bundle} className="w-full" /></div><Link to={`/products/${bundle.slug}`} className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-accent hover:underline">Bundle details</Link></div>
      </div>
    </div>
  )
}

/** Shown on a single product's page when a bundle contains it. */
export function BundleCallout({ bundle }: { bundle: Product }) {
  const parts = partsOf(bundle, products)
  const s = savings(bundle, parts)
  return (
    <div className="flex flex-col items-start gap-5 rounded-lg border border-accent bg-accent-soft p-6 sm:flex-row sm:items-center sm:p-8" data-testid="bundle-callout">
      <div className="w-16 shrink-0"><Book title={bundle.name} tone="brand" /></div>
      <div className="flex-1">
        <h2 className="text-lg font-bold">Want everything? Get the complete bundle.</h2>
        <p className="mt-1 text-sm text-muted">{bundle.name} includes all {parts.length} products{s && s.saved > 0 ? `, ${formatPrice(s.saved, bundle.currency)} less than buying them separately` : ''}.</p>
      </div>
      <div className="flex w-full items-center gap-4 sm:w-auto"><PriceTag product={bundle} /><Link to={`/products/${bundle.slug}`} className="inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-5 text-sm font-semibold text-accent-ink hover:opacity-90">View bundle</Link></div>
    </div>
  )
}
