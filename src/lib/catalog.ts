import { categories, products } from '../data'
import type { Product } from '../data/types'

export type SortKey = 'featured' | 'newest' | 'price-asc' | 'price-desc'

export function searchProducts(list: Product[], q: string): Product[] {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean)
  if (!terms.length) return list
  return list.filter((p) => {
    const hay = [p.name, p.shortDescription, p.category, p.type, ...(p.seo.keywords ?? [])].join(' ').toLowerCase()
    return terms.every((t) => hay.includes(t))
  })
}
export const filterByCategory = (list: Product[], slug: string) => (slug ? list.filter((p) => p.category === slug) : list)
export function sortProducts(list: Product[], key: SortKey): Product[] {
  const l = [...list]
  switch (key) {
    case 'newest': return l.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    case 'price-asc': return l.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity))
    case 'price-desc': return l.sort((a, b) => (b.price ?? -1) - (a.price ?? -1))
    default: return l.sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999) || Number(!!b.featured) - Number(!!a.featured) || b.createdAt.localeCompare(a.createdAt))
  }
}
export const categoriesWithCounts = () =>
  categories.map((c) => ({ ...c, count: products.filter((p) => p.category === c.slug).length }))
