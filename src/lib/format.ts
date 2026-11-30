import type { Product } from '../data/types'
const locale = 'en-IN'
export const formatPrice = (amount: number, currency: Product['currency']) =>
  new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount)
export const discountPercent = (p: Product) =>
  p.price !== undefined && p.originalPrice && p.originalPrice > p.price ? Math.round((1 - p.price / p.originalPrice) * 100) : 0
