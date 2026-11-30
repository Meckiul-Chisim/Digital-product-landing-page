// Pure functions (no window/document) so the build-time prerender script can reuse them.
import { site } from '../config/site'
import type { Product } from '../data/types'
import { formatPrice } from './format'

export interface Meta { title: string; description: string; path: string; image?: string; type?: 'website' | 'product'; noindex?: boolean; jsonLd?: object[] }

export const abs = (path: string) => `${site.url}${path}`
export const pageTitle = (t: string) => (t === site.name ? t : `${t} | ${site.name}`)

export function productMeta(p: Product): Meta {
  const url = abs(`/products/${p.slug}`)
  const image = p.seo.ogImage ?? p.cover?.src
  const ld: object[] = [
    {
      '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.seo.description,
      category: p.category, ...(image ? { image: abs(image) } : {}),
      ...(p.price !== undefined && p.paymentUrl ? { offers: { '@type': 'Offer', priceCurrency: p.currency, price: p.price, availability: 'https://schema.org/InStock', url } } : {}),
    },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: abs('/') },
      { '@type': 'ListItem', position: 2, name: 'All Products', item: abs('/products') },
      { '@type': 'ListItem', position: 3, name: p.name, item: url } ] },
  ]
  if (p.faq.length) ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) })
  return { title: p.seo.title, description: p.seo.description, path: `/products/${p.slug}`, image, type: 'product', jsonLd: ld }
}
export { formatPrice }
