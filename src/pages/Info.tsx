import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { site } from '../config/site'
import type { LegalDoc } from '../data/legal'
import { staticPages } from '../data/pages'
import { useSeo } from '../hooks/useSeo'
import { Container, Text } from '../components/ui'

export function About() {
  useSeo(staticPages[3])
  return (
    <Container className="max-w-3xl py-12 sm:py-16">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">About</p>
      <h1 className="text-4xl font-extrabold sm:text-5xl">{site.tagline}</h1>
      <div className="mt-8 space-y-5 text-lg text-muted">
        <p>GAIN SMART makes practical, affordable and structured resources for beginners who want to approach muscle gain with a plan instead of guesswork.</p>
        <p>The approach is simple: learn the basics of food, training and recovery, plan your meals and workouts, track what you actually do, and review your progress over 12 weeks.</p>
      </div>
      <h2 className="mt-12 text-2xl font-bold">What GAIN SMART is not</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
        <li>It does not promise a particular amount of muscle gain, weight gain or any other result.</li>
        <li>It does not recommend steroids, extreme calorie surpluses, dangerous bulking practices or unnecessary supplements.</li>
        <li>It is educational material for healthy adults aged 18 and over, not medical advice.</li>
      </ul>
      <Link to="/shop" className="mt-10 inline-flex min-h-11 items-center rounded-md bg-accent px-5 text-sm font-semibold text-accent-ink hover:opacity-90">Shop GAIN SMART</Link>
    </Container>
  )
}

export function Contact() {
  useSeo(staticPages[4])
  const row = 'flex items-center gap-3 rounded-lg border border-line bg-surface p-5'
  return (
    <Container className="max-w-3xl py-12 sm:py-16">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Contact</h1>
      <p className="mt-6 text-lg text-muted">Questions about a product or your download? Get in touch and include your order details.</p>
      <div className="mt-6 space-y-3">
        {site.contactEmail && <div className={row}><Mail className="size-5 shrink-0 text-accent" aria-hidden /><a className="font-semibold underline" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a></div>}
        {site.contactPhone && <div className={row}><Phone className="size-5 shrink-0 text-accent" aria-hidden /><a className="font-semibold underline" href={site.contactPhoneHref}>{site.contactPhone}</a></div>}
        {site.contactAddress && <div className={row}><MapPin className="size-5 shrink-0 text-accent" aria-hidden /><address className="not-italic">{site.contactAddress}</address></div>}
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
