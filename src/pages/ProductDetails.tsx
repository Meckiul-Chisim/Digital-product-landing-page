import { useParams } from 'react-router-dom'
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
      <Container className="pt-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'All Products', to: '/products' }, ...(cat ? [{ label: cat.name, to: `/categories/${cat.slug}` }] : []), { label: product.name }]} />
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            {product.badge && <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">{product.badge}</p>}
            <h1 className="text-4xl font-extrabold sm:text-5xl">{product.heroHeadline}</h1>
            {product.heroSubheadline && <p className="mt-4 text-lg text-muted">{product.heroSubheadline}</p>}
            <div className="mt-6 flex flex-wrap items-center gap-4"><PriceTag product={product} /></div>
            <div className="mt-5 max-w-xs"><BuyButton product={product} className="w-full" /></div>
            {product.paymentNote && <p className="mt-3 text-xs text-muted">{product.paymentNote}</p>}
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-lg border border-line"><Cover product={product} className="text-3xl" /></div>
        </div>
      </Container>
      <ProductSections product={product} />
      <Container className="py-10"><div className="flex flex-col items-start justify-between gap-4 rounded-lg bg-accent-soft p-8 sm:flex-row sm:items-center">
        <div><h2 className="text-xl font-bold">{product.name}</h2><PriceTag product={product} /></div>
        <div className="w-full sm:w-64"><BuyButton product={product} className="w-full" /></div>
      </div></Container>
    </div>
  )
}
