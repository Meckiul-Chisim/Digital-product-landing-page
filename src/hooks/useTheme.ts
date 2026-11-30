import { useCallback, useState } from 'react'

export type Mode = 'light' | 'dark'
const KEY = 'theme-mode'
/** GAIN SMART is dark-first: visitors see dark mode until they choose otherwise, and the choice is remembered. */
const DEFAULT_MODE: Mode = 'dark'

const read = (): Mode | null => {
  try { const v = localStorage.getItem(KEY); return v === 'light' || v === 'dark' ? v : null } catch { return null }
}
const apply = (m: Mode) => { document.documentElement.dataset.mode = m }

export function useTheme() {
  const [mode, setMode] = useState<Mode>(() => (document.documentElement.dataset.mode as Mode) || read() || DEFAULT_MODE)
  const toggle = useCallback(() => {
    const next: Mode = mode === 'dark' ? 'light' : 'dark'
    apply(next); setMode(next)
    try { localStorage.setItem(KEY, next) } catch { /* storage blocked: the choice still applies for this visit */ }
  }, [mode])
  return { mode, toggle }
}
