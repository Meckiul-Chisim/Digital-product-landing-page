import type { Product } from '../data/types'

export const isBundle = (p: Product) => !!p.bundleIncludes?.length
export const partsOf = (bundle: Product, all: Product[]) =>
  (bundle.bundleIncludes ?? []).map((s) => all.find((p) => p.slug === s)).filter((p): p is Product => !!p)
export const bundleFor = (p: Product, all: Product[]) => all.find((b) => b.bundleIncludes?.includes(p.slug))

/** Price comparison. Returns null unless every part has a price in the same currency as the bundle. */
export function savings(bundle: Product, parts: Product[]) {
  if (bundle.price === undefined || !parts.length) return null
  if (parts.some((p) => p.price === undefined || p.currency !== bundle.currency)) return null
  const separate = parts.reduce((t, p) => t + (p.price ?? 0), 0)
  const saved = separate - bundle.price
  return { separate, saved, percent: Math.round((saved / separate) * 100) }
}
