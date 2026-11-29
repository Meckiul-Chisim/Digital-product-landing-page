import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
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
  const field = 'min-h-12 rounded-xl border border-line bg-surface px-4 text-sm text-ink outline-none transition-colors focus:border-accent'
  return (
    <Container className="py-14 sm:py-20">
      <div className="mb-12 border-b border-white/[0.07] pb-10">
        <p className="mb-4 text-[10px] font-bold uppercase tracking-[.22em] text-accent">The collection</p>
        <h1 className="text-4xl font-extrabold sm:text-6xl">Explore all products<span className="text-accent">.</span></h1>
        <p className="mt-5 max-w-2xl leading-7 text-muted">Browse practical digital guides, planners and resources. Find something useful for the next step you want to take.</p>
      </div>
      <div className="mb-7 rounded-2xl border border-line bg-surface p-4 sm:p-5">
        <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted"><SlidersHorizontal className="size-4 text-accent" /> Refine your search</div>
        <div className="grid gap-3 md:grid-cols-[1fr_220px_210px]">
          <label className="relative"><span className="sr-only">Search products</span><Search className="absolute left-4 top-4 size-4 text-muted" aria-hidden />
            <input type="search" value={q} onChange={(e) => set('q', e.target.value)} placeholder="Search guides, planners and more..." className={`${field} w-full pl-11`} /></label>
          <label><span className="sr-only">Category</span><select value={cat} onChange={(e) => set('category', e.target.value)} className={`${field} w-full`}>
            <option value="">All categories</option>{categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select></label>
          <label><span className="sr-only">Sort</span><select value={sort} onChange={(e) => set('sort', e.target.value)} className={`${field} w-full`}>
            <option value="featured">Featured first</option><option value="newest">Newest</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option></select></label>
        </div>
      </div>
      <div className="mb-6 flex items-center justify-between text-sm"><p className="text-muted" aria-live="polite">Showing <span className="font-semibold text-ink">{items.length}</span> product{items.length === 1 ? '' : 's'}</p>{(q || cat) && <button onClick={() => setSp(new URLSearchParams())} className="text-xs font-semibold text-accent hover:text-ink">Clear filters</button>}</div>
      {items.length ? <ProductGrid items={items} /> : <div className="rounded-2xl border border-line bg-surface px-6 py-16 text-center"><Search className="mx-auto size-8 text-muted" /><h2 className="mt-4 text-xl font-bold">No products found</h2><p className="mt-2 text-sm text-muted">Try a different search or clear your filters.</p><button onClick={() => setSp(new URLSearchParams())} className="mt-5 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-accent-ink">Clear filters</button></div>}
    </Container>
  )
}
