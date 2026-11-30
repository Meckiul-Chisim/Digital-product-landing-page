import type { Product } from '../types'

// Individual product from the GAIN SMART bundle. Facts come from the finished PDF (47 pages).
// Price set by the owner. paymentUrl is a configuration placeholder: add this product's own Peerseek checkout URL.
// Until then the Buy button shows "Unavailable" (no link is invented).
const product: Product = {
  id: 'gain-smart-nutrition-planner',
  slug: 'gain-smart-nutrition-planner',
  name: 'GAIN SMART Nutrition Planner',
  category: 'fitness-nutrition',
  type: 'resource',
  theme: 'fitness',
  badge: 'Printable PDF',
  shortDescription: 'A 47-page planner for calorie and protein estimates, sample meal plans, 14 daily logs and 12 weeks of meal planners and grocery lists.',
  description: ['A printable planner for working out a starting calorie and protein target, logging what you eat and planning each week of meals.', 'It uses a two-week tracking method to find your maintenance, then a modest surplus that you adjust using your own weekly average weight.'],
  heroHeadline: 'Plan what you eat, then track it.',
  heroSubheadline: 'Calorie and protein planning, meal planners and grocery lists in one 47-page PDF.',
  paymentNote: 'Checkout is handled by the payment provider named on the purchase page.',
  price: 149,
  currency: 'INR',
  // paymentUrl: 'https://peerseek.io/...',  // TODO: add checkout URL
  featured: true,
  sortOrder: 2,
  status: 'published',
  related: ['gain-smart-guide', 'gain-smart-workout-tracker', 'gain-smart-12-week-workbook'],
  cover: { src: '/products/gain-smart-nutrition-planner/cover.webp', alt: 'GAIN SMART Nutrition Planner cover', width: 720, height: 1019 },
  contents: [
    { title: 'Calorie and protein estimate', description: 'A worksheet that estimates resting needs, finds maintenance by tracking for two weeks, and sets a modest starting surplus and a protein range.', detail: 'Planner 1 · p. 4' },
    { title: 'Sample meal plans', description: 'Illustrative example plans plus a protein reference page.', detail: 'pp. 5-9' },
    { title: 'Daily nutrition logs', description: 'Fourteen daily logs for foods, amounts, energy and protein.', detail: '14 logs · pp. 10-23' },
    { title: 'Weekly meal planners', description: 'One planner for each of the 12 weeks.', detail: '12 planners · pp. 24-46' },
    { title: 'Weekly grocery lists', description: 'A matching grocery list for each of the 12 weeks.', detail: '12 lists · pp. 25-47' },
  ],
  benefits: [
    { title: 'Find your starting numbers', description: 'Work from your own tracked weight, not a formula alone.' },
    { title: 'Plan the week', description: 'A meal planner and grocery list for every week of the 12-week system.' },
    { title: 'Review and adjust', description: 'A review table for changing your target in small steps.' },
  ],
  features: ['47 pages', '14 daily nutrition logs', '12 weekly meal planners', '12 weekly grocery lists', 'Printable or on-screen', 'Bookmarked, clickable contents'],
  audience: {
    forWho: ['Healthy adults following the GAIN SMART approach', 'Anyone who prefers to plan and track on paper or on screen'],
    notForWho: ['Anyone under 18', 'People who need individual medical or dietary advice'],
  },
  delivery: { format: 'Digital download (PDF)', steps: ['Buy through the checkout link.', 'Follow the download instructions on your order page.', 'Open the PDF on any device, or print the pages you need.'] },
  previews: [
    { src: '/products/gain-smart-nutrition-planner/cover.webp', alt: 'Nutrition Planner cover', caption: 'Cover', width: 720, height: 1019 },
    { src: '/products/gain-smart-nutrition-planner/calorie-worksheet.webp', alt: 'Nutrition Planner page: My Calorie and Protein Estimate', caption: 'Calorie and protein worksheet', width: 720, height: 1019 },
    { src: '/products/gain-smart-nutrition-planner/daily-log.webp', alt: 'Nutrition Planner page: Daily Nutrition Log', caption: 'Daily nutrition log', width: 720, height: 1019 },
    { src: '/products/gain-smart-nutrition-planner/weekly-planner.webp', alt: 'Nutrition Planner page: Weekly Meal Planner', caption: 'Weekly meal planner', width: 720, height: 1019 },
  ],
  notices: ['Educational content only. Not medical advice or an individualised plan. For healthy adults aged 18 and over. Results vary and are not guaranteed.'],
  faq: [
    { q: 'What exactly will I receive?', a: 'One PDF, the 47-page GAIN SMART Nutrition Planner.' },
    { q: 'Do I need the guide?', a: 'The planner works as a standalone set of worksheets and logs. The explanations behind the numbers are in Chapters 4 and 5 of the GAIN SMART guide.' },
    { q: 'Is this part of the GAIN SMART bundle?', a: 'Yes. The GAIN SMART bundle includes this file together with the guide and the other two companion files. This product is this file alone.' },
    { q: 'Are the sample meal plans personalised?', a: 'No. They are illustrative examples, not individual plans. Needs differ between people.' },
  ],
  seo: { title: 'GAIN SMART Nutrition Planner: Calorie, Protein and Meal Planner', description: 'A 47-page printable planner: calorie and protein worksheet, 14 daily logs, 12 weekly meal planners and grocery lists.', ogImage: '/products/gain-smart-nutrition-planner/og.jpg', keywords: ['nutrition planner', 'meal planner', 'protein tracker', 'grocery list'] },
  createdAt: '2026-11-30',
}
export default product
