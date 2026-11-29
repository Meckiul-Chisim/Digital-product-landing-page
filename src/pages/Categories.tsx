import { Link, useParams } from 'react-router-dom'
import { Briefcase, CalendarCheck, Dumbbell, Folder, GraduationCap, LayoutTemplate, type LucideIcon } from 'lucide-react'

const iconMap: Record<string, LucideIcon> = { Briefcase, CalendarCheck, Dumbbell, GraduationCap, LayoutTemplate }
import { getCategory, products } from '../data'
import { categoriesWithCounts, filterByCategory } from '../lib/catalog'
import { staticPages } from '../data/pages'
import { useSeo } from '../hooks/useSeo'
import { Breadcrumbs, Container, ProductGrid } from '../components/ui'
import NotFound from './NotFound'

export function CategoryIcon({ name }: { name: string }) {
  const I = iconMap[name] ?? Folder
  return <span className="grid size-11 place-items-center rounded-md bg-accent-soft text-accent"><I className="size-5" aria-hidden /></span>
}

export default function Categories() {
  useSeo(staticPages[2])
  return (
    <Container className="py-12">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Categories</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categoriesWithCounts().map((c) => (
          <Link key={c.slug} to={`/categories/${c.slug}`} className="flex gap-4 rounded-lg border border-line bg-surface p-5 hover:border-ink">
            <CategoryIcon name={c.icon} /><div><p className="font-bold">{c.name}</p><p className="text-sm text-muted">{c.description}</p><p className="mt-1 text-xs text-muted">{c.count} product{c.count === 1 ? '' : 's'}</p></div>
          </Link>))}
      </div>
    </Container>
  )
}

export function CategoryPage() {
  const { slug = '' } = useParams()
  const c = getCategory(slug)
  useSeo(c ? { title: c.name, description: c.description, path: `/categories/${c.slug}` } : { title: 'Not found', description: 'Not found', path: '/404', noindex: true })
  if (!c) return <NotFound />
  const items = filterByCategory(products, c.slug)
  return (
    <Container className="py-12">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Categories', to: '/categories' }, { label: c.name }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">{c.name}</h1><p className="mt-2 text-muted">{c.description}</p>
      <div className="mt-8">{items.length ? <ProductGrid items={items} /> : <p className="rounded-lg border border-line bg-surface p-8 text-muted">No products in this category yet.</p>}</div>
    </Container>
  )
}
