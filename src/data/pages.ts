import { allFaqs } from './faq'

// Static page metadata, shared by the pages and the prerender script.
export const staticPages = [
  { path: '/', title: 'GAIN SMART', description: 'Practical, affordable and structured digital resources for beginners approaching muscle gain: guide, nutrition planner, workout tracker and 12-week workbook.' },
  { path: '/products', title: 'Search all products', description: 'Search, filter and sort every GAIN SMART product.' },
  { path: '/categories', title: 'Categories', description: 'Browse digital products by category.' },
  { path: '/about', title: 'About', description: 'What GAIN SMART is, who it is for and the approach behind its guide, planner, tracker and workbook.' },
  { path: '/contact', title: 'Contact', description: 'How to reach GAIN SMART about a product or a download.' },
  { path: '/privacy', title: 'Privacy Policy', description: 'How information is handled on this site.' },
  { path: '/terms', title: 'Terms of Service', description: 'Terms for using this site and its digital products.' },
  { path: '/refund-policy', title: 'Refund Policy', description: 'Refund terms for digital products.' },
  { path: '/digital-delivery', title: 'Digital Delivery', description: 'How digital products are delivered after purchase.' },
  { path: '/shop', title: 'Shop', description: 'Buy the GAIN SMART guide, nutrition planner, workout tracker or 12-week workbook individually, or take the complete bundle.' },
  { path: '/faq', title: 'FAQ', description: 'Answers about GAIN SMART digital delivery, file formats, how to use each product and how purchasing works.',
    jsonLd: [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: allFaqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] },
]
