import type { ProductTheme, ProductTypeId, SectionKey } from './types'

interface TypeConfig {
  label: string
  theme: ProductTheme
  sections: SectionKey[] // render order; a section only appears when the product has data for it
  headings: Partial<Record<SectionKey, { title: string; intro?: string }>>
}

export const productTypes: Record<ProductTypeId, TypeConfig> = {
  'guide-bundle': {
    label: 'Guide bundle', theme: 'fitness',
    sections: ['overview', 'contents', 'previews', 'benefits', 'features', 'audience', 'delivery', 'faq'],
    headings: { previews: { title: 'Look inside', intro: 'Pages from the actual files.' }, contents: { title: "What's inside", intro: 'Every file in the bundle, in the order you would use it.' }, features: { title: 'Built to be used' } },
  },
  ebook: {
    label: 'E-book', theme: 'productivity',
    sections: ['overview', 'previews', 'benefits', 'contents', 'audience', 'delivery', 'faq'],
    headings: { previews: { title: 'Look inside', intro: 'Pages from the actual file.' }, contents: { title: 'Table of contents' }, benefits: { title: 'What you will learn' } },
  },
  'template-pack': {
    label: 'Template pack', theme: 'business',
    sections: ['overview', 'features', 'contents', 'previews', 'benefits', 'delivery', 'faq'],
    headings: { contents: { title: 'Templates included' }, features: { title: 'Highlights' } },
  },
  course: {
    label: 'Course', theme: 'productivity',
    sections: ['overview', 'contents', 'benefits', 'audience', 'delivery', 'faq'],
    headings: { contents: { title: 'Curriculum' } },
  },
  resource: {
    label: 'Resource', theme: 'productivity',
    sections: ['overview', 'previews', 'contents', 'features', 'benefits', 'audience', 'delivery', 'faq'],
    headings: { previews: { title: 'Look inside', intro: 'Pages from the actual file.' }, contents: { title: "What's inside" }, features: { title: 'Highlights' } },
  },
}

export const defaultHeadings: Record<SectionKey, { title: string; intro?: string }> = {
  overview: { title: 'Overview' }, contents: { title: "What's inside" }, benefits: { title: 'Benefits' },
  features: { title: 'Features' }, audience: { title: 'Who it is for' }, previews: { title: 'Preview' },
  delivery: { title: 'How delivery works' }, faq: { title: 'Frequently asked questions' },
}
