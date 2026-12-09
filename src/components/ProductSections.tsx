import { ArrowRight, FileText, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../data'
import { formatPrice } from '../lib/format'
import type { Product, SectionKey } from '../data/types'
import { defaultHeadings, productTypes } from '../data/productTypes'
import { visibleSections } from '../lib/sections'
import { Book } from './Book'
import PreviewGallery from './PreviewGallery'
import { CheckList, Container, FAQ, Reveal, SectionHeading } from './ui'

function Section({ k, p }: { k: SectionKey; p: Product }) {
  const cfg = productTypes[p.type]
  const h = cfg.headings[k] ?? defaultHeadings[k]
  switch (k) {
    case 'overview':
      return <div className="max-w-3xl space-y-4 text-lg text-muted">{p.description.map((t) => <p key={t}>{t}</p>)}</div>
    case 'contents':
      return (<><SectionHeading title={h.title} intro={h.intro} />
        <ol className="grid gap-4 md:grid-cols-2">
          {p.contents.map((c, i) => {
            const part = c.productSlug ? products.find((x) => x.slug === c.productSlug) : undefined
            return (<li key={c.title} className="flex gap-5 rounded-lg border border-line bg-surface p-5">
              {p.type === 'guide-bundle' && <div className="hidden w-20 shrink-0 sm:block"><Book title={c.title} label={`Part ${i + 1}`} image={c.image?.src} tone={(['brand', 'ink', 'paper', 'sage'] as const)[i % 4]} /></div>}
              <div className="min-w-0"><p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent"><FileText className="size-4" aria-hidden />Part {i + 1}{c.detail && <span className="font-normal normal-case tracking-normal text-muted">· {c.detail}</span>}</p>
              <h3 className="text-lg font-bold">{c.title}</h3><p className="mt-1 text-muted">{c.description}</p>
              {part && <Link to={`/products/${part.slug}`} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline">View product{part.price != null && <> · {formatPrice(part.price, part.currency)}</>}<ArrowRight className="size-4" aria-hidden /></Link>}</div>
            </li>)})}
        </ol></>)
    case 'benefits':
      return (<><SectionHeading title={h.title} />
        <div className="grid gap-6 md:grid-cols-3">{p.benefits.map((b) => <div key={b.title} className="border-t-2 border-accent pt-4"><h3 className="font-bold">{b.title}</h3><p className="mt-1 text-muted">{b.description}</p></div>)}</div></>)
    case 'features':
      return (<><SectionHeading title={h.title} /><CheckList items={p.features} /></>)
    case 'audience':
      return (<><SectionHeading title={h.title} />
        <div className={`grid gap-6 ${p.audience!.notForWho?.length ? 'md:grid-cols-2' : ''}`}>
          <div><h3 className="mb-3 font-bold">Good fit</h3><CheckList items={p.audience!.forWho} cols={1} /></div>
          {!!p.audience!.notForWho?.length && <div><h3 className="mb-3 font-bold">Not intended for</h3><ul className="list-disc space-y-2 pl-5 text-muted">{p.audience!.notForWho.map((t) => <li key={t}>{t}</li>)}</ul></div>}
        </div></>)
    case 'previews':
      return (<><SectionHeading title={h.title} intro={h.intro} /><PreviewGallery images={p.previews!} /></>)
    case 'delivery':
      return (<><SectionHeading title={h.title} intro={p.delivery!.format} />
        <ol className="grid gap-4 md:grid-cols-3">{p.delivery!.steps.map((s, i) => <li key={s} className="rounded-lg border border-line bg-surface p-5"><span className="text-sm font-semibold text-accent">Step {i + 1}</span><p className="mt-1">{s}</p></li>)}</ol>
        {p.paymentNote && <p className="mt-4 flex items-center gap-2 text-sm text-muted"><ShieldCheck className="size-4" aria-hidden />{p.paymentNote}</p>}</>)
    case 'faq':
      return (<><SectionHeading title={h.title} /><div className="max-w-3xl"><FAQ items={p.faq} /></div></>)
  }
}

export default function ProductSections({ product }: { product: Product }) {
  const order = visibleSections(product)
  return (
    <>
      {order.map((k) => (
        <section key={k} id={k} className="py-10 sm:py-14 scroll-mt-32"><Container><Reveal><Section k={k} p={product} /></Reveal></Container></section>
      ))}
      {!!product.notices?.length && <Container className="pb-4"><p className="border-t border-line pt-6 text-sm text-muted">{product.notices.join(' ')}</p></Container>}
    </>
  )
}
