import { categories } from './categories'
import type { Product } from './types'

// Every file in ./products not starting with "_" is a product. Nothing else to register.
const modules = import.meta.glob<{ default: Product }>('./products/[!_]*.ts', { eager: true })

export function validateProduct(p: Product): string[] {
  const errs: string[] = []
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug)) errs.push('slug must be lowercase-hyphenated')
  if (!categories.some((c) => c.slug === p.category)) errs.push(`unknown category "${p.category}"`)
  if (p.price !== undefined && !(p.price >= 0)) errs.push('price must be a number')
  if (p.status === 'published' && p.price === undefined) errs.push('published without a price: the page will show "Price to be announced"')
  if (p.seo.description.length > 170) errs.push('seo.description is over 170 characters')
  if (p.paymentUrl && !/^https:\/\//.test(p.paymentUrl)) errs.push('paymentUrl must start with https://')
  return errs
}

const all: Product[] = Object.entries(modules).map(([file, m]) => {
  const p = m.default
  if (import.meta.env.DEV) for (const e of validateProduct(p)) console.warn(`[catalogue] ${file}: ${e}`)
  return p
})

const seen = new Set<string>()
/** Published products only, unique slugs, newest first. */
export const products: Product[] = all
  .filter((p) => p.status === 'published')
  .filter((p) => (seen.has(p.slug) ? (console.warn(`[catalogue] duplicate slug ${p.slug}`), false) : (seen.add(p.slug), true)))
  .sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999) || b.createdAt.localeCompare(a.createdAt))

export const getProduct = (slug: string) => products.find((p) => p.slug === slug)
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug)
export { categories }
