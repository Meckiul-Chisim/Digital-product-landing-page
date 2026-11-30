// FAQ content. Every answer restates what the products and checkout actually do. Edit here to change the FAQ page.
export interface FaqGroup { title: string; items: { q: string; a: string }[] }

export const faqGroups: FaqGroup[] = [
  { title: 'Delivery and files', items: [
    { q: 'How do I receive my files?', a: 'Checkout and delivery are handled by Peerseek. After a successful purchase, follow the download instructions shown on your order page.' },
    { q: 'What format are the products in?', a: 'All products are PDF files with A4 pages. They open on a phone, tablet or computer, and the contents pages link to each section.' },
    { q: 'Is anything shipped to me?', a: 'No. GAIN SMART products are digital downloads only.' },
    { q: 'Can I print the trackers?', a: 'Yes. The planner, tracker and workbook are designed to be filled in on paper, and you can also read them on screen. The Workout Tracker suggests printing only the program you choose.' },
  ] },
  { title: 'Using the products', items: [
    { q: 'Which product should I start with?', a: 'The Beginner\'s Guide explains the ideas and includes 13 printable worksheets. The Nutrition Planner and the 12-Week Workbook refer to the guide\'s chapters and system, so if you are new, start with the guide or choose the complete bundle. The Workout Tracker has its own start-here page and works for logging sessions on its own.' },
    { q: 'Which program in the Workout Tracker should I choose?', a: 'Program A (3-day full body) is the recommended starting point for most beginners. Program B (4-day upper/lower) suits people who have trained consistently for several weeks and can reliably attend four days.' },
    { q: 'Who are the products for?', a: 'Healthy adults aged 18 and over who are new to strength training. They are not intended for children or teenagers.' },
    { q: 'Do the products guarantee muscle gain or weight gain?', a: 'No. They are educational and planning resources. Individual results vary, and they do not replace advice from a doctor or qualified dietitian.' },
  ] },
  { title: 'Purchasing', items: [
    { q: 'Can I buy products individually?', a: 'Yes. Each product has its own page, price and checkout, and you never have to buy the bundle.' },
    { q: 'What does the complete bundle include?', a: 'All four products: the Beginner\'s Guide, the Nutrition Planner, the Workout Tracker and the 12-Week Progress Workbook. The Shop page compares the bundle price with buying them separately.' },
    { q: 'How is payment handled?', a: 'Payment happens on the Peerseek checkout page. This website never asks for or stores card details.' },
    { q: 'What about refunds?', a: 'Refund terms are on the Refund Policy page. If you have a problem with a purchase or a download, use the Contact page.' },
  ] },
]
export const allFaqs = faqGroups.flatMap((g) => g.items)
