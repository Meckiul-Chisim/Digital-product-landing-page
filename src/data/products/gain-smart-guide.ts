import type { Product } from '../types'

// Individual product: the GAIN SMART guide on its own. Facts come from the finished 103-page guide.
// Price set by the owner. paymentUrl is a configuration placeholder: add this product's own Peerseek checkout URL.
// Until then the Buy button shows "Unavailable" (no link is invented).
const product: Product = {
  id: 'gain-smart-guide',
  slug: 'gain-smart-guide',
  name: "GAIN SMART: The Beginner's Guide to Affordable Muscle Gain",
  category: 'fitness-nutrition',
  type: 'ebook',
  theme: 'fitness',
  badge: 'Guide',
  coverTitle: 'GAIN SMART',
  coverSubtitle: "The Beginner's Guide to Affordable Muscle Gain",
  shortDescription: 'A 103-page beginner guide to nutrition, training, recovery and a structured 12-week system.',
  description: [
    'A 103-page guide for healthy adults who are new to strength training and want to understand how muscle gain works, how to eat for it on a budget, and how to train with a simple plan.',
    'It explains each idea in plain language, then turns it into a 12-week implementation system with 13 printable worksheets.',
  ],
  heroHeadline: 'Understand it. Plan it. Do it for 12 weeks.',
  heroSubheadline: 'The full GAIN SMART guide: fundamentals, affordable Indian food choices, beginner training and a 12-week system.',
  paymentNote: 'Checkout is handled by the payment provider named on the purchase page.',
  price: 199,
  currency: 'INR',
  // paymentUrl: 'https://peerseek.io/...',  // TODO: add checkout URL
  featured: true,
  sortOrder: 1,
  status: 'published',
  related: ['gain-smart-nutrition-planner', 'gain-smart-workout-tracker', 'gain-smart-12-week-workbook'],
  contents: [
    { title: 'Part 1: Understanding Muscle Growth', description: 'Why building muscle can feel difficult, understanding your starting point, and how muscle growth actually works.', detail: 'Chapters 1-3 · pp. 8-19' },
    { title: 'Part 2: Nutrition for Affordable Muscle Gain', description: 'Calories explained simply, protein, affordable Indian foods, building a daily meal plan and common nutrition mistakes.', detail: 'Chapters 4-8 · pp. 20-41' },
    { title: 'Part 3: Beginner Strength Training', description: 'Understanding the gym, the beginner workout system, an exercise library and progressive overload.', detail: 'Chapters 9-12 · pp. 42-63' },
    { title: 'Part 4: Recovery and Consistency', description: 'Recovery, sleep and rest, staying consistent, and common beginner mistakes and fitness myths.', detail: 'Chapters 13-15 · pp. 64-73' },
    { title: 'Part 5: The 12-Week Implementation System', description: 'A structured plan that puts the chapters into practice week by week.', detail: 'pp. 74-81' },
    { title: 'Part 6: Trackers and Worksheets', description: 'Thirteen printable worksheets for planning, logging and reviewing.', detail: 'pp. 82-95' },
    { title: 'Part 7: Resources', description: 'Additional resources, glossary, FAQ and references.', detail: 'pp. 96-103' },
  ],
  benefits: [
    { title: 'Learn the fundamentals', description: 'Understand training, food and recovery in plain language, with no jargon left unexplained.' },
    { title: 'Eat on a budget', description: 'A chapter on affordable Indian foods and a method for building a daily meal plan.' },
    { title: 'Follow a simple plan', description: 'A beginner workout system, an exercise library and a 12-week implementation system.' },
  ],
  features: ['103 pages', '15 chapters in 7 parts', '13 printable worksheets', 'Glossary, FAQ and references', 'Bookmarked PDF', 'No physical shipping'],
  audience: {
    forWho: ['Healthy adults new to strength training', 'People who want to understand the reasons behind a plan', 'Anyone planning food on a budget'],
    notForWho: ['Anyone under 18', 'People who need individual medical or dietary advice'],
  },
  delivery: { format: 'Digital download (PDF)', steps: ['Buy through the checkout link.', 'Follow the download instructions on your order page.', 'Open the PDF on any device, or print the worksheets.'] },
  previews: [
    { src: '/products/gain-smart-guide/chapter-1.webp', alt: 'Guide page: Chapter 1, Why Building Muscle Can Feel Difficult', caption: 'Chapter 1', width: 402, height: 540 },
  ],
  notices: ['Educational content only. Not medical advice or an individualised plan. For healthy adults aged 18 and over. Results vary and are not guaranteed. Example people in the guide are hypothetical and sample meal plans are illustrative.'],
  faq: [
    { q: 'What exactly will I receive?', a: 'One PDF: the 103-page GAIN SMART guide, including 13 printable worksheets.' },
    { q: 'Is this the same as the GAIN SMART bundle?', a: 'The bundle includes this guide plus the Nutrition Planner, Workout Tracker and 12-Week Progress Workbook. This product is the guide alone.' },
    { q: 'Is it suitable for beginners?', a: 'Yes. It is written for healthy adults who are new to strength training.' },
    { q: 'Does it guarantee muscle or weight gain?', a: 'No. Individual results vary. It is educational and does not replace advice from a qualified health professional.' },
  ],
  seo: {
    title: "GAIN SMART Guide: The Beginner's Guide to Affordable Muscle Gain",
    description: 'A 103-page beginner guide to nutrition, strength training, recovery and a 12-week system, with 13 printable worksheets.',
    ogImage: '/products/gain-smart-guide/og.jpg',
    keywords: ['beginner muscle gain guide', 'affordable muscle gain', 'Indian foods for muscle gain'],
  },
  createdAt: '2026-11-30',
}
export default product
