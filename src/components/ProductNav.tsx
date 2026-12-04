import type { Product } from '../data/types'
import { isBundle } from '../lib/bundle'
import { sectionTitle, visibleSections } from '../lib/sections'
import { Container } from './ui'

/** Sticky in-page navigation under the site header. Smooth-scrolls to each section. */
export default function ProductNav({ product }: { product: Product }) {
  const keys = visibleSections(product).filter((k) => k !== 'overview')
  return (
    <div className="sticky top-16 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <Container>
        <nav aria-label="On this page" className="-mx-1 flex gap-1 overflow-x-auto py-2 text-sm">
          {isBundle(product) && <a href="#individual" className="shrink-0 rounded-md px-3 py-2 font-medium text-accent hover:text-ink focus-visible:text-ink">Individual products</a>}
          {keys.map((k) => <a key={k} href={`#${k}`} className="shrink-0 rounded-md px-3 py-2 text-muted hover:text-ink focus-visible:text-ink">{sectionTitle(product, k)}</a>)}
        </nav>
      </Container>
    </div>
  )
}
