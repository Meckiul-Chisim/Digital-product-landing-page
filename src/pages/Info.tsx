import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { site } from '../config/site'
import type { LegalDoc } from '../data/legal'
import { staticPages } from '../data/pages'
import { useSeo } from '../hooks/useSeo'
import { Container, Text } from '../components/ui'

export function About() {
  useSeo(staticPages[3])
  return (
    <Container className="max-w-3xl py-12">
      <h1 className="text-3xl font-extrabold sm:text-4xl">About</h1>
      <div className="mt-6 space-y-4 text-lg text-muted">
        <p>{site.description}</p>
        <p>Each product page describes exactly what is included. We do not publish testimonials, ratings or promised results. Products are educational resources, not professional advice.</p>
        <p>Checkout is handled by a third-party payment provider; this site never collects payment details.</p>
      </div>
      <Link to="/products" className="mt-8 inline-block font-semibold text-accent underline">Browse products</Link>
    </Container>
  )
}

export function Contact() {
  useSeo(staticPages[4])
  return (
    <Container className="max-w-3xl py-12">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Contact</h1>
      <p className="mt-6 text-lg text-muted">Questions about a product or your download? Email us and include your order details.</p>
      <div className="mt-6 flex items-center gap-3 rounded-lg border border-line bg-surface p-5">
        <Mail className="size-5 text-accent" aria-hidden />
        {site.contactEmail ? <a className="font-semibold underline" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> : <span className="text-muted">Contact details will be added soon.</span>}
      </div>
    </Container>
  )
}

export function LegalPage({ doc }: { doc: LegalDoc }) {
  const meta = staticPages.find((p) => p.path === doc.path)!
  useSeo(meta)
  return (
    <Container className="max-w-3xl py-12">
      <h1 className="text-3xl font-extrabold sm:text-4xl">{doc.title}</h1>
      <p className="mt-2 text-sm text-muted">Last updated: <Text>{doc.updated}</Text></p>
      {doc.sections.map((s) => (
        <section key={s.h} className="mt-8"><h2 className="text-xl font-bold">{s.h}</h2>
          {s.p.map((t) => <p key={t} className="mt-2 text-muted"><Text>{t}</Text></p>)}</section>))}
    </Container>
  )
}
