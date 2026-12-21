import type { TopicSlug } from './topics'

export interface Step { id: string; label: string; tip?: string; link?: { to: string; label: string } }
export interface Challenge {
  id: string; title: string; hook: string; time: string; badge: string
  /** 'spend' adds a spending log; 'scam' adds the message game; 'checklist' is steps only. */
  kind: 'checklist' | 'spend' | 'scam'
  steps: Step[]
  why: string
  /** Keeps the challenge realistic and safe. */
  fair: string
  topic: TopicSlug
}

export const CHALLENGES: Challenge[] = [
  {
    id: 'no-spend-weekend', title: 'No-Spend Weekend', hook: 'Two days. Zero optional spending. Still a good time.', time: 'One weekend', badge: 'Weekend Zero', kind: 'checklist',
    steps: [
      { id: 'plan', label: 'Friday: pick two free plans', tip: 'Campus futsal, a hike, movie night at home, a potluck with what everyone already has.' },
      { id: 'prep', label: 'Friday: sort out food you already have or planned for', tip: 'Groceries bought beforehand don’t break the challenge.' },
      { id: 'sat', label: 'Saturday: no optional spending', tip: 'Tempted? Write it down instead of buying it.' },
      { id: 'sun', label: 'Sunday: no optional spending' },
      { id: 'review', label: 'Sunday night: look at your list', tip: 'Which of those things do you still want? That’s your answer.' },
    ],
    why: 'A short pause shows which spending is a habit and which is something you really want.',
    fair: 'Meals, transport, medicine and anything urgent never count. Please don’t skip meals for a challenge.', topic: 'social-spending',
  },
  {
    id: 'rm50', title: 'RM50 Challenge', hook: 'One week of “fun money”, capped at RM50.', time: '7 days', badge: 'Fifty Finisher', kind: 'spend',
    steps: [
      { id: 'define', label: 'Decide what counts as fun money for you', tip: 'Usually: bubble tea, cafés, snacks, games, shopping, outings.' },
      { id: 'mid', label: 'Day 3 or 4: check your log', tip: 'More than half gone? Pick what matters most for the rest of the week.' },
      { id: 'end', label: 'Day 7: finish your log and look back', tip: 'Going over still counts as finishing. The log is the useful part.' },
    ],
    why: 'Setting a limit first makes each small purchase a choice instead of a surprise.',
    fair: 'Only optional spending counts. Food you need, transport and study costs stay outside the RM50. If RM50 is too much or too little for you, the habit matters more than the number.', topic: 'social-spending',
  },
  {
    id: 'spot-the-scam', title: 'Spot the Scam', hook: 'Six messages. Which ones have red flags?', time: '3 minutes', badge: 'Scam Spotter', kind: 'scam', steps: [],
    why: 'Scams work by rushing you. Practising when you’re calm makes the red flags easier to see when you’re not.',
    fair: 'These messages are made up for practice. Real scams change all the time, so when in doubt, check through an official channel you find yourself.', topic: 'internship-scams',
  },
  {
    id: 'subscription-audit', title: 'Subscription Audit', hook: 'Find the RM15s you forgot about.', time: '20 minutes', badge: 'Audit Complete', kind: 'checklist',
    steps: [
      { id: 'store', label: 'Check subscriptions in your phone’s app store account' },
      { id: 'bank', label: 'Scan last month’s card or e-wallet history for repeat charges', tip: 'Look inside your own banking app. Never through a link someone sent you.' },
      { id: 'total', label: 'Add up the yearly total', link: { to: '/tools#subscriptions', label: 'Open the calculator' } },
      { id: 'used', label: 'Mark each one: used this month, or not' },
      { id: 'decide', label: 'Keep, share, downgrade or cancel', tip: 'Keeping one you love is a fine result. It’s about choosing it on purpose.' },
      { id: 'remind', label: 'Set reminders for any free trial that renews' },
    ],
    why: 'Automatic payments are easy to stop noticing. A yearly total makes them visible again.',
    fair: 'Before you cancel, check for shared plans, notice periods and files you need to download.', topic: 'subscriptions',
  },
  {
    id: 'emergency-starter', title: 'Emergency Fund Starter', hook: 'Five small deposits. One less thing to panic about.', time: '5 weeks', badge: 'Umbrella Up', kind: 'checklist',
    steps: [
      { id: 'place', label: 'Choose where to keep it', tip: 'Somewhere you can reach quickly but don’t see every day.' },
      { id: 'amount', label: 'Pick a weekly amount you won’t miss', tip: 'RM5 counts. So does RM2.', link: { to: '/goals', label: 'Set it as a goal' } },
      { id: 'w1', label: 'Week 1 set aside' }, { id: 'w2', label: 'Week 2 set aside' }, { id: 'w3', label: 'Week 3 set aside' },
      { id: 'w4', label: 'Week 4 set aside' }, { id: 'w5', label: 'Week 5 set aside' },
      { id: 'rule', label: 'Write down what counts as an emergency for you', tip: 'Broken laptop before a deadline: yes. A flash sale: probably not.' },
    ],
    why: 'Even a small buffer can stop one bad week from becoming a debt.',
    fair: 'If money is tight right now, covering essentials comes first. Missing a week isn’t failing. Carry on when you can.', topic: 'emergency-funds',
  },
]

export interface ScamCase { id: string; from: string; text: string; redFlag: boolean; why: string }
export const SCAM_CASES: ScamCase[] = [
  { id: 'intern', from: 'Unknown number · chat app', text: 'Congrats!! You are selected for remote internship RM2,500/month. No interview needed. Pay RM150 processing fee today to lock your slot.', redFlag: true, why: 'A fee before you start, no interview and a deadline today. Look up the company yourself and contact it through its official website.' },
  { id: 'parcel', from: 'SMS', text: 'Your parcel is on hold. Pay RM1.50 within 2 hours to release: parcel-release-my.example', redFlag: true, why: 'A tiny fee gets you to type in card details. Open the courier’s own app or website and check the tracking number there.' },
  { id: 'library', from: 'Your university email', text: 'Reminder: 2 library books are due on Friday. Renew them in the student portal or at the counter.', redFlag: false, why: 'No link to click, no payment demand and no request for personal details. It points you to places you already use. You can still check by opening the portal yourself.' },
  { id: 'otp', from: 'A friend’s account', text: 'Eh sorry bro I accidentally sent my code to your phone. Can forward me the 6 digits? Urgent!!', redFlag: true, why: 'That code is yours. Sharing an OTP can hand over your account, and your friend’s account may already have been taken. Call them to check.' },
  { id: 'account', from: 'Online “job” group', text: 'Easy RM200! Just let us use your bank account to receive some payments, then transfer out. 100% legal.', redFlag: true, why: 'This is how money mules are recruited. Letting others move money through your account can get you into serious legal trouble, even if you didn’t know where it came from.' },
  { id: 'club', from: 'Club treasurer, in your club’s group chat', text: 'Hi all, the RM20 T-shirt payment is at the booth on Wednesday, 12–2pm. Get a receipt from me when you pay.', redFlag: false, why: 'A person you can identify, a face-to-face payment, a receipt and no pressure. If anything feels off, ask another committee member.' },
]

export interface Weekly { id: string; title: string; text: string; link: { to: string; label: string } }
/** One a week, in order, then round again. */
export const WEEKLY: Weekly[] = [
  { id: 'look-back', title: 'Name your top three', text: 'Look at last week’s spending and name the three biggest things. Were you happy with all three?', link: { to: '/dashboard', label: 'Add them to your dashboard' } },
  { id: 'one-term', title: 'Learn one money word', text: 'Pick one term you’ve seen but never understood. Explain it to a friend in one sentence.', link: { to: '/glossary', label: 'Open the Slang Decoder' } },
  { id: 'wait-24', title: 'Wait 24 hours', text: 'Want something that isn’t essential? Wait one day before you buy it, then decide.', link: { to: '/reality-check', label: 'Run a Reality Check' } },
  { id: 'say-the-budget', title: 'Say it out loud', text: 'Suggest one cheaper plan to your friends this week. A potluck counts.', link: { to: '/decode/social-spending', label: 'Read about social spending' } },
  { id: 'total-cost', title: 'Find the real total', text: 'See an instalment advert? Work out the full amount, including fees, before you scroll on.', link: { to: '/tools#instalment', label: 'Do the maths' } },
  { id: 'save-first', title: 'Save something first', text: 'Next time money comes in, move a small amount to savings before you spend any of it.', link: { to: '/goals', label: 'Set a goal' } },
  { id: 'check-link', title: 'Don’t click, check', text: 'Got a message with a payment link? Open the official app or site yourself instead.', link: { to: '/challenges#spot-the-scam', label: 'Play Spot the Scam' } },
  { id: 'story', title: 'Live someone else’s month', text: 'Play one round of Money Multiverse. Then replay it and change one decision.', link: { to: '/multiverse', label: 'Start the story' } },
]
