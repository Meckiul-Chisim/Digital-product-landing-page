import { useEffect, useState, type RefObject } from 'react'
import type { Product } from '../data/types'
import { BuyButton, PriceTag } from './ui'

/** Mobile-only bar that appears once the main Buy button has scrolled out of view. */
export default function StickyBuyBar({ product, watch }: { product: Product; watch: RefObject<HTMLElement | null> }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const el = watch.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0))
    io.observe(el)
    return () => io.disconnect()
  }, [watch])
  return (
    <div aria-hidden={!show} className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-4 py-3 backdrop-blur transition-transform duration-300 md:hidden ${show ? 'translate-y-0' : 'translate-y-full'}`} style={{ paddingBottom: 'max(.75rem, env(safe-area-inset-bottom))' }}>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <div className="min-w-0"><p className="truncate text-sm font-bold">{product.name}</p><PriceTag product={product} /></div>
        <div className="w-36 shrink-0"><BuyButton product={product} compact className="w-full" /></div>
      </div>
    </div>
  )
}
