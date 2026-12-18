import type { TopicSlug } from './topics'

export interface QuizQuestion {
  id: string
  category: 'Budgeting' | 'Savings' | 'EPF' | 'Credit cards' | 'BNPL' | 'Scams' | 'Subscriptions' | 'Instalments'
  question: string
  options: string[]
  answer: number
  explanation: string
  topic?: TopicSlug
}

export const QUIZ: QuizQuestion[] = [
  {
    id: 'b1', category: 'Budgeting',
    question: 'Your allowance just arrived. What’s the smartest first move?',
    options: ['Treat yourself first, budget later', 'Set aside money for essentials and savings before spending on wants', 'Leave it all in your account and see what happens', 'Lend some to friends so they owe you'],
    answer: 1,
    explanation: 'Planning essentials (food, transport, phone) and savings first means your wants get funded from what’s genuinely left, not the other way round.',
  },
  {
    id: 'b2', category: 'Budgeting',
    question: 'Which of these is usually a “need” rather than a “want” for a student?',
    options: ['A new phone when your current one works fine', 'Transport to get to class', 'Concert tickets', 'Limited-edition sneakers'],
    answer: 1,
    explanation: 'Needs are things you must have to function, like getting to class. Wants can be great, but they should come after needs are covered.',
  },
  {
    id: 'b3', category: 'Budgeting',
    question: 'You earn RM500 and spend RM520 a month. What’s happening?',
    options: ['You’re saving RM20', 'You’re breaking even', 'You’re spending RM20 more than you earn each month', 'Nothing, as long as you have a card'],
    answer: 2,
    explanation: 'Spending more than you earn creates a gap that has to be covered by savings or borrowing. Over a year, a RM20 monthly gap becomes RM240.',
    topic: 'emergency-funds',
  },
  {
    id: 's1', category: 'Savings',
    question: 'What is an emergency fund for?',
    options: ['Flash sales you don’t want to miss', 'Unexpected, important expenses like a broken laptop before deadlines', 'Concert tickets', 'Paying off fun purchases'],
    answer: 1,
    explanation: 'An emergency fund is for urgent, necessary surprises. Using it for wants leaves you unprotected when a real emergency hits.',
    topic: 'emergency-funds',
  },
  {
    id: 's2', category: 'Savings',
    question: 'You save RM10 every week. Roughly how much is that over a year?',
    options: ['RM120', 'RM520', 'RM1,000', 'RM52'],
    answer: 1,
    explanation: 'There are 52 weeks in a year, so RM10 × 52 = RM520. Small, regular amounts add up more than they feel like they will.',
  },
  {
    id: 'e1', category: 'EPF',
    question: 'What does EPF i-Simpan let eligible members do?',
    options: ['Borrow money from EPF anytime', 'Make voluntary contributions to their EPF savings, even without a salary', 'Withdraw savings whenever they want', 'Get a guaranteed fixed return every year'],
    answer: 1,
    explanation: 'i-Simpan is for voluntary contributions. It’s subject to EPF eligibility, terms and withdrawal rules, so it isn’t an anytime-withdrawal account.',
    topic: 'epf-i-simpan',
  },
  {
    id: 'e2', category: 'EPF',
    question: 'You contribute RM20 a month for 10 years. What is RM2,400?',
    options: ['Your guaranteed final balance', 'Your total contributions before any dividends', 'Your total dividends', 'The maximum EPF allows'],
    answer: 1,
    explanation: 'RM20 × 120 months = RM2,400 is just what you put in. Any dividends would be on top, but dividend rates vary every year and aren’t guaranteed.',
    topic: 'epf-i-simpan',
  },
  {
    id: 'e3', category: 'EPF',
    question: 'True or false: EPF dividends are the same fixed rate every year.',
    options: ['True', 'False'],
    answer: 1,
    explanation: 'False. EPF declares a dividend each year and the rate can change. Never assume a past rate will repeat.',
    topic: 'epf-i-simpan',
  },
  {
    id: 'c1', category: 'Credit cards',
    question: 'What’s the best way to avoid paying interest on credit card purchases?',
    options: ['Pay the minimum amount every month', 'Pay the full statement balance by the due date', 'Use a second card to pay the first', 'Ignore the statement until next month'],
    answer: 1,
    explanation: 'Paying the full statement balance on time generally avoids finance charges on purchases. Paying only the minimum leaves a balance that can be charged interest.',
    topic: 'credit-cards',
  },
  {
    id: 'c2', category: 'Credit cards',
    question: 'Your credit limit is RM2,000. What does that mean?',
    options: ['You have RM2,000 of extra income', 'The bank will lend you up to RM2,000 that you must repay', 'You should spend RM2,000 to build credit', 'The money is free if you pay late'],
    answer: 1,
    explanation: 'A credit limit is borrowed money, not income. Everything you spend has to be paid back, possibly with interest and fees.',
    topic: 'credit-cards',
  },
  {
    id: 'n1', category: 'BNPL',
    question: 'You split a RM300 purchase into 3 BNPL payments of RM100. What’s the total cost (before any fees)?',
    options: ['RM100', 'RM200', 'RM300', 'It depends how you feel'],
    answer: 2,
    explanation: 'Splitting changes when you pay, not how much. RM100 × 3 = RM300, plus any fees your provider charges.',
    topic: 'buy-now-pay-later',
  },
  {
    id: 'n2', category: 'BNPL',
    question: 'You already have two BNPL plans. A third looks tempting. What should you check first?',
    options: ['Whether the item has good reviews', 'Your total monthly commitment across all plans', 'Whether your friends use the same app', 'Nothing, each plan is small'],
    answer: 1,
    explanation: 'Small plans stack up. Add all your monthly instalments together and compare them with your income before adding another.',
    topic: 'buy-now-pay-later',
  },
  {
    id: 'i1', category: 'Instalments',
    question: 'A RM600 concert ticket is offered at RM100 × 6 months. Which statement is correct?',
    options: ['The ticket now costs RM100', 'You still owe RM600 in total, plus any fees', 'Instalments always cost less', 'You only pay while the concert is on'],
    answer: 1,
    explanation: 'The concert lasts a night, but the payments last six months. The monthly amount is smaller, but the total stays the same.',
    topic: 'concert-instalments',
  },
  {
    id: 'i2', category: 'Instalments',
    question: 'Which question best tells you if you can afford an instalment purchase?',
    options: ['Is the monthly payment small?', 'Can I comfortably pay every instalment alongside my other commitments, even if my income drops?', 'Are my friends buying it too?', 'Is there a countdown timer?'],
    answer: 1,
    explanation: 'Future income isn’t guaranteed. Think about your whole budget and other commitments, not just the monthly figure.',
    topic: 'concert-instalments',
  },
  {
    id: 'x1', category: 'Scams',
    question: 'An “internship recruiter” asks for a RM150 registration fee to secure your place. What should you do?',
    options: ['Pay quickly before slots run out', 'Verify the company through its official website and contact details you find yourself', 'Send your IC photo so they can check', 'Ask a friend to pay for you'],
    answer: 1,
    explanation: 'Upfront payment requests are a common red flag. Verify independently before sending any money or personal documents.',
    topic: 'internship-scams',
  },
  {
    id: 'x2', category: 'Scams',
    question: 'Someone claiming to be from your bank asks for your OTP. What’s the right move?',
    options: ['Share it if they know your name', 'Never share it. Hang up and contact your bank through its official number', 'Share only half of it', 'Share it by text instead of a call'],
    answer: 1,
    explanation: 'Your OTP is a key to your account. Don’t share it with anyone, even someone who sounds official.',
    topic: 'internship-scams',
  },
  {
    id: 'x3', category: 'Scams',
    question: 'You think you’ve just transferred money to a scammer in Malaysia. Who should you call as soon as possible?',
    options: ['The scammer, to ask for a refund', 'The National Scam Response Centre at 997', 'Nobody, it’s too late', 'Post about it first, call later'],
    answer: 1,
    explanation: 'The government advises calling NSRC at 997 quickly. The sooner it’s reported, the better the chance of acting on the transaction.',
    topic: 'internship-scams',
  },
  {
    id: 'u1', category: 'Subscriptions',
    question: 'You pay for four RM15 subscriptions every month. How much is that a year?',
    options: ['RM60', 'RM180', 'RM720', 'RM360'],
    answer: 2,
    explanation: '4 × RM15 = RM60 a month, and RM60 × 12 = RM720 a year. Small recurring charges add up.',
    topic: 'subscriptions',
  },
  {
    id: 'u2', category: 'Subscriptions',
    question: 'What often happens when a free trial ends and you haven’t cancelled?',
    options: ['It always stops automatically', 'It may turn into a paid subscription automatically', 'You get another free month', 'Your account is deleted'],
    answer: 1,
    explanation: 'Many trials renew automatically into paid plans. Set a reminder before the trial ends and check the renewal terms.',
    topic: 'subscriptions',
  },
]
