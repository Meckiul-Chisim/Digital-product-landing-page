import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { categoriesWithCounts } from '../lib/catalog'
import { products } from '../data'
import { site } from '../config/site'
import { staticPages } from '../data/pages'
import { useSeo } from '../hooks/useSeo'
import { Container, ProductGrid, SectionHeading } from '../components/ui'
import { btn } from '../lib/cn'
import { CategoryIcon } from './Categories'

export default function Home() {
  useSeo({ ...staticPages[0], title: site.name })
  const featured = products.filter((p) => p.featured)
  return (
    <>
      <section className="py-16 sm:py-24"><Container>
        <h1 className="max-w-3xl text-4xl font-extrabold sm:text-6xl">{site.tagline}</h1>
        <p className="mt-5 max-w-xl text-lg text-muted">{site.description}</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link to="/products" className={btn()}>Browse products <ArrowRight className="size-4" aria-hidden /></Link><Link to="/categories" className={btn('ghost')}>Categories</Link></div>
      </Container></section>
      {featured.length > 0 && <section className="py-10"><Container><SectionHeading eyebrow="Featured" title="Start here" /><ProductGrid items={featured} /></Container></section>}
      <section className="py-10"><Container><SectionHeading title="Browse by category" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categoriesWithCounts().filter((c) => c.count > 0).map((c) => (
            <Link key={c.slug} to={`/categories/${c.slug}`} className="flex items-center gap-4 rounded-lg border border-line bg-surface p-5 hover:border-ink">
              <CategoryIcon name={c.icon} /><div><p className="font-bold">{c.name}</p><p className="text-sm text-muted">{c.count} product{c.count === 1 ? '' : 's'}</p></div>
            </Link>))}
        </div></Container></section>
    </>
  )
}
