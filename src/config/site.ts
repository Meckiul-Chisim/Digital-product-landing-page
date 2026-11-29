// Site-wide settings. Edit here; nothing else needs touching to rebrand.
// [[...]] values are placeholders. They are highlighted in the UI and listed by `npm run build`.
export const site = {
  name: 'Digital Product Store',
  legalName: '[[Publisher name]]',
  tagline: 'Practical digital guides, planners and templates',
  description:
    'A small catalogue of practical digital products: guides, planners and templates you can download and use right away.',
  locale: 'en_IN',
  contactEmail: '', // set to enable the mailto link, e.g. 'hello@example.com'
  // Set VITE_SITE_URL at build time (e.g. https://shop.example.com). Used for canonical, OG and sitemap.
  url: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') ?? '',
  checkoutOpensInNewTab: false,
  nav: [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'All Products' },
    { to: '/categories', label: 'Categories' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ],
  legal: [
    { to: '/privacy', label: 'Privacy Policy' },
    { to: '/terms', label: 'Terms of Service' },
    { to: '/refund-policy', label: 'Refund Policy' },
    { to: '/digital-delivery', label: 'Digital Delivery' },
  ],
}
