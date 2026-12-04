import { Link } from 'react-router-dom'
import type { Product } from '../data/types'
import { products } from '../data'
import { partsOf } from '../lib/bundle'
import { Book } from './Book'
import { BuyButton, PriceTag } from './ui'

/**
 * Quick links to the products inside a bundle, shown near the top of the bundle page.
 * Names, prices, covers and checkout links all come from product data, so adding or
 * removing a slug in the bundle's `bundleIncludes` is the only change ever needed.
 */
export default function ProductShortcuts({ bundle }: { bundle: Product }) {
  const parts = partsOf(bundle, products)
  if (parts.length === 0) return null
  return (
    <section id="individual" aria-labelledby="individual-heading" className="mt-10 scroll-mt-32 pb-8" data-testid="product-shortcuts">
      <h2 id="individual-heading" className="text-xs font-semibold uppercase tracking-widest text-muted">Or pick a single resource</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {parts.map((p) => (
          <li
            key={p.id}
            data-testid="shortcut-card"
            className="group relative flex items-center gap-3 rounded-lg border border-line bg-surface p-3 transition duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow)] focus-within:shadow-[var(--shadow)] sm:flex-col sm:items-stretch sm:p-4"
          >
            <div className="flex min-w-0 flex-1 items-center gap-3 sm:flex-none">
              {/* Real cover image when the product has one, otherwise the drawn cover. */}
              <div className="w-12 shrink-0"><Book title={p.coverTitle ?? p.name} tone="brand" image={p.cover?.src} /></div>
              <div className="min-w-0">
                {/* The stretched link makes the whole card clickable; the Buy button sits above it. */}
                <Link to={`/products/${p.slug}`} className="text-sm font-semibold leading-snug after:absolute after:inset-0 after:content-[''] group-hover:text-accent">
                  {p.name.replace(/^GAIN SMART:?\s*/, '')}
                </Link>
                <div className="mt-0.5"><PriceTag product={p} /></div>
              </div>
            </div>
            {/* mt-auto keeps the four Buy buttons on one line even when a name wraps. */}
            <div className="relative z-10 w-28 shrink-0 sm:mt-auto sm:w-full"><BuyButton product={p} compact className="w-full whitespace-nowrap" /></div>
          </li>
        ))}
      </ul>
    </section>
  )
}
