import type { Product } from '../types'

// Individual product from the GAIN SMART bundle. Facts come from the finished PDF (32 pages).
// Price set by the owner. paymentUrl is a configuration placeholder: add this product's own Peerseek checkout URL.
// Until then the Buy button shows "Unavailable" (no link is invented).
const product: Product = {
  id: 'gain-smart-workout-tracker',
  slug: 'gain-smart-workout-tracker',
  name: 'GAIN SMART Workout Tracker',
  category: 'fitness-nutrition',
  type: 'resource',
  theme: 'fitness',
  badge: 'Printable PDF',
  shortDescription: 'A 32-page tracker with 12 weekly logs for a 3-day full-body program and 12 for a 4-day upper/lower program.',
  description: ['Printable workout logs for two beginner programs: Program A, a 3-day full-body routine, and Program B, a 4-day upper/lower routine.', 'Write down the weight and reps for every set and use double progression to decide when to add weight.'],
  heroHeadline: 'Write down what you lifted. Progress from there.',
  heroSubheadline: 'Twelve weekly logs for each of two beginner programs, plus a body-weight tracker and progression pages.',
  paymentNote: 'Checkout is handled by the payment provider named on the purchase page.',
  price: 79,
  currency: 'INR',
  // paymentUrl: 'https://peerseek.io/...',  // TODO: add checkout URL
  featured: true,
  sortOrder: 3,
  status: 'published',
  related: ['gain-smart-guide', 'gain-smart-nutrition-planner', 'gain-smart-12-week-workbook'],
  cover: { src: '/products/gain-smart-workout-tracker/cover.webp', alt: 'GAIN SMART Workout Tracker cover', width: 720, height: 1019 },
  contents: [
    { title: 'Start here', description: 'How to use the tracker, which program to choose, rules for both programs and a short guide to progression.', detail: 'pp. 3-4' },
    { title: 'Body-weight tracker', description: 'A place to record your weekly average body weight.', detail: 'p. 5' },
    { title: 'Program A: 3-day full body', description: 'Twelve weekly workout logs. The recommended starting point for most beginners.', detail: '12 weeks · pp. 6-17' },
    { title: 'Program B: 4-day upper/lower', description: 'Twelve weekly workout logs for people who train consistently and can attend four days.', detail: '12 weeks · pp. 18-29' },
    { title: 'Progression and notes', description: 'Progression pages for each program and a notes page.', detail: 'pp. 30-32' },
  ],
  benefits: [
    { title: 'Pick a program', description: 'A clear guide to choosing between the 3-day and 4-day program.' },
    { title: 'Log every set', description: 'Weight, reps and notes for each exercise, each week.' },
    { title: 'Progress with a rule', description: 'Double progression: add weight once you reach the top of the rep range on every set.' },
  ],
  features: ['32 pages', 'Program A: 12 weekly logs', 'Program B: 12 weekly logs', 'Body-weight tracker', 'Printable or on-screen', 'Bookmarked, clickable contents'],
  audience: {
    forWho: ['Healthy adults following the GAIN SMART approach', 'Anyone who prefers to plan and track on paper or on screen'],
    notForWho: ['Anyone under 18', 'People who need individual medical or dietary advice'],
  },
  delivery: { format: 'Digital download (PDF)', steps: ['Buy through the checkout link.', 'Follow the download instructions on your order page.', 'Open the PDF on any device, or print the pages you need.'] },
  previews: [
    { src: '/products/gain-smart-workout-tracker/cover.webp', alt: 'Workout Tracker cover', caption: 'Cover', width: 720, height: 1019 },
    { src: '/products/gain-smart-workout-tracker/start-here.webp', alt: 'Workout Tracker page: Start Here', caption: 'Start here', width: 720, height: 1019 },
    { src: '/products/gain-smart-workout-tracker/program-a-week-1.webp', alt: 'Workout Tracker page: Program A, Week 1 weekly workout log', caption: 'Program A, Week 1', width: 720, height: 1019 },
    { src: '/products/gain-smart-workout-tracker/program-b-week-1.webp', alt: 'Workout Tracker page: Program B, Week 1 weekly workout log', caption: 'Program B, Week 1', width: 720, height: 1019 },
  ],
  notices: ['Educational content only. Not medical advice or an individualised plan. For healthy adults aged 18 and over. Results vary and are not guaranteed.'],
  faq: [
    { q: 'What exactly will I receive?', a: 'One PDF, the 32-page GAIN SMART Workout Tracker.' },
    { q: 'Does it teach the exercises?', a: 'The tracker is a log. Detailed technique for each exercise is in Chapter 11 of the GAIN SMART guide, and if you are unsure about technique you should ask a qualified trainer.' },
    { q: 'Is this part of the GAIN SMART bundle?', a: 'Yes. The GAIN SMART bundle includes this file together with the guide and the other two companion files. This product is this file alone.' },
    { q: 'Which program should I choose?', a: 'The tracker recommends Program A (3-day full body) for most beginners, and Program B (4-day upper/lower) once you have trained consistently for several weeks.' },
  ],
  seo: { title: 'GAIN SMART Workout Tracker: 3-Day and 4-Day Beginner Logs', description: 'A 32-page printable workout tracker with 12 weekly logs for a 3-day full-body and a 4-day upper/lower program.', ogImage: '/products/gain-smart-workout-tracker/og.jpg', keywords: ['workout tracker', 'workout log', 'beginner gym program'] },
  createdAt: '2026-11-30',
}
export default product
