import type { TopicSlug } from './topics'

export interface ScenarioOption { label: string; outcome: string; best?: boolean }
export interface Scenario {
  id: string
  title: string
  /** Fictional student and the moment, for the story view */
  who: string
  scene: string
  /** A short line from someone in the story (friend, message, recruiter) */
  bubble: string
  setup: string
  options: ScenarioOption[]
  takeaway: string
  topic?: TopicSlug
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'concert', title: 'The RM600 concert',
    who: 'Aina, Year 2', scene: 'Tuesday, 11:52pm · ticket queue',
    bubble: '“RM100 × 6 months only! Checkout closes in 08:00.”',
    setup: 'Your favourite artist just announced a Malaysia show. The ticket is RM600, and the site offers “RM100 × 6 months”. Your allowance is RM500 a month.',
    options: [
      { label: 'Buy it now on instalments. RM100 a month is nothing!', outcome: 'Best night ever… and then RM100 leaves your account for the next six months, even after the concert’s over. If anything unexpected happens, it gets tight fast.' },
      { label: 'Check the total cost, your other commitments and any fees first, then decide', outcome: 'Smart. You see it’s still RM600 in total, plus any fees, and you check whether six months of RM100 fits your budget alongside everything else.', best: true },
      { label: 'Borrow from three friends to pay in full', outcome: 'You’ve swapped one commitment for three awkward ones. Owing friends can cost you more than money.' },
    ],
    takeaway: 'A smaller monthly payment doesn’t make an expensive purchase automatically affordable. Look at the total and your whole budget. If it doesn’t fit, saving up first is a great option.',
    topic: 'concert-instalments',
  },
  {
    id: 'internship-fee', title: 'The “registration fee”',
    who: 'Wei Jie, Year 3', scene: 'Wednesday · WhatsApp',
    bubble: '“Bro I paid the RM150 already, just pay fast before slots full!”',
    setup: 'A friend forwards you an internship: RM2,500 a month, work from home, no interview. Your friend says: “Just pay the RM150 registration fee, I did!”',
    options: [
      { label: 'Pay it. Your friend did, so it must be fine', outcome: 'Your friend may have been scammed too. Social proof is exactly what makes these offers spread.' },
      { label: 'Ask the recruiter for their bank account so you can “check” it', outcome: 'Checking is good, but you’re still relying on details the recruiter controls.' },
      { label: 'Find the company’s official website yourself, contact them directly, and don’t pay anything yet', outcome: 'Exactly right. Independently verified contact details are the best way to find out whether the offer is real.', best: true },
    ],
    takeaway: 'Upfront fees, unrealistic promises and unverified recruiters are red flags. Verify independently. If you’ve already paid a scammer, call NSRC at 997 as soon as possible.',
    topic: 'internship-scams',
  },
  {
    id: 'split-bill', title: 'Split it equally?',
    who: 'Priya, Year 1', scene: 'Friday night · birthday dinner',
    bubble: '“Eh just split equally lah, easier!”',
    setup: 'Dinner with friends. You had a plain fried rice and an iced tea. Others had steak and desserts. Someone says: “Let’s just split equally!”',
    options: [
      { label: 'Stay quiet and pay the equal share', outcome: 'You keep the peace, but you’ve paid for other people’s desserts. Do this every week and it really adds up.' },
      { label: 'Politely suggest everyone pays for what they ordered', outcome: 'Fair and normal. Most friends won’t mind, especially if you say it early and kindly. Splitting by order is easy with most bill-splitting apps.', best: true },
      { label: 'Skip dinners with friends from now on', outcome: 'Your wallet’s safe, but you lose time with friends. You don’t have to choose between money and friendships.' },
    ],
    takeaway: 'It’s okay to talk about money with friends. Agree on how to split before ordering. Pick budget-friendly places sometimes, too.',
  },
  {
    id: 'bonus', title: 'Surprise RM300',
    who: 'Hafiz, Year 2', scene: 'Sunday · family group chat',
    bubble: '“Extra RM300 for you this month. Use it wisely ya.”',
    setup: 'Your family sends an extra RM300 this month as a surprise. Your phone screen is cracked but still works, and your emergency savings are close to zero.',
    options: [
      { label: 'New sneakers. You deserve it!', outcome: 'It feels great today. But if something urgent happens next month, you’re starting from zero again.' },
      { label: 'Put a big part in your emergency fund, and enjoy a small part guilt-free', outcome: 'Balanced. You build a safety net and still treat yourself a little. That’s a habit that lasts.', best: true },
      { label: 'Spend it all on a new phone in instalments, using the RM300 as the first payment', outcome: 'Now a one-off bonus has become a monthly commitment, and your phone still works.' },
    ],
    takeaway: 'Unexpected money is a great chance to strengthen your safety net. A plan like “save most, enjoy some” keeps it fun and responsible.',
    topic: 'emergency-funds',
  },
  {
    id: 'trial', title: 'The trial ends tomorrow',
    who: 'Mei Ling, Year 4', scene: 'Thursday · after finals',
    bubble: '“Your free trial ends tomorrow. You’ll be charged monthly from then.”',
    setup: 'You signed up for a 30-day free trial of a study app during exams. Exams are over, and the trial renews into a paid plan tomorrow.',
    options: [
      { label: 'Ignore it. You’ll cancel “later”', outcome: 'Later often becomes months of paying for an app you don’t open.' },
      { label: 'Decide now whether you’ll really use it, and cancel today if not', outcome: 'Perfect timing. You only keep what you’ll actually use, and you don’t pay for the rest.', best: true },
      { label: 'Delete the app. That cancels it, right?', outcome: 'Usually not! Deleting an app often doesn’t cancel the subscription. You need to cancel through the app store or the service itself.' },
    ],
    takeaway: 'Set a reminder when you start a trial, check the renewal date, and cancel through the proper settings.',
    topic: 'subscriptions',
  },
  {
    id: 'payment-request', title: 'The suspicious payment link',
    who: 'Arjun, Year 1', scene: 'Monday · SMS',
    bubble: '“Your parcel is held at customs. Pay RM4.50 within 2 hours: [link]”',
    setup: 'You get a message: “Your parcel is held at customs. Pay RM4.50 within 2 hours or it will be returned.” There’s a link. You are expecting a parcel.',
    options: [
      { label: 'It’s only RM4.50, just pay through the link', outcome: 'The small amount is the bait. Fake payment pages can steal your card details or banking login, and that can cost far more than RM4.50.' },
      { label: 'Don’t click. Check the parcel’s status on the courier’s official app or website yourself', outcome: 'Exactly. You check through a channel you trust, not the one the message gave you.', best: true },
      { label: 'Reply asking if it’s real', outcome: 'Replying tells scammers your number is active. A scammer will just say yes.' },
    ],
    takeaway: 'Urgency plus a link is a classic scam pattern. Go to the official app or website yourself, and never share your OTP or banking password. If you think you’ve lost money, call 997.',
    topic: 'internship-scams',
  },
]
