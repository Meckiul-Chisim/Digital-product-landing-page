import { useEffect } from 'react'
import { site } from '../config/site'
import { abs, pageTitle, type Meta } from '../lib/seo'

function setTag(sel: string, attr: string, value: string, create: () => HTMLElement) {
  let el = document.head.querySelector<HTMLElement>(sel)
  if (!el) { el = create(); document.head.appendChild(el) }
  el.setAttribute(attr, value)
}
const meta = (key: 'name' | 'property', k: string, v: string) =>
  setTag(`meta[${key}="${k}"]`, 'content', v, () => { const m = document.createElement('meta'); m.setAttribute(key, k); return m })

export function useSeo(m: Meta) {
  const ld = JSON.stringify(m.jsonLd ?? [])
  useEffect(() => {
    const title = pageTitle(m.title)
    document.title = title
    meta('name', 'description', m.description)
    meta('name', 'robots', m.noindex ? 'noindex' : 'index,follow')
    meta('property', 'og:title', title)
    meta('property', 'og:description', m.description)
    meta('property', 'og:type', m.type === 'product' ? 'product' : 'website')
    meta('property', 'og:site_name', site.name)
    meta('property', 'og:url', abs(m.path))
    meta('name', 'twitter:card', m.image ? 'summary_large_image' : 'summary')
    if (m.image) meta('property', 'og:image', abs(m.image))
    setTag('link[rel="canonical"]', 'href', abs(m.path), () => { const l = document.createElement('link'); l.rel = 'canonical'; return l })
    document.head.querySelectorAll('script[data-seo]').forEach((s) => s.remove())
    for (const o of JSON.parse(ld) as object[]) {
      const s = document.createElement('script'); s.type = 'application/ld+json'; s.dataset.seo = '1'; s.textContent = JSON.stringify(o); document.head.appendChild(s)
    }
  }, [m.title, m.description, m.path, m.image, m.type, m.noindex, ld])
}
