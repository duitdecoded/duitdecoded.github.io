import { rm, rm0 } from '../../lib/format'
import type { Lesson } from './types'

const r2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100

export const INTERNSHIP: Lesson = {
  hook: 'Too good to be true?',
  terms: ['nsrc', 'semak-mule', 'otp'],
  spot: {
    title: 'Spot the warning signs',
    from: 'Message from “HR Department”',
    lines: [
      ['Hi! Thank you for your interest in our internship programme.'],
      ['RM2,500 a month, work from home, no experience needed.', 'Very high pay for no experience is a promise, not proof.'],
      ['You are accepted immediately. No interview required.', 'Real employers usually want to talk to you first.'],
      ['Working hours are Monday to Friday.'],
      ['Please pay RM150 to secure your placement.', 'Asking you to pay before you’re hired is a common pattern in job scams.'],
      ['Only 2 slots left. Reply within the hour!', 'Pressure is there to stop you from checking.'],
    ],
    after: 'One sign means slow down. Several together mean stop, and verify the company yourself before doing anything else.',
  },
  you: {
    when: 'Internship season, job groups and forwarded messages, often from a friend who believes it’s real.',
    watch: 'A fee before you’re hired, and anyone asking for your OTP or banking password.',
    next: 'Find the company’s official website yourself and contact them from there.',
  },
  decide: 'internship-fee',
  notes: ['“Limited slots” is pressure, not proof.', null, 'Your IC is sensitive. Verify them before they “verify” you.'],
  checks: [
    { q: 'You already paid RM150 and now think it was a scam. What first?', options: ['Wait and see', 'Call 997 as soon as possible', 'Pay more to unlock a refund'], answer: 1, why: 'The government advises calling the National Scam Response Centre at 997 as soon as possible.', notes: ['Waiting gives the money time to move on.', null, 'Asking for more money to return money is part of the scam.'] },
    { q: 'Semak Mule shows “no record found” for the account. Is it safe?', options: ['Yes, it’s verified', 'Not necessarily'], answer: 1, why: 'No record doesn’t prove an account is safe. It may simply not have been reported yet.', notes: ['It only tells you there’s no report so far.', null] },
  ],
  action: 'Save 997 in your phone as “Scam help”.',
}

export const MARKETPLACE: Lesson = {
  hook: 'The phone that wasn’t',
  terms: ['dispute', 'in-trade', 'kpdn', 'nsrc', 'semak-mule'],
  see: ['What platforms offer'],
  use: ['Evidence to keep', 'Making a complaint, step by step', 'If it is a scam, skip the queue'],
  spot: {
    title: 'Would you buy from this seller?',
    from: 'Chat with a seller',
    lines: [
      ['Hi, yes the headphones are still available.'],
      ['They cost RM250 in the app, but I can do RM220 if you transfer directly.', 'Paying outside the app usually leaves you outside its protection.'],
      ['Let’s continue on a private chat, easier for me.', 'Moving you off the platform removes the record of what was agreed.'],
      ['Colour is black, with the original box.'],
      ['Many people are asking. Pay now and I’ll keep it for you.', 'Pressure to pay now is a common warning sign.'],
    ],
    after: 'Saving RM30 would put RM220 at risk. Keep both the chat and the payment inside the platform.',
  },
  you: {
    when: 'Second-hand phones, textbooks, furniture and “like new” bargains.',
    watch: 'Short deadlines. Some platforms give you only days after delivery to open a dispute.',
    next: 'Film yourself opening the parcel, starting with the label.',
  },
  decide: {
    setup: 'Your parcel arrives, but the shoes look fake. The seller says, “Press Order Received first, then I’ll refund you.” What do you do?',
    options: [
      ['Press it, they sound polite', 'Pressing it can make a refund harder to get.'],
      ['Don’t press it. Open a dispute in the app with your photos', 'Strong choice. You’re on time, inside the platform, and you have evidence.', true],
      ['Post an angry review and wait', 'It might feel good, but the deadline keeps running.'],
    ],
    take: 'Seller first, then platform, then KPDN or the Tribunal. For fraud, go straight to 997, your bank and the police.',
  },
  notes: ['Waiting gives the money time to move.', null, 'Someone asking for a fee to recover lost money may be running a second scam.'],
  checks: [
    { q: 'A shop page says “No refund”. The item arrives broken. What’s true?', options: ['You have no rights', 'A sign doesn’t cancel your rights', 'You always get your money back'], answer: 1, why: 'A sign does not cancel your rights under the Consumer Protection Act. A faulty item isn’t the same as changing your mind.', notes: ['A seller’s sign can’t remove what the law gives you.', null, 'No law or platform can promise that.'] },
    { q: 'Which gives you the best chance if something goes wrong?', options: ['A direct transfer to the seller', 'Paying in the app and saving evidence', 'Paying cash by post'], answer: 1, why: 'Protection depends on paying inside the app and reporting on time.', notes: ['A bank transfer to a stranger usually leaves you outside the platform’s protection.', null, 'There’d be no record to rely on.'] },
  ],
  action: 'Check one recent order and note the last day you can open a dispute.',
}

export const RENTING: Lesson = {
  hook: 'Do the sums first',
  terms: ['security-deposit', 'utility-deposit', 'tenancy', 'stamped'],
  see: ['The costs nobody mentions'],
  use: ['The tenancy agreement', 'Sharing with roommates', 'Avoiding rental scams'],
  try: {
    title: 'What do you need on day one?',
    lead: 'Set the rent and see the whole amount, not only the first month.',
    inputs: [
      { key: 'rent', label: 'Monthly rent', start: 600, min: 250, max: 1500, step: 50, unit: 'RM' },
      { key: 'basics', label: 'Fan, bedding and basics', start: 250, min: 0, max: 800, step: 50, unit: 'RM' },
    ],
    run: ({ rent, basics }) => {
      const stamp = Math.ceil((rent * 12) / 250), total = rent * 3.5 + stamp + basics
      return {
        shape: 'split',
        parts: [
          { label: 'First month', value: rent, text: rm0(rent), tone: 'forest' },
          { label: 'Deposits', value: rent * 2.5, text: rm0(rent * 2.5), tone: 'gold' },
          { label: 'Basics and stamping', value: basics + stamp, text: rm0(basics + stamp), tone: 'clay' },
        ],
        big: [rm0(total), 'before the first night'],
        sum: [`First month: ${rm0(rent)}`, `Security deposit: 2 × ${rm0(rent)} = ${rm0(rent * 2)}`, `Utility deposit: ½ × ${rm0(rent)} = ${rm0(rent / 2)}`, `Stamp duty for one year: ${rm0(stamp)}`, `Basics: ${rm0(basics)}`],
        say: 'Deposits should come back later, after fair deductions. You still need the cash on day one.',
      }
    },
    note: 'Deposits follow common practice in Kuala Lumpur. Your landlord may ask for something different.',
  },
  you: {
    when: 'When your hostel place ends, an internship moves you, or friends decide to rent together.',
    watch: 'A very low price, plus pressure to pay a “booking fee” before any viewing.',
    next: 'Start a moving fund a few months early, separate from your emergency fund.',
  },
  decide: {
    setup: 'You find a beautiful room for half the usual price. The “agent” is overseas and asks for RM200 to hold it until you can view it. What do you do?',
    options: [
      ['Pay, RM200 is small for a room like that', 'A booking fee before any viewing is exactly how many rental scams work.'],
      ['View the actual room and verify the agent before paying', 'Strong choice. View, verify, then pay. If they refuse, you have your answer.', true],
      ['Ask for more photos', 'Scammers copy photos from real adverts, so more photos prove nothing.'],
    ],
    take: 'No viewing, no payment. Always in that order.',
  },
  notes: ['Paying first takes away your safest moment to walk away.', null, 'You should see the real room before any money moves.'],
  checks: [
    { q: 'True or false: your security deposit covers your last two months’ rent.', options: ['True', 'False'], answer: 1, why: 'Not unless the landlord agrees in writing. It’s there for damage and unpaid bills.', notes: ['Skipping rent can leave you owing money.', null] },
    { q: 'What’s the best way to protect your deposit on day one?', options: ['Film the whole room and send it to the landlord', 'Clean the room', 'Trust your memory'], answer: 0, why: 'A dated video shows what was already stained, cracked or missing.', notes: [null, 'Nice to do, but it doesn’t show what was there before you.', 'Months later, it’s your word against theirs.'] },
  ],
  action: 'Multiply the rent you can afford by 3.5. That’s your first savings target.',
}

export const SCHOLARSHIPS: Lesson = {
  hook: 'Same sentence, different future',
  terms: ['bond', 'ujrah', 'ccris'],
  see: ['Bonds and repayment'],
  use: ['What you will usually need', 'Keeping the money once you have it', 'Is this opportunity real?'],
  try: {
    title: 'What does a study loan really cost?',
    lead: 'A flat 1% yearly charge, kept simple.',
    inputs: [
      { key: 'loan', label: 'You borrow', start: 24000, min: 4000, max: 60000, step: 1000, unit: 'RM' },
      { key: 'years', label: 'You repay over', start: 10, min: 5, max: 20, unit: 'years' },
    ],
    run: ({ loan, years }) => {
      const charge = loan * 0.01 * years, total = loan + charge, monthly = total / years / 12
      return {
        shape: 'split',
        parts: [
          { label: 'Borrowed', value: loan, text: rm0(loan), tone: 'forest' },
          { label: 'Charge', value: charge, text: rm0(charge), tone: 'clay' },
        ],
        big: [rm0(total), 'to repay'],
        sum: [`${rm0(loan)} × 1% = ${rm0(loan * 0.01)} a year`, `${rm0(loan * 0.01)} × ${years} years = ${rm0(charge)}`, `${rm0(total)} ÷ ${years * 12} months ≈ ${rm0(monthly)} a month`],
        say: 'A longer plan lowers the monthly amount but adds more years of charges.',
      }
    },
    note: 'Simplified, and not a PTPTN quotation. Your own agreement has the real terms.',
  },
  you: {
    when: 'Right after results come out, usually with a deadline close behind.',
    watch: 'A “scholarship” with a bond, a minimum CGPA, or a clause about repaying everything if you leave.',
    next: 'Before signing, find four things: the total, the conditions, the bond, and what happens if you withdraw.',
  },
  decide: {
    setup: 'You’re offered RM24,000. In return, you must work for the sponsor for three years. A classmate says, “It’s free money, just sign.” What do you do?',
    options: [
      ['Sign today, before they change their mind', 'It may be a good deal, but you’d be agreeing to three years without knowing the terms.'],
      ['Ask what happens if you break the bond, then decide', 'Strong choice. You may have to repay the full cost, so you should know before you sign.', true],
      ['Refuse, bonds are always bad', 'It can be a fair swap. It depends on the work and the terms.'],
    ],
    take: '“Free” money can still cost you time, grades or freedom to choose a job. Know which one you’re paying with.',
  },
  notes: ['Paying to receive money is a warning sign at any amount.', null, 'No sponsor needs your banking password.'],
  checks: [
    { q: 'Which one do you have to pay back?', options: ['A bursary', 'An education loan', 'A grant'], answer: 1, why: 'A loan must be repaid. Bursaries and grants usually aren’t, but always read the agreement.', notes: ['Bursaries are based on need and usually aren’t repaid.', null, 'Grants usually aren’t repaid.'] },
    { q: 'You borrowed from PTPTN and graduated. No letter has come. What’s true?', options: ['You don’t need to pay until it arrives', 'Repayment starts 12 months after your studies or loan period ends', 'The loan is cancelled'], answer: 1, why: 'Repayment starts 12 months after, and you should not wait for a letter.', notes: ['Don’t wait for a letter. The date still counts.', null, 'Loans don’t disappear by themselves.'] },
  ],
  action: 'Make one sheet with every sponsor, deadline, document and condition.',
}

export const WALLETS: Lesson = {
  hook: 'Scan. Beep.',
  terms: ['e-money', 'trust-account', 'pidm', 'otp'],
  see: ['E-wallet, debit card or bank transfer?'],
  use: ['When a payment fails', 'Your protection against fraud'],
  try: {
    title: 'How long does one top-up last?',
    lead: 'A wallet works best with a set amount in it.',
    inputs: [
      { key: 'topup', label: 'You top up', start: 100, min: 10, max: 500, step: 10, unit: 'RM' },
      { key: 'day', label: 'You spend a day', start: 15, min: 5, max: 60, step: 1, unit: 'RM' },
    ],
    run: ({ topup, day }) => {
      const days = Math.floor(topup / day), left = topup - days * day, week = day * 7
      return {
        shape: 'bars',
        parts: [
          { label: 'Your top-up', value: topup, text: rm0(topup), tone: 'forest' },
          { label: 'One week of spending', value: week, text: rm0(week), tone: 'gold' },
        ],
        big: [`${days} ${days === 1 ? 'day' : 'days'}`, 'of spending'],
        sum: [`${rm0(topup)} ÷ ${rm0(day)} a day = ${days} ${days === 1 ? 'day' : 'days'}${left ? `, with ${rm0(left)} over` : ''}`, `One week: ${rm0(day)} × 7 = ${rm0(week)}`],
        say: topup > week ? `That’s more than a week’s worth. The extra ${rm0(topup - week)} could stay in your bank.` : topup === week ? 'Exactly a week’s spending money. Easy to keep track of.' : 'Less than a week’s worth, so you’ll top up again soon.',
      }
    },
    note: 'An example to play with. Keeping only about a week’s spending money in the wallet limits what you could lose.',
  },
  you: {
    when: 'Every time you scan, top up, or split a bill.',
    watch: 'Anyone who asks for your one-time code, even if they say they’re from the e-wallet company.',
    next: 'Lower your daily limit to what you really use, and turn on payment alerts.',
  },
  decide: {
    setup: 'You scan to pay RM18 for lunch. Your app freezes, the seller’s phone shows nothing, and there’s a queue behind you. What do you do?',
    options: [
      ['Pay again quickly', 'The first payment may have gone through. Now RM36 could be gone.'],
      ['Check your balance and history first', 'Strong choice. Ten seconds of checking can save you from a refund claim.', true],
      ['Walk away, it’s the app’s problem', 'The seller may not have been paid. Check, then settle it with them.'],
    ],
    take: 'Check first, screenshot the details, and report any problem inside the app.',
  },
  notes: ['You could pay twice for one meal.', null, 'You’d lose the easiest place to see what happened.'],
  checks: [
    { q: 'True or false: PIDM protects your e-wallet balance just like a bank deposit.', options: ['True', 'False'], answer: 1, why: 'E-money isn’t a bank deposit, and PIDM does not directly protect your e-wallet balance.', notes: ['Keep savings in a bank, and spending money in the wallet.', null] },
    { q: 'What should you check before you approve a QR payment?', options: ['The name and the amount', 'The colour of the code', 'Nothing, QR codes are safe'], answer: 0, why: 'A code is only a shortcut to an account. The name tells you whose.', notes: [null, 'The look of a code says nothing about where the money goes.', 'A code can lead to anyone’s account.'] },
  ],
  action: 'Open your e-wallet settings and lower the daily limit.',
}

export const EXCHANGE: Lesson = {
  hook: 'That cute S$30 top',
  terms: ['middle-rate', 'spread', 'dcc'],
  see: ['Cash or card overseas?', 'The “pay in ringgit?” question'],
  use: ['Planning your travel money'],
  try: {
    title: 'Three ways to pay the same bill',
    lead: 'Change the amount and compare the ringgit.',
    inputs: [{ key: 'sgd', label: 'You spend', start: 300, min: 10, max: 1000, step: 10, unit: 'S$' }],
    run: ({ sgd }) => {
      const cash = r2(sgd * 3.23), mid = r2(sgd * 3.1954), card = r2(mid + r2(mid * 0.02)), dcc = r2(sgd * 3.35)
      return {
        shape: 'bars',
        parts: [
          { label: 'Cash at 3.2300', value: cash, text: rm(cash), tone: 'forest' },
          { label: 'Card, middle rate plus 2% fees', value: card, text: rm(card), tone: 'gold' },
          { label: 'Card, charged in ringgit at 3.3500', value: dcc, text: rm(dcc), tone: 'clay' },
        ],
        big: [rm(r2(dcc - cash)), 'between cheapest and dearest'],
        sum: [`Cash: S$${sgd} × 3.2300 = ${rm(cash)}`, `Card: S$${sgd} × 3.1954 + 2% = ${rm(card)}`, `In ringgit: S$${sgd} × 3.3500 = ${rm(dcc)}`],
        say: 'The bars look close, but the gap is real money, and it grows with every purchase.',
      }
    },
    note: 'The 3.2300 and 3.3500 rates and the 2% fee are examples. The middle rate is from 30 December 2026. Check today’s.',
  },
  you: {
    when: 'A trip, an exchange semester, or an online order in another currency.',
    watch: 'A card machine abroad that asks, “Pay in RM?”',
    next: 'Compare the final ringgit amount, with everything included.',
  },
  decide: {
    setup: 'You’re paying S$50 in Singapore. The card machine asks: “Pay in MYR or SGD?” What do you press?',
    options: [
      ['MYR, so I know the price', 'You know the price, but it comes with its own exchange rate and possible extra fees.'],
      ['SGD, unless the ringgit offer is truly cheaper', 'Strong choice. Paying in the local currency avoids the machine’s own rate.', true],
      ['Whatever the cashier picks', 'The choice must be yours. If you feel pushed, say no.'],
    ],
    take: 'A simple habit: choose the local currency, unless you’ve compared.',
  },
  notes: ['That’s the rate for bringing leftover cash back.', null, 'That’s for comparing. It’s not normally a price at the counter.'],
  checks: [
    { q: 'A money changer says “zero commission”. What should you ask?', options: ['Nothing, it’s free', '“How much ringgit in total for S$300?”', '“Do you take cards?”'], answer: 1, why: 'The cost can be hidden in the rate, so compare the total ringgit you hand over.', notes: ['They still earn from the gap between buying and selling.', null, 'That doesn’t tell you the cost.'] },
    { q: 'You change RM to S$, then change it all back the next day. What happens?', options: ['You get the same ringgit back', 'You usually get less back', 'You make a profit'], answer: 1, why: 'You buy at the higher rate and sell at the lower one, so changing twice costs you twice.', notes: ['The two rates aren’t the same number.', null, 'The gap between the rates works against you.'] },
  ],
  action: 'Find your debit card’s overseas fees on your bank’s website.',
}

export const INSURANCE: Lesson = {
  hook: '“Free for coffee?”',
  terms: ['premium', 'takaful', 'deductible', 'co-payment', 'exclusion', 'waiting-period', 'pidm'],
  see: ['Words that decide whether you get paid'],
  use: ['Why the document matters more than the brochure'],
  try: {
    title: 'Who pays the hospital bill?',
    lead: 'Two made-up plans share the same bill.',
    inputs: [{ key: 'bill', label: 'Hospital bill', start: 8000, min: 500, max: 40000, step: 500, unit: 'RM' }],
    run: ({ bill }) => {
      const a = Math.min(500, bill), b = bill * 0.05
      return {
        shape: 'bars',
        parts: [
          { label: 'Plan A: you pay a RM500 deductible', value: a, text: rm0(a), tone: 'forest' },
          { label: 'Plan B: you pay 5% of the bill', value: b, text: rm0(b), tone: 'gold' },
          { label: 'Not covered: you pay it all', value: bill, text: rm0(bill), tone: 'clay' },
        ],
        big: [rm0(bill), 'if it’s excluded'],
        sum: [`Plan A pays ${rm0(bill)} − ${rm0(a)} = ${rm0(bill - a)}`, `Plan B pays ${rm0(bill)} − ${rm0(b)} = ${rm0(bill - b)}`],
        say: bill > 10000 ? 'On a big bill, a percentage costs you more than a fixed amount.' : bill === 10000 ? 'At RM10,000 the two plans cost you the same.' : 'On a smaller bill, a percentage costs you less than a fixed amount.',
      }
    },
    note: 'These plans are made up. Real plans have limits, caps and conditions that change the result.',
  },
  you: {
    when: 'A friend turned agent, your first job’s benefits, or a family member’s hospital stay.',
    watch: 'Exclusions and waiting periods. They decide whether a claim is paid.',
    next: 'List the cover you already have: university, employer, parents, PERKESO.',
  },
  decide: {
    setup: 'A friend says a medical card “covers everything” and the offer ends tonight. What do you do?',
    options: [
      ['Sign tonight to help them', 'Never sign because you feel bad for a friend. You’ll be paying for it, not them.'],
      ['Ask “What is not covered?” and read that page first', 'Strong choice. The policy or takaful certificate decides, not the brochure.', true],
      ['Say insurance is a scam', 'It isn’t. It can be very useful, once you know what it does and doesn’t pay for.'],
    ],
    take: 'Compare at least two plans on limit, exclusions, waiting period and yearly cost.',
  },
  notes: ['A brochure sells. It doesn’t decide.', null, 'If it isn’t in the document, don’t rely on it.'],
  checks: [
    { q: 'Your plan has a RM500 deductible. The covered bill is RM3,000. Who pays what?', options: ['You pay RM500, the plan pays RM2,500', 'The plan pays it all', 'You pay RM2,500'], answer: 0, why: 'A deductible is the fixed amount you pay first, before the plan pays.', notes: [null, 'The first RM500 is yours.', 'That’s the plan’s share, not yours.'] },
    { q: 'True or false: it’s fine to leave out an old health problem on the form.', options: ['True', 'False'], answer: 1, why: 'Answer every question truthfully. Hiding something can put a future claim at risk.', notes: ['It may seem easier today, but it can cost you when you need the plan most.', null] },
  ],
  action: 'Ask at home: “Am I covered by anything already?”',
}
