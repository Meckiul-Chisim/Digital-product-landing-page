import type { Product } from '../types'

// Individual product from the GAIN SMART bundle. Facts come from the finished PDF (29 pages).
// Price and checkout link set by the owner.
const product: Product = {
  id: 'gain-smart-12-week-workbook',
  slug: 'gain-smart-12-week-workbook',
  name: 'GAIN SMART 12-Week Progress Workbook',
  category: 'fitness-nutrition',
  type: 'resource',
  theme: 'fitness',
  badge: 'Printable PDF',
  shortDescription: 'A 29-page workbook with one page per week, habit and sleep trackers, a body-weight tracker and progress reviews.',
  description: ['A printable workbook that turns the 12-week system into one page per week: a training and nutrition focus, a habit challenge, a measurement and review questions.', 'It also includes a starting-point assessment, a goal-setting sheet, habit and sleep trackers and reviews at weeks 4, 8 and 12.'],
  heroHeadline: 'Make your next 12 weeks more organised.',
  heroSubheadline: 'A starting-point assessment, goal-setting, 12 weekly planning pages, habit and sleep trackers and body-weight tracking. A structured process, not a promise of results.',
  paymentNote: 'Checkout is handled by the payment provider named on the purchase page.',
  price: 99,
  currency: 'INR',
  // Direct Peerseek payment page (not the showcase page), supplied by the owner. Do not edit by hand-guessing.
  paymentUrl: 'https://peerseek.io/meckiul_chisim/products/0tp5yg/payment',
  featured: true,
  sortOrder: 4,
  status: 'published',
  related: ['gain-smart-guide', 'gain-smart-nutrition-planner', 'gain-smart-workout-tracker'],
  cover: { src: '/products/gain-smart-12-week-workbook/cover.webp', alt: 'GAIN SMART 12-Week Progress Workbook cover', width: 720, height: 1019 },
  contents: [
    { title: 'Start here, assessment and goals', description: 'How to use the workbook, a starting-point assessment and a goal-setting sheet.', detail: 'pp. 3-5' },
    { title: 'Weekly pages', description: 'One page for each of the 12 weeks across three phases: Foundation (weeks 1-4), Consistency (5-8) and Progress (9-12).', detail: '12 pages · pp. 6-17' },
    { title: 'Habit trackers', description: 'Daily habit tracking sheets.', detail: 'pp. 18-20' },
    { title: 'Sleep trackers', description: 'Daily sleep tracking sheets.', detail: 'pp. 21-26' },
    { title: 'Body-weight tracker, reviews and reflection', description: 'A body-weight tracker, a 12-week progress review and a final reflection.', detail: 'pp. 27-29' },
  ],
  benefits: [
    { title: 'Stay on track', description: 'A weekly checklist and habit challenge keep each week specific.' },
    { title: 'Notice patterns', description: 'Habit, sleep and body-weight trackers show trends over weeks, not days.' },
    { title: 'Review honestly', description: 'Progress reviews and a final reflection help you adjust sensibly.' },
  ],
  features: ['29 pages', '12 weekly pages in 3 phases', 'Habit and sleep trackers', 'Body-weight tracker', 'Printable or on-screen', 'Bookmarked, clickable contents'],
  audience: {
    forWho: ['Healthy adults following the GAIN SMART approach', 'Anyone who prefers to plan and track on paper or on screen'],
    notForWho: ['Anyone under 18', 'People who need individual medical or dietary advice'],
  },
  delivery: { format: 'Digital download (PDF)', steps: ['Buy through the checkout link.', 'Follow the download instructions on your order page.', 'Open the PDF on any device, or print the pages you need.'] },
  previews: [
    { src: '/products/gain-smart-12-week-workbook/cover.webp', alt: '12-Week Progress Workbook cover', caption: 'Cover', width: 720, height: 1019 },
    { src: '/products/gain-smart-12-week-workbook/assessment.webp', alt: 'Workbook page: Starting-Point Assessment', caption: 'Starting-point assessment', width: 720, height: 1019 },
    { src: '/products/gain-smart-12-week-workbook/week-1.webp', alt: 'Workbook page: Week 1, Foundation phase', caption: 'Week 1', width: 720, height: 1019 },
    { src: '/products/gain-smart-12-week-workbook/habit-tracker.webp', alt: 'Workbook page: Habit Tracker', caption: 'Habit tracker', width: 720, height: 1019 },
  ],
  notices: ['Educational content only. Not medical advice or an individualised plan. For healthy adults aged 18 and over. Results vary and are not guaranteed.'],
  faq: [
    { q: 'What exactly will I receive?', a: 'One PDF, the 29-page GAIN SMART 12-Week Progress Workbook.' },
    { q: 'Which program does it follow?', a: 'It is designed to be used with the program you choose in the GAIN SMART guide.' },
    { q: 'Is this part of the GAIN SMART bundle?', a: 'Yes. The GAIN SMART bundle includes this file together with the guide and the other two companion files. This product is this file alone.' },
    { q: 'Does it promise results?', a: 'No. The workbook is a structured process for tracking your own habits and progress. It does not promise a particular physical result.' },
  ],
  seo: { title: 'GAIN SMART 12-Week Progress Workbook: Weekly Habit and Progress Tracker', description: 'A 29-page printable workbook with 12 weekly pages, habit and sleep trackers, a body-weight tracker and progress reviews.', ogImage: '/products/gain-smart-12-week-workbook/og.jpg', keywords: ['12 week workbook', 'habit tracker', 'sleep tracker', 'progress tracker'] },
  createdAt: '2026-11-30',
}
export default product
