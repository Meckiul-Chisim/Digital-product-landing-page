import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { products, categories } from '../data'
import { filterByCategory, searchProducts, sortProducts, type SortKey } from '../lib/catalog'
import { staticPages } from '../data/pages'
import { useSeo } from '../hooks/useSeo'
import { Container, ProductGrid } from '../components/ui'

export default function Products() {
  useSeo(staticPages[1])
  const [sp, setSp] = useSearchParams()
  const q = sp.get('q') ?? '', cat = sp.get('category') ?? '', sort = (sp.get('sort') as SortKey) || 'featured'
  const set = (k: string, v: string) => { const n = new URLSearchParams(sp); if (v) n.set(k, v); else n.delete(k); setSp(n, { replace: true }) }
  const items = sortProducts(filterByCategory(searchProducts(products, q), cat), sort)
  const field = 'min-h-11 rounded-md border border-line bg-surface px-3 text-sm'
  return (
    <Container className="py-12">
      <h1 className="text-3xl font-extrabold sm:text-4xl">All Products</h1>
      <div className="mb-8 mt-6 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <label className="relative"><span className="sr-only">Search products</span><Search className="absolute left-3 top-3.5 size-4 text-muted" aria-hidden />
          <input type="search" value={q} onChange={(e) => set('q', e.target.value)} placeholder="Search products" className={`${field} w-full pl-9`} /></label>
        <label><span className="sr-only">Category</span><select value={cat} onChange={(e) => set('category', e.target.value)} className={`${field} w-full`}>
          <option value="">All categories</option>{categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select></label>
        <label><span className="sr-only">Sort</span><select value={sort} onChange={(e) => set('sort', e.target.value)} className={`${field} w-full`}>
          <option value="featured">Featured</option><option value="newest">Newest</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option></select></label>
      </div>
      <p className="mb-4 text-sm text-muted" aria-live="polite">{items.length} product{items.length === 1 ? '' : 's'}</p>
      {items.length ? <ProductGrid items={items} /> : <p className="rounded-lg border border-line bg-surface p-8 text-muted">No products match. Try clearing the search or filter.</p>}
    </Container>
  )
}
