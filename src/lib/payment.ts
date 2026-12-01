import type { Product } from '../data/types'

export type PurchaseState = { available: true; url: string } | { available: false; reason: string }

/** The only place that decides where a Buy button goes. No fallback link exists by design. */
export function getPurchaseState(p: Product): PurchaseState {
  if (!p.paymentUrl) return { available: false, reason: 'Checkout link not added yet. Awaiting payment URL.' }
  try {
    const u = new URL(p.paymentUrl)
    if (u.protocol !== 'https:') throw new Error('not https')
    return { available: true, url: u.toString() }
  } catch {
    return { available: false, reason: 'Checkout for this product is temporarily unavailable.' }
  }
}
