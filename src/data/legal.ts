import { site } from '../config/site'

// Placeholder legal text. [[...]] marks what the owner must supply. Have a qualified professional review before launch.
export interface LegalDoc { path: string; title: string; updated: string; sections: { h: string; p: string[] }[] }

export const legalDocs: LegalDoc[] = [
  { path: '/privacy', title: 'Privacy Policy', updated: '[[Date]]', sections: [
    { h: 'Who we are', p: ['This site is operated by [[Publisher name]]. Contact: ' + site.contactEmail + '.'] },
    { h: 'What we collect', p: ['This site does not take payments or create accounts. Checkout is handled by a third-party provider, which has its own privacy policy.', '[[Describe any analytics, cookies or contact-form data actually in use. Remove this line if none.]]'] },
    { h: 'Your rights', p: ['[[State the rights and request process that apply in your jurisdiction.]]'] },
  ] },
  { path: '/terms', title: 'Terms of Service', updated: '[[Date]]', sections: [
    { h: 'Use of this site', p: ['By using this site you agree to these terms. Content is provided for information and education only.'] },
    { h: 'Digital products', p: ['Products are licensed for personal use only. Do not resell or redistribute them. [[Add licence details.]]'] },
    { h: 'No guarantees', p: ['Product pages describe contents, not outcomes. Results vary and are not guaranteed.'] },
    { h: 'Governing law', p: ['[[Governing law and jurisdiction.]]'] },
  ] },
  { path: '/refund-policy', title: 'Refund Policy', updated: '[[Date]]', sections: [
    { h: 'Digital goods', p: ['[[State whether refunds are offered for digital products, the time window and how to request one.]]'] },
    { h: 'Payments', p: ['Payments are processed by the checkout provider named on each product page; refunds may also be subject to its policy.'] },
  ] },
  { path: '/digital-delivery', title: 'Digital Delivery', updated: '[[Date]]', sections: [
    { h: 'How it works', p: ['After purchase, the checkout provider shows your order page with download instructions. Nothing is shipped.'] },
    { h: 'Not received your files?', p: ['Contact ' + site.contactEmail + ' with your order details. [[State typical response time.]]'] },
  ] },
]
