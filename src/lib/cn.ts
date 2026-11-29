export const cn = (...v: (string | false | null | undefined)[]) => v.filter(Boolean).join(' ')
/** Highlights [[placeholder]] text so unfinished content is impossible to miss. */
export const hasPlaceholder = (s: string) => /\[\[[^\]]+\]\]/.test(s)

export const btn = (variant: 'primary' | 'ghost' = 'primary') =>
  cn('inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-semibold transition-colors',
    variant === 'primary' ? 'bg-accent text-accent-ink hover:opacity-90' : 'border border-line bg-surface text-ink hover:border-ink')
