import { FileText, ShieldCheck, Sparkles } from 'lucide-react'
import type { Product, SectionKey } from '../data/types'
import { defaultHeadings, productTypes } from '../data/productTypes'
import { CheckList, Container, FAQ, Reveal, SectionHeading } from './ui'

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

function Section({ k, p }: { k: SectionKey; p: Product }) {
  const cfg = productTypes[p.type]
  const h = cfg.headings[k] ?? defaultHeadings[k]
  switch (k) {
    case 'overview':
      return <div className="max-w-3xl space-y-5 text-base leading-8 text-muted">{p.description.map((t) => <p key={t}>{t}</p>)}</div>
    case 'contents':
      return (<><SectionHeading title={h.title} intro={h.intro} />
        <ol className="grid gap-4 md:grid-cols-2">
          {p.contents.map((c, i) => (
            <li key={c.title} className="group rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/40">
              <p className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.18em] text-accent"><FileText className="size-4" aria-hidden />Part {i + 1}{c.detail && <span className="font-medium normal-case tracking-normal text-muted">· {c.detail}</span>}</p>
              <h3 className="text-xl font-bold">{c.title}</h3><p className="mt-3 text-sm leading-7 text-muted">{c.description}</p>
            </li>))}
        </ol></>)
    case 'benefits':
      return (<><SectionHeading title={h.title} />
        <div className="grid gap-4 md:grid-cols-3">{p.benefits.map((b, i) => <div key={b.title} className="rounded-2xl border border-line bg-surface p-6"><span className="mb-7 grid size-10 place-items-center rounded-xl bg-accent-soft text-sm font-extrabold text-accent">0{i + 1}</span><h3 className="text-lg font-bold">{b.title}</h3><p className="mt-2 text-sm leading-7 text-muted">{b.description}</p></div>)}</div></>)
    case 'features':
      return (<><SectionHeading title={h.title} /><CheckList items={p.features} /></>)
    case 'audience':
      return (<><SectionHeading title={h.title} />
        <div className={`grid gap-6 ${p.audience!.notForWho?.length ? 'md:grid-cols-2' : ''}`}>
          <div className="rounded-2xl border border-accent/20 bg-accent-soft/40 p-6"><h3 className="mb-4 flex items-center gap-2 font-bold"><Sparkles className="size-4 text-accent" />Good fit</h3><CheckList items={p.audience!.forWho} cols={1} /></div>
          {!!p.audience!.notForWho?.length && <div className="rounded-2xl border border-line bg-surface p-6"><h3 className="mb-4 font-bold">Not intended for</h3><ul className="list-disc space-y-3 pl-5 text-sm leading-6 text-muted">{p.audience!.notForWho.map((t) => <li key={t}>{t}</li>)}</ul></div>}
        </div></>)
    case 'previews':
      return (<><SectionHeading title={h.title} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{p.previews!.map((im) => <img key={im.src} src={im.src} alt={im.alt} loading="lazy" decoding="async" className="rounded-2xl border border-line" />)}</div></>)
    case 'delivery':
      return (<><SectionHeading title={h.title} intro={p.delivery!.format} />
        <ol className="grid gap-4 md:grid-cols-3">{p.delivery!.steps.map((s, i) => <li key={s} className="rounded-2xl border border-line bg-surface p-6"><span className="text-[10px] font-bold uppercase tracking-widest text-accent">Step 0{i + 1}</span><p className="mt-3 text-sm leading-7">{s}</p></li>)}</ol>
        {p.paymentNote && <p className="mt-5 flex items-center gap-2 text-xs text-muted"><ShieldCheck className="size-4 text-accent" aria-hidden />{p.paymentNote}</p>}</>)
    case 'faq':
      return (<><SectionHeading title={h.title} /><div className="max-w-4xl"><FAQ items={p.faq} /></div></>)
  }
}

export default function ProductSections({ product }: { product: Product }) {
  const order = productTypes[product.type].sections.filter((k) => has[k](product))
  return (
    <>
      {order.map((k) => (
        <section key={k} id={k} className="border-b border-white/[0.05] py-14 sm:py-20"><Container><Reveal><Section k={k} p={product} /></Reveal></Container></section>
      ))}
      {!!product.notices?.length && <Container className="py-8"><p className="max-w-4xl rounded-xl border border-line bg-surface p-5 text-xs leading-6 text-muted">{product.notices.join(' ')}</p></Container>}
    </>
  )
}
