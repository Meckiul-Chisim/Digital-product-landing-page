import { Link } from 'react-router-dom'
import { faqGroups } from '../data/faq'
import { staticPages } from '../data/pages'
import { useSeo } from '../hooks/useSeo'
import { Container, FAQ } from '../components/ui'

export default function FaqPage() {
  const meta = staticPages.find((p) => p.path === '/faq')!
  useSeo(meta)
  return (
    <Container className="max-w-3xl py-12 sm:py-16">
      <h1 className="text-4xl font-extrabold sm:text-5xl">Frequently asked questions</h1>
      <p className="mt-4 text-lg text-muted">Delivery, files, how to use each product and how buying works.</p>
      {faqGroups.map((g) => (
        <section key={g.title} className="mt-10"><h2 className="mb-4 text-xl font-bold">{g.title}</h2><FAQ items={g.items} /></section>
      ))}
      <p className="mt-10 text-muted">Still have a question? <Link to="/contact" className="font-semibold text-accent underline">Contact us</Link>.</p>
    </Container>
  )
}
