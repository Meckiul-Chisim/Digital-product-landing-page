export type ProductTypeId = 'guide-bundle' | 'ebook' | 'template-pack' | 'course' | 'resource'
export type ProductTheme = 'fitness' | 'business' | 'productivity'
export type PublicationStatus = 'published' | 'draft' | 'coming-soon'
export type SectionKey = 'overview' | 'contents' | 'benefits' | 'features' | 'audience' | 'previews' | 'delivery' | 'faq'

export interface ImageAsset { src: string; alt: string; width?: number; height?: number; caption?: string }

export interface Product {
  id: string
  slug: string
  name: string
  category: string // Category.slug
  type: ProductTypeId
  theme?: ProductTheme
  shortDescription: string
  description: string[] // paragraphs
  heroHeadline: string
  heroSubheadline?: string
  badge?: string
  /** Optional images. With no cover the site draws a clean typographic cover. */
  cover?: ImageAsset
  gallery?: ImageAsset[]
  previews?: ImageAsset[]
  /** Leave out until the price is confirmed: the site then shows "Price to be announced". */
  price?: number
  originalPrice?: number
  currency: 'INR' | 'USD' | 'EUR' | 'GBP'
  /** The ONLY checkout destination for this product. Must be https. Missing/invalid shows "unavailable". */
  paymentUrl?: string
  paymentNote?: string
  /** Slugs of other products to suggest on this page (e.g. the bundle and its parts). */
  related?: string[]
  /** Set on a bundle: slugs of the products it contains. Parts find their bundle automatically. */
  bundleIncludes?: string[]
  featured?: boolean
  /** Display order within lists (lower first). Products without one follow, newest first. */
  sortOrder?: number
  /** Text for the drawn book cover when the product has no cover image. Defaults to name. */
  coverTitle?: string
  coverSubtitle?: string
  status: PublicationStatus
  contents: { title: string; description: string; detail?: string; image?: ImageAsset; /** Slug of the standalone product this item links to (bundles) */ productSlug?: string }[]
  benefits: { title: string; description: string }[]
  features: string[]
  audience?: { forWho: string[]; notForWho?: string[] }
  delivery?: { format: string; steps: string[] }
  notices?: string[]
  faq: { q: string; a: string }[]
  seo: { title: string; description: string; ogImage?: string; keywords?: string[] }
  createdAt: string // ISO date
}

export interface Category { slug: string; name: string; description: string; icon: string }
