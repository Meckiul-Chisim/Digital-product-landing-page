import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Download } from 'lucide-react'
import { site } from '../config/site'
import { Container } from './ui'
import ThemeToggle from './ThemeToggle'
import { cn } from '../lib/cn'

export const Brand = () => (
  <Link to="/" className="flex items-center gap-2 font-display font-extrabold">
    <span className="grid size-7 place-items-center rounded-md bg-accent text-accent-ink"><Download className="size-4" aria-hidden /></span>
    {site.name}
  </Link>
)

export default function Header() {
  const { pathname } = useLocation()
  const [openAt, setOpenAt] = useState<string | null>(null)
  const open = openAt === pathname // menu closes automatically on navigation
  const setOpen = (v: boolean) => setOpenAt(v ? pathname : null)
  const link = ({ isActive }: { isActive: boolean }) =>
    cn('rounded-md px-3 py-2 text-sm font-medium transition-colors', isActive ? 'bg-accent-soft text-accent' : 'text-muted hover:text-ink')
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
      <Container className="relative flex h-16 items-center justify-between">
        <Brand />
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex md:absolute md:left-1/2 md:-translate-x-1/2">
          {site.nav.map((n) => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={link}>{n.label}</NavLink>)}
        </nav>
        <div className="flex items-center">
          <ThemeToggle />
        <button className="grid size-11 place-items-center md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        </div>
      </Container>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-paper md:hidden">
          <Container className="flex flex-col py-2">
            {site.nav.map((n) => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={(s) => cn(link(s), 'py-3')}>{n.label}</NavLink>)}
          </Container>
        </nav>
      )}
    </header>
  )
}
