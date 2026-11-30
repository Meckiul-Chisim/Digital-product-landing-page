import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useState, type CSSProperties } from 'react'
import type { Product } from '../data/types'
import { cn } from '../lib/cn'
import { bookItems } from '../lib/books'

type Tone = 'brand' | 'accent' | 'ink' | 'paper' | 'sage'
const tones: Tone[] = ['brand', 'ink', 'paper', 'sage']

interface BookProps { title: string; label?: string; foot?: string; tone?: Tone; image?: string; className?: string; style?: CSSProperties }

/** A single CSS book cover. Reused everywhere a product needs a visual. */
export function Book({ title, label, foot, tone = 'accent', image, className, style }: BookProps) {
  if (image)
    return <div className={cn('book', className)} data-tone={tone} style={style}><img className="book-img" src={image} alt={title} loading="lazy" decoding="async" /></div>
  return (
    <div className={cn('book', className)} data-tone={tone} style={style} role="img" aria-label={title}>
      <div className="book-face">
        <span className="book-label">{label}</span>
        <span className="book-title">{title}</span>
        <span className="book-foot">{foot ?? ' '}</span>
      </div>
    </div>
  )
}

const shortLabel = (p: Product) => p.type.replace('-', ' ')

/** The visual for a product card or page: its cover image if it has one, else a fan of mockup books. */
export function ProductVisual({ product, className, large }: { product: Product; className?: string; large?: boolean }) {
  const items = bookItems(product)
  const titles = items.map((i) => i.title)
  const label = shortLabel(product)
  return (
    <div className={cn('stage grain aspect-[4/3]', className)} aria-hidden={false}>
      {product.cover ? (
        <div className="absolute inset-y-[8%] left-1/2 w-[38%] -translate-x-1/2">
          <div className="book" data-tone="paper"><img className="book-img" src={product.cover.src} alt={product.cover.alt} loading="lazy" decoding="async" /></div>
        </div>
      ) : titles.length >= 3 ? (
        <>
          <div className="fan-item w-[30%]" style={{ left: '9%', top: '17%', ['--r' as string]: '-9deg', ['--hx' as string]: '-3%', ['--hr' as string]: '-3deg' }}>
            <Book title={titles[1]} label={label} tone="ink" image={items[1].image?.src} />
          </div>
          <div className="fan-item w-[30%]" style={{ right: '9%', top: '15%', ['--r' as string]: '8deg', ['--hx' as string]: '3%', ['--hr' as string]: '3deg' }}>
            <Book title={titles[2]} label={label} tone="paper" image={items[2].image?.src} />
          </div>
          <div className="fan-item w-[34%]" style={{ left: '33%', top: '9%', ['--r' as string]: '0deg' }}>
            <Book title={large ? titles[0] : product.name} label={label} foot={product.badge} tone="brand" />
          </div>
        </>
      ) : (
        <div className="fan-item w-[36%]" style={{ left: '32%', top: '9%', ['--r' as string]: '-3deg', ['--hr' as string]: '3deg' }}>
          <Book title={product.coverTitle ?? product.name} label={label} foot={product.coverSubtitle ?? product.badge} tone="brand" />
        </div>
      )}
    </div>
  )
}

/* ---------- Hero composition ---------- */
const slots = [
  { left: '30%', top: '6%', w: '36%', r: '-4deg', speed: -40, dur: '9s', delay: '0s', z: 3 },
  { left: '3%', top: '24%', w: '27%', r: '-10deg', speed: 30, dur: '11s', delay: '-3s', z: 1 },
  { left: '66%', top: '20%', w: '29%', r: '7deg', speed: -70, dur: '10s', delay: '-5s', z: 2 },
  { left: '42%', top: '54%', w: '25%', r: '3deg', speed: 55, dur: '12s', delay: '-2s', z: 4 },
]

const photoSlots = [
  { right: '-2%', top: '-3%', w: '26%', r: '9deg' },
  { left: '-2%', bottom: '-3%', w: '24%', r: '-8deg' },
]

/** Decorative photo that removes itself if it fails to load. */
function Photo({ src, slot }: { src: string; slot: (typeof photoSlots)[number] }) {
  const [ok, setOk] = useState(true)
  if (!ok) return null
  const { w, r, ...pos } = slot
  return (
    <div className="absolute z-0 aspect-[4/5] overflow-hidden rounded-md border border-line opacity-80 shadow-[var(--shadow)]" style={{ ...pos, width: w, transform: `rotate(${r})` }} aria-hidden>
      <img src={src} alt="" loading="lazy" decoding="async" onError={() => setOk(false)} className="size-full object-cover saturate-[.8]" />
    </div>
  )
}

export function HeroComposition({ items, photos = [] }: { items: { title: string; label?: string; image?: string }[]; photos?: string[] }) {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const y0 = useTransform(scrollY, [0, 700], [0, reduce ? 0 : slots[0].speed])
  const y1 = useTransform(scrollY, [0, 700], [0, reduce ? 0 : slots[1].speed])
  const y2 = useTransform(scrollY, [0, 700], [0, reduce ? 0 : slots[2].speed])
  const y3 = useTransform(scrollY, [0, 700], [0, reduce ? 0 : slots[3].speed])
  const ys = [y0, y1, y2, y3]
  const shown = items.slice(0, 4)
  const single = shown.length === 1
  return (
    <div className="stage grain relative aspect-square w-full rounded-lg border border-line sm:aspect-[5/4]" data-testid="hero-visual">
      <BookStackArt className="absolute -bottom-6 -right-6 w-2/5 text-ink opacity-[.07]" />
      {photos.slice(0, 2).map((src, i) => <Photo key={src} src={src} slot={photoSlots[i]} />)}
      {shown.map((b, i) => {
        const s = single ? { ...slots[0], left: '32%', top: '10%', w: '36%' } : slots[i]
        return (
          <motion.div key={b.title} className="absolute" style={{ left: s.left, top: s.top, width: s.w, zIndex: s.z, y: ys[i] }}>
            <div className="float" style={{ ['--r' as string]: s.r, ['--dur' as string]: s.dur, ['--delay' as string]: s.delay } as CSSProperties}>
              <Book title={b.title} label={b.label} tone={tones[i % 4]} image={b.image} />
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}

/** Simple line illustration of stacked books, used as a faint decorative layer. */
export function BookStackArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 160" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="20" y="112" width="160" height="30" rx="2" /><path d="M20 127h160M36 112v30" />
      <rect x="34" y="78" width="132" height="30" rx="2" /><path d="M34 93h132M50 78v30" />
      <rect x="48" y="44" width="104" height="30" rx="2" /><path d="M48 59h104M64 44v30" />
      <path d="M100 44c0-14 12-24 30-26v22" />
    </svg>
  )
}
export function OpenBookArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 140" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M120 24C90 8 50 8 16 20v100c34-12 74-12 104 4 30-16 70-16 104-4V20c-34-12-74-12-104 4Z" /><path d="M120 24v100M34 44c26-6 52-4 74 6M34 66c26-6 52-4 74 6M34 88c26-6 52-4 74 6M206 44c-26-6-52-4-74 6M206 66c-26-6-52-4-74 6M206 88c-26-6-52-4-74 6" />
    </svg>
  )
}
