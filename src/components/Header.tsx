import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight, Layers3, Sun, Moon } from 'lucide-react'
import { site } from '../config/site'
import { Container } from './ui'
import { cn } from '../lib/cn'
import { useTheme } from './ThemeProvider'

export const Brand = () => (
  <Link to="/" className="group flex items-center gap-3 font-display font-extrabold tracking-tight">
    <span className="grid size-9 place-items-center rounded-xl border border-accent/30 bg-accent-soft text-accent transition-transform duration-300 group-hover:rotate-[-6deg]">
      <Layers3 className="size-[18px]" aria-hidden />
    </span>
    <span className="text-[15px] sm:text-base">{site.name}<span className="ml-1 text-accent">.</span></span>
  </Link>
)

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      aria-pressed={!isDark}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="theme-toggle grid size-10 shrink-0 place-items-center rounded-full border border-line bg-surface text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
    >
      {isDark ? <Sun className="size-[17px]" aria-hidden /> : <Moon className="size-[17px]" aria-hidden />}
    </button>
  )
}

export default function Header() {
  const { pathname } = useLocation()
  const [openAt, setOpenAt] = useState<string | null>(null)
  const open = openAt === pathname
  const setOpen = (v: boolean) => setOpenAt(v ? pathname : null)
  const link = ({ isActive }: { isActive: boolean }) =>
    cn('rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-200', isActive ? 'bg-white/[0.08] text-ink' : 'text-muted hover:bg-white/[0.05] hover:text-ink')
  return (
    <header className="site-header sticky top-0 z-50 border-b border-white/[0.07] bg-paper/85 backdrop-blur-xl">
      <Container className="flex h-[72px] items-center justify-between gap-3">
        <Brand />
        <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.025] p-1 md:flex">
          {site.nav.map((n) => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={link}>{n.label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link to="/products" className="hidden items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-xs font-bold text-accent-ink transition-transform hover:-translate-y-0.5 md:inline-flex">
            Explore products <ArrowUpRight className="size-4" aria-hidden />
          </Link>
          <button className="grid size-10 place-items-center rounded-full border border-line text-ink md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </Container>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-paper/95 md:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {site.nav.map((n) => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={(s) => cn(link(s), 'py-3')}>{n.label}</NavLink>)}
            <Link to="/products" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-accent px-4 py-3 text-center text-sm font-bold text-accent-ink">Explore products</Link>
          </Container>
        </nav>
      )}
    </header>
  )
}
