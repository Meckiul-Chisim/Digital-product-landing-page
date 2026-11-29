import { Link } from 'react-router-dom'
import { Container } from '../components/ui'
import { btn } from '../lib/cn'
import { useSeo } from '../hooks/useSeo'

export default function NotFound() {
  useSeo({ title: 'Page not found', description: 'This page does not exist.', path: '/404', noindex: true })
  return (
    <Container className="py-24 text-center">
      <p className="text-sm font-semibold text-accent">404</p>
      <h1 className="mt-2 text-3xl font-extrabold">Page not found</h1>
      <p className="mt-3 text-muted">The page you are looking for does not exist or has moved.</p>
      <div className="mt-8 flex justify-center gap-3"><Link to="/" className={btn()}>Home</Link><Link to="/products" className={btn('ghost')}>All products</Link></div>
    </Container>
  )
}
