import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Check } from 'lucide-react'
import { getProduct, getCategory, products } from '../data'
import { bundleFor, isBundle } from '../lib/bundle'
import { BundleCallout, BundleOffer } from '../components/Bundle'
import { productTypes } from '../data/productTypes'
import { productMeta } from '../lib/seo'
import { useSeo } from '../hooks/useSeo'
import { BuyButton, Breadcrumbs, Container, PriceTag, ProductCard, SectionHeading } from '../components/ui'
import { ProductVisual } from '../components/Book'
import ProductSections from '../components/ProductSections'
import ProductNav from '../components/ProductNav'
import StickyBuyBar from '../components/StickyBuyBar'
import NotFound from './NotFound'

export default function ProductDetails() {
  const { slug = '' } = useParams()
  const buyRef = useRef<HTMLDivElement>(null)
  const product = getProduct(slug)
  useSeo(product ? productMeta(product) : { title: 'Not found', description: 'Page not found.', path: `/products/${slug}`, noindex: true })
  if (!product) return <NotFound />
  const cat = getCategory(product.category)
  const bundle = bundleFor(product, products)
  const related = (product.related ?? []).map((s) => products.find((x) => x.slug === s)).filter((x): x is NonNullable<typeof x> => !!x && x.slug !== product.slug)
  const theme = product.theme ?? productTypes[product.type].theme
  return (
    <div data-theme={theme}>
      <Container className="pt-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Shop', to: '/shop' }, ...(cat ? [{ label: cat.name, to: `/categories/${cat.slug}` }] : []), { label: product.name }]} />
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            {product.badge && <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">{product.badge}</p>}
            <h1 className="text-4xl font-extrabold sm:text-5xl">{product.heroHeadline}</h1>
            {product.heroSubheadline && <p className="mt-4 text-lg text-muted">{product.heroSubheadline}</p>}
            <div className="mt-6 flex flex-wrap items-center gap-4"><PriceTag product={product} /></div>
            <ul className="mt-6 space-y-2 text-sm">{product.contents.slice(0, 4).map((c) => <li key={c.title} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />{c.productSlug ? <Link to={`/products/${c.productSlug}`} className="underline-offset-4 hover:text-accent hover:underline">{c.title}</Link> : c.title}</li>)}</ul>
            <div ref={buyRef} className="mt-6 max-w-xs"><BuyButton product={product} className="w-full" /></div>
            {product.paymentNote && <p className="mt-3 text-xs text-muted">{product.paymentNote}</p>}
          </div>
          <ProductVisual product={product} large className="rounded-lg border border-line" />
        </div>
      </Container>
      <ProductNav product={product} />
      <ProductSections product={product} />
      {isBundle(product) && <section id="compare" className="py-10 scroll-mt-32"><Container><SectionHeading title="Buy individually or together" /><BundleOffer bundle={product} /></Container></section>}
      {bundle && <Container className="py-6"><BundleCallout bundle={bundle} /></Container>}
      {related.length > 0 && <section id="related" className="py-10 scroll-mt-32"><Container><SectionHeading title="Related products" /><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{related.map((r) => <ProductCard key={r.id} product={r} />)}</div></Container></section>}
      <Container className="py-10"><div className="flex flex-col items-start justify-between gap-4 rounded-lg bg-accent-soft p-8 sm:flex-row sm:items-center">
        <div><h2 className="text-xl font-bold">{product.name}</h2><PriceTag product={product} /></div>
        <div className="w-full sm:w-64"><BuyButton product={product} className="w-full" /></div>
      </div></Container>
      <StickyBuyBar product={product} watch={buyRef} />
      <div className="h-16 md:hidden" aria-hidden />
    </div>
  )
}
