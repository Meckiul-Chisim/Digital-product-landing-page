import type { Product } from '../data/types'

/** Titles to show on the books for a product: its bundle parts when it has several, otherwise just its name. */
export function bookTitles(p: Product): string[] {
  return p.type === 'guide-bundle' && p.contents.length >= 2 ? p.contents.map((c) => c.title) : [p.name]
}

/** Like bookTitles, but keeps each part's optional real image. */
export function bookItems(p: Product): { title: string; image?: Product['contents'][number]['image'] }[] {
  return p.type === 'guide-bundle' && p.contents.length >= 2 ? p.contents.map((c) => ({ title: c.title, image: c.image })) : [{ title: p.name }]
}
