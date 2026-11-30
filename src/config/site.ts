// Site-wide settings. Edit here; nothing else needs touching to rebrand.
// [[...]] values are placeholders. They are highlighted in the UI and listed by `npm run build`.
export const site = {
  name: 'GAIN SMART',
  legalName: '[[Publisher name]]',
  tagline: 'Eat Better. Train Smarter. Build Stronger.',
  description:
    'Practical, affordable and structured digital resources that help beginners approach muscle gain: a guide, a nutrition planner, a workout tracker and a 12-week workbook.',
  locale: 'en_IN',
  contactEmail: '', // set to enable the mailto link, e.g. 'hello@example.com'
  // Set VITE_SITE_URL at build time (e.g. https://shop.example.com). Used for canonical, OG and sitemap.
  url: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') ?? '',
  checkoutOpensInNewTab: false,
  // Decorative book photos behind the hero books (hotlinked from Unsplash, free to use). Remove or replace freely:
  // a failed image hides itself, so the hero never shows a broken-image icon. Prefer hosting your own in /public.
  heroPhotos: [] as string[],
  nav: [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/about', label: 'About' },
    { to: '/faq', label: 'FAQ' },
    { to: '/contact', label: 'Contact' },
  ],
  legal: [
    { to: '/privacy', label: 'Privacy Policy' },
    { to: '/terms', label: 'Terms of Service' },
    { to: '/refund-policy', label: 'Refund Policy' },
    { to: '/digital-delivery', label: 'Digital Delivery' },
  ],
}
