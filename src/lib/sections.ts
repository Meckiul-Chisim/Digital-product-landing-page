import { defaultHeadings, productTypes } from '../data/productTypes'
import type { Product, SectionKey } from '../data/types'

const has: Record<SectionKey, (p: Product) => boolean> = {
  overview: (p) => p.description.length > 0,
  contents: (p) => p.contents.length > 0,
  benefits: (p) => p.benefits.length > 0,
  features: (p) => p.features.length > 0,
  audience: (p) => !!p.audience?.forWho.length,
  previews: (p) => !!p.previews?.length,
  delivery: (p) => !!p.delivery,
  faq: (p) => p.faq.length > 0,
}

/** Sections to show for a product, in the order its type prescribes. Empty ones are skipped. */
export const visibleSections = (p: Product): SectionKey[] => productTypes[p.type].sections.filter((k) => has[k](p))
export const sectionTitle = (p: Product, k: SectionKey) => (productTypes[p.type].headings[k] ?? defaultHeadings[k]).title
