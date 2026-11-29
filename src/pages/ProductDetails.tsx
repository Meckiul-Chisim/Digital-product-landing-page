import { useParams } from 'react-router-dom'
import { ArrowDown, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react'
import { getProduct, getCategory } from '../data'
import { productTypes } from '../data/productTypes'
import { productMeta } from '../lib/seo'
import { useSeo } from '../hooks/useSeo'
import { BuyButton, Breadcrumbs, Container, Cover, PriceTag } from '../components/ui'
import ProductSections from '../components/ProductSections'
import NotFound from './NotFound'

export default function ProductDetails() {
  const { slug = '' } = useParams()
  const product = getProduct(slug)
  useSeo(product ? productMeta(product) : { title: 'Not found', description: 'Page not found.', path: `/products/${slug}`, noindex: true })
  if (!product) return <NotFound />
  const cat = getCategory(product.category)
  const theme = product.theme ?? productTypes[product.type].theme
  return (
    <div data-theme={theme}>
      <section className="relative overflow-hidden border-b border-white/[0.07]">
        <div className="ambient-orb absolute -right-48 top-0 size-[560px]" />
        <Container className="relative py-8 sm:py-12">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'All Products', to: '/products' }, ...(cat ? [{ label: cat.name, to: `/categories/${cat.slug}` }] : []), { label: product.name }]} />
          <div className="grid items-center gap-12 py-8 lg:grid-cols-[1fr_.92fr] lg:gap-20 lg:py-12">
            <div className="max-w-2xl">
              {product.badge && <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3 py-2 text-[10px] font-bold uppercase tracking-[.18em] text-accent"><Sparkles className="size-3.5" /> {product.badge}</p>}
              <h1 className="text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-[72px]">{product.heroHeadline}</h1>
              {product.heroSubheadline && <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">{product.heroSubheadline}</p>}
              <div className="mt-8 flex flex-wrap items-center gap-5"><PriceTag product={product} /></div>
              <div className="mt-7 max-w-sm"><BuyButton product={product} className="w-full" /></div>
              {product.paymentNote && <p className="mt-4 flex items-center gap-2 text-xs text-muted"><ShieldCheck className="size-4 text-accent" />{product.paymentNote}</p>}
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs text-muted"><span className="inline-flex items-center gap-2"><CheckCircle2 className="size-4 text-accent" /> Clear product details</span><span className="inline-flex items-center gap-2"><CheckCircle2 className="size-4 text-accent" /> Digital format</span></div>
            </div>
            <div className="relative mx-auto w-full max-w-[620px]">
              <div className="absolute -inset-5 rounded-[2rem] bg-accent/10 blur-2xl" />
              <div className="group relative aspect-[5/4] overflow-hidden rounded-[2rem] border border-white/10 bg-surface shadow-2xl shadow-black/40"><Cover product={product} /></div>
              <div className="absolute -bottom-5 -left-4 rounded-2xl border border-line bg-surface px-5 py-4 shadow-xl"><p className="text-[10px] font-bold uppercase tracking-widest text-muted">Inside the product</p><p className="mt-1 text-sm font-bold">{product.contents.length} included resources</p></div>
            </div>
          </div>
          <a href="#overview" className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-muted transition-colors hover:text-accent">Discover what is included <ArrowDown className="size-3.5" /></a>
        </Container>
      </section>
      <ProductSections product={product} />
      <Container className="py-12 sm:py-16"><div className="relative overflow-hidden rounded-[2rem] border border-accent/25 bg-[#12251a] p-7 sm:p-10 lg:p-14"><div className="ambient-orb absolute -right-20 -top-28 size-96" /><div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center"><div><p className="mb-3 text-[10px] font-bold uppercase tracking-[.2em] text-accent">Ready when you are</p><h2 className="text-3xl font-extrabold sm:text-4xl">{product.name}</h2><p className="mt-3 max-w-xl text-sm leading-6 text-[#a9bcb0]">Take the next step with a resource built to help you learn, plan and put ideas into practice.</p><div className="mt-5"><PriceTag product={product} /></div></div><div className="w-full md:max-w-xs"><BuyButton product={product} className="w-full" /></div></div></div></Container>
    </div>
  )
}
