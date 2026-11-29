import { Link } from 'react-router-dom'
import { site } from '../config/site'
import { Container, Text } from './ui'
import { Brand } from './Header'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <Container className="grid gap-10 py-12 md:grid-cols-3">
        <div><Brand /><p className="mt-3 max-w-xs text-sm text-muted">{site.tagline}</p></div>
        <nav aria-label="Footer" className="text-sm"><p className="mb-3 font-semibold">Store</p>
          <ul className="space-y-2 text-muted">{site.nav.map((n) => <li key={n.to}><Link className="hover:text-ink" to={n.to}>{n.label}</Link></li>)}</ul></nav>
        <nav aria-label="Legal" className="text-sm"><p className="mb-3 font-semibold">Legal</p>
          <ul className="space-y-2 text-muted">{site.legal.map((n) => <li key={n.to}><Link className="hover:text-ink" to={n.to}>{n.label}</Link></li>)}</ul></nav>
      </Container>
      <Container className="border-t border-line py-5 text-xs text-muted">
        © {new Date().getFullYear()} {site.legalName.startsWith('[[') ? site.name : <Text>{site.legalName}</Text>}. Products are educational; results vary.
      </Container>
    </footer>
  )
}
