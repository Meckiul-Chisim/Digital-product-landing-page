// Copy this file to src/data/products/<your-slug>.ts (no leading underscore) and fill it in.
// The site then creates the product page, catalogue entry, category listing, search entry and SEO tags automatically.
import type { Product } from '../types'

const product: Product = {
  id: 'my-product',
  slug: 'my-product',
  name: 'My Product',
  category: 'business-money', // a slug from src/data/categories.ts
  type: 'template-pack', // guide-bundle | ebook | template-pack | course | resource
  shortDescription: 'One sentence for cards and search.',
  description: ['First paragraph.', 'Second paragraph.'],
  heroHeadline: 'A clear headline',
  price: 499,
  currency: 'INR',
  paymentUrl: 'https://example.com/checkout/my-product', // this product's own https checkout link
  status: 'draft', // change to 'published' when ready
  contents: [{ title: 'Item', description: 'What it is.' }],
  benefits: [{ title: 'Benefit', description: 'Why it helps.' }],
  features: ['Feature'],
  faq: [{ q: 'Question?', a: 'Answer.' }],
  seo: { title: 'Page title', description: 'Meta description under 160 characters.' },
  createdAt: '2026-11-29',
}
export default product
