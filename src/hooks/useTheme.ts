import { useCallback, useEffect, useState } from 'react'

export type Mode = 'light' | 'dark'
const KEY = 'theme-mode'

const read = (): Mode | null => {
  try { const v = localStorage.getItem(KEY); return v === 'light' || v === 'dark' ? v : null } catch { return null }
}
const system = (): Mode => (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
const apply = (m: Mode) => { document.documentElement.dataset.mode = m }

/** Light/dark mode. Follows the system until the visitor picks one; the choice is then remembered. */
export function useTheme() {
  const [mode, setMode] = useState<Mode>(() => (document.documentElement.dataset.mode as Mode) || read() || system())

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => { if (!read()) { const m = system(); apply(m); setMode(m) } }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const toggle = useCallback(() => {
    const next: Mode = mode === 'dark' ? 'light' : 'dark'
    apply(next); setMode(next)
    try { localStorage.setItem(KEY, next) } catch { /* storage blocked: the choice still applies for this visit */ }
  }, [mode])

  return { mode, toggle }
}
