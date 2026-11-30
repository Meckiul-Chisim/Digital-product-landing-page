import { Link } from 'react-router-dom'
import { products } from '../data'
import { isBundle } from '../lib/bundle'
import { staticPages } from '../data/pages'
import { useSeo } from '../hooks/useSeo'
import { Container, ProductGrid, Reveal, SectionHeading } from '../components/ui'
import { BundleOffer } from '../components/Bundle'

export default function Shop() {
  useSeo(staticPages.find((p) => p.path === '/shop')!)
  const bundles = products.filter(isBundle)
  const single = products.filter((p) => !isBundle(p))
  return (
    <>
      <Container className="pt-12 sm:pt-16">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">Shop</p>
        <h1 className="max-w-3xl text-4xl font-extrabold sm:text-5xl">Choose what you need.</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">Every product is sold on its own, with its own price and checkout. You never have to buy the bundle.</p>
      </Container>
      <section className="py-10 sm:py-14"><Container>
        <SectionHeading title="Individual products" intro="Each page lists exactly what is included and shows pages from the file." />
        <ProductGrid items={single} />
        <p className="mt-6 text-sm text-muted">Looking for something specific? <Link to="/products" className="font-semibold text-accent underline">Search and filter all products</Link>.</p>
      </Container></section>
      {bundles.map((b) => (
        <section key={b.id} className="border-t border-line bg-surface-2 py-14 sm:py-20"><Container>
          <SectionHeading eyebrow="Complete bundle" title="Or get all four together" intro="The bundle is a separate purchase that includes every product above." />
          <Reveal><BundleOffer bundle={b} /></Reveal>
        </Container></section>
      ))}
    </>
  )
}
