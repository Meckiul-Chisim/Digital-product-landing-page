import type { Product } from '../types'

// Facts below come from the finished GAIN SMART files. No testimonials, ratings, customer counts or guarantees.
const product: Product = {
  id: 'gain-smart',
  slug: 'gain-smart',
  name: 'GAIN SMART',
  category: 'fitness-nutrition',
  type: 'guide-bundle',
  badge: 'First release',
  shortDescription: 'A four-part beginner toolkit for learning, planning and tracking muscle gain on a budget.',
  description: [
    'GAIN SMART brings learning, planning and tracking into one downloadable bundle for adults who are starting out with strength training and want a clearer structure.',
    'Start with the 103-page guide, shape your week with the nutrition planner, log sessions in the workout tracker and review your progress across 12 weeks.',
  ],
  heroHeadline: 'Build your routine. Gain with a plan.',
  heroSubheadline: 'A practical, affordable starting point for adults who want to understand nutrition, organise their workouts and track their progress.',
  price: 399,
  currency: 'INR',
  // Direct payment page (Buy goes straight to checkout). Confirm the live price before launch.
  paymentUrl: 'https://peerseek.io/meckiul_chisim/products/Mlmtkn/payment',
  paymentNote: 'Checkout and delivery are handled by Peerseek.',
  bundleIncludes: ['gain-smart-guide', 'gain-smart-nutrition-planner', 'gain-smart-workout-tracker', 'gain-smart-12-week-workbook'],
  status: 'published',
  contents: [
    { productSlug: 'gain-smart-guide', title: "Beginner's Guide to Affordable Muscle Gain", description: 'Fundamentals, budget-friendly food choices, illustrative meal plans and a structured 12-week approach.', detail: '103 pages' },
    { productSlug: 'gain-smart-nutrition-planner', title: 'Nutrition Planner', description: 'Calorie and protein worksheets, daily logs, weekly meal planners and grocery lists.', detail: '47 pages · 14 daily logs · 12 weekly planners',
      image: { src: '/products/gain-smart-nutrition-planner/cover.webp', alt: 'GAIN SMART Nutrition Planner cover', width: 720, height: 1019 } },
    { productSlug: 'gain-smart-workout-tracker', title: 'Workout Tracker', description: 'Weekly logs for a 3-day full-body routine (Program A) and a 4-day upper/lower routine (Program B).', detail: '32 pages · 12 weekly logs per program',
      image: { src: '/products/gain-smart-workout-tracker/cover.webp', alt: 'GAIN SMART Workout Tracker cover', width: 720, height: 1019 } },
    { productSlug: 'gain-smart-12-week-workbook', title: '12-Week Progress Workbook', description: 'Weekly planning, habit and sleep tracking, progress reviews and reflection pages.', detail: '29 pages',
      image: { src: '/products/gain-smart-12-week-workbook/cover.webp', alt: 'GAIN SMART 12-Week Progress Workbook cover', width: 720, height: 1019 } },
  ],
  benefits: [
    { title: 'Understand the basics', description: 'Learn the foundations of nutrition and beginner training in plain language.' },
    { title: 'Make a realistic plan', description: 'Organise meals and workouts around your budget and schedule.' },
    { title: 'Review and adjust', description: 'Track what you actually do and make thoughtful changes over 12 weeks.' },
  ],
  previews: [
    { src: '/products/gain-smart-12-week-workbook/week-1.webp', alt: 'Workbook page: Week 1, Foundation phase', caption: '12-Week Workbook: Week 1', width: 720, height: 1019 },
    { src: '/products/gain-smart-nutrition-planner/calorie-worksheet.webp', alt: 'Nutrition Planner page: My Calorie and Protein Estimate', caption: 'Nutrition Planner: calorie and protein worksheet', width: 720, height: 1019 },
    { src: '/products/gain-smart-workout-tracker/program-a-week-1.webp', alt: 'Workout Tracker page: Program A, Week 1 weekly workout log', caption: 'Workout Tracker: Program A, Week 1', width: 720, height: 1019 },
    { src: '/products/gain-smart-guide/chapter-1.webp', alt: 'Guide page: Chapter 1, Why Building Muscle Can Feel Difficult', caption: 'Guide: Chapter 1', width: 402, height: 540 },
  ],
  features: ['Four PDF resources', 'Beginner-friendly structure', 'Affordable food planning', 'Printable trackers', 'One-time payment', 'No physical shipping'],
  audience: {
    forWho: ['Adults new to strength training', 'People who want a simple, structured routine', 'Anyone planning food on a budget'],
    notForWho: ['Anyone under 18', 'People who need personalised medical or dietary advice'],
  },
  delivery: {
    format: 'Digital download (PDF)',
    steps: ['Buy through the checkout link.', 'Follow the download instructions on your order page.', 'Open the four PDFs on any device, or print the trackers.'],
  },
  notices: ['Educational content only. Not medical or individualised nutrition advice. Results vary and are not guaranteed.'],
  faq: [
    { q: 'What exactly will I receive?', a: 'Four PDFs: the 103-page beginner guide, a nutrition planner, a workout tracker and a 12-week progress workbook.' },
    { q: 'Is this a physical product?', a: 'No. It is a digital product and nothing is shipped.' },
    { q: 'Is it suitable for beginners?', a: 'It is designed as a beginner-friendly educational toolkit for adults who want to learn the basics and organise their own tracking.' },
    { q: 'How do I receive the files?', a: 'Payment and delivery are handled by the checkout provider. After a successful purchase, follow the download instructions on your order page.' },
    { q: 'Does it guarantee muscle or weight gain?', a: 'No. Individual results vary. It provides educational information and planning resources and does not replace advice from a qualified health professional.' },
  ],
  seo: {
    title: 'GAIN SMART: Beginner Muscle Gain Guide & Planner Bundle',
    description: 'A four-part digital toolkit: 103-page beginner guide, nutrition planner, workout tracker and 12-week workbook.',
    ogImage: '/products/gain-smart/og.jpg',
    keywords: ['muscle gain guide', 'beginner workout tracker', 'nutrition planner'],
  },
  createdAt: '2026-11-01',
}
export default product
