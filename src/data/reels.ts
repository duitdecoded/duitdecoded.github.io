import type { TopicSlug } from './topics'

/**
 * Featured Reels. Paste each Reel's Instagram URL into `url` when it's published,
 * e.g. 'https://www.instagram.com/reel/XXXXXXXXX/'. While `url` is empty, the card shows
 * "Reel link coming soon" instead of a broken link.
 */
export interface Reel { id: string; title: string; hook: string; topic: TopicSlug; url: string; featured?: boolean }

export const REELS: Reel[] = [
  { id: 'concert', title: 'The Concert Is 3 Hours. The Instalments Are 6 Months.', hook: 'Best night ever… and six monthly reminders.', topic: 'concert-instalments', url: '', featured: true },
  { id: 'internship', title: 'The Internship That Was Too Good to Be True', hook: 'They want YOU to pay THEM first?', topic: 'internship-scams', url: '', featured: true },
  { id: 'allowance-epf', title: 'Your Allowance Can Build Your Future Too', hook: 'RM20 a month, before your first salary.', topic: 'epf-i-simpan', url: '', featured: true },
  { id: 'rm20-petrol', title: 'What Does RM20 of Petrol Actually Get You?', hook: 'Same RM20, very different litres.', topic: 'budi95-petrol', url: '', featured: true },
  { id: 'credit-card', title: 'Your First Credit Card', hook: 'A credit limit is not a salary.', topic: 'credit-cards', url: '', featured: true },
  { id: 'bnpl', title: 'Small Instalments, Big Commitments', hook: 'One plan is easy. Three plans are a problem.', topic: 'buy-now-pay-later', url: '', featured: true },
  { id: 'retirement', title: 'Retirement? I’m Still in University!', hook: 'Why future you will thank you.', topic: 'epf-i-simpan', url: '' },
  { id: 'driver', title: 'Why Am I the Personal Driver of This Friend Group?', hook: 'Petrol contribution first.', topic: 'budi95-petrol', url: '' },
  { id: 'subscription-trap', title: 'The Subscription Trap', hook: 'Small charges, big yearly total.', topic: 'subscriptions', url: '' },
  { id: 'free-trial', title: 'The Free Trial Trap', hook: 'Free… until it renews.', topic: 'subscriptions', url: '' },
  { id: 'emergency-fund', title: 'Your Emergency Fund', hook: 'For when life doesn’t check your balance.', topic: 'emergency-funds', url: '' },
]
