import { loanPayment } from '../../lib/calc'
import { rm, rm0 } from '../../lib/format'
import type { Lesson } from './types'

export const DEBIT_CREDIT: Lesson = {
  hook: '“Debit or credit?” Two words at every counter.',
  terms: ['interest', 'credit-limit', 'hold'],
  see: ['Side by side', 'What each one costs'],
  use: ['If someone else uses your card', 'Which one, when?'],
  try: {
    title: 'What does leaving a balance cost?',
    lead: 'You paid by credit card. Move “You pay” up and watch the interest shrink.',
    inputs: [
      { key: 'bill', label: 'Your card bill', start: 600, min: 50, max: 5000, step: 50, unit: 'RM' },
      { key: 'paid', label: 'You pay', start: 100, min: 0, max: 5000, step: 50, unit: 'RM' },
      { key: 'months', label: 'Leave the rest for', start: 6, min: 1, max: 12, unit: 'months' },
    ],
    run: ({ bill, paid, months }) => {
      const pay = Math.min(bill, paid), left = bill - pay, month = left * 0.18 / 12, extra = month * months
      return {
        shape: 'split',
        parts: [
          { label: 'Paid now', value: pay, text: rm0(pay), tone: 'forest' },
          { label: 'Still owed', value: left, text: rm0(left), tone: 'gold' },
          { label: 'Interest', value: extra, text: rm(extra), tone: 'clay' },
        ],
        big: [rm(extra), 'extra, for the same things you bought'],
        sum: [`${rm0(bill)} − ${rm0(pay)} = ${rm0(left)} still owed`, `${rm0(left)} × 18% ÷ 12 = ${rm(month)} a month`, `${rm(month)} × ${months} = ${rm(extra)}`],
        say: left === 0 ? 'Paid in full. This is how a credit card costs the same as a debit card.' : 'With a debit card, this number is always zero, because you never borrowed.',
      }
    },
    note: 'A simple estimate at 18% a year, the highest rate. It leaves out late charges and interest on interest.',
  },
  you: {
    when: 'Opening your first bank account, and your first “you’re pre-approved” message.',
    watch: 'Paying only the minimum, month after month.',
    next: 'Find out if your debit card works overseas and online, and what its limits are.',
  },
  decide: {
    setup: 'Your laptop dies. A new one is RM2,400. You have RM1,500. A bank offers you a credit card with a RM3,000 limit. What now?',
    options: [
      ['Put it all on the card and pay the minimum', 'You get a laptop today, and a debt that hangs around for a very long time.'],
      ['Look at repairs, used ones and student prices first', 'Right. If you can get the price near RM1,500, you don’t need to borrow at all.', true],
      ['Use the whole limit, since the bank approved it', 'The limit says what the bank will lend. It doesn’t know your rent.'],
    ],
    take: 'The card is a way to pay. It isn’t a reason to buy.',
  },
  notes: ['That’s a credit card.', null, 'A bill next month also belongs to credit cards.'],
  checks: [
    { q: 'When does a credit card purchase normally cost nothing extra?', options: ['When you pay the minimum', 'When you pay the full bill on time', 'When you spend below your limit'], answer: 1, why: 'Interest starts on what you leave unpaid.', notes: ['The rest is still charged interest.', null, 'The limit has nothing to do with interest.'] },
    { q: 'You lost your card on the LRT. What comes first?', options: ['Block it in the bank app', 'Go back and search', 'Wait to see if anyone uses it'], answer: 0, why: 'Blocking takes seconds. You can still look for it afterwards.', notes: [null, 'Each minute is time for somebody else to tap it.', 'By then, the money has gone.'] },
  ],
  action: 'Open your bank app and find the button that blocks your card. Just find it. Don’t press it.',
}

export const DUITNOW: Lesson = {
  hook: '“Just DuitNow me.”',
  terms: ['duitnow-id', 'nsrc'],
  see: ['Three ways to use it', 'Limits and fees'],
  use: ['Sent it to the wrong person?', 'Why scammers love instant'],
  spot: {
    title: 'A buyer wants to pay you',
    from: 'Chat with someone buying your old textbook',
    lines: [
      ['Hi! Is the textbook still available? I’ll take it.'],
      ['I’ll pay by DuitNow now now. No need to meet.', 'Paying without seeing the item isn’t proof of a scam, but the rush is a signal to slow down.'],
      ['I’m sending you a QR. Scan it to receive the RM45.', 'You never scan anything to receive money. Scanning and approving means that you pay.'],
      ['It’s asking you to approve? That’s normal, just press yes.', 'Approving is how money leaves your account.'],
      ['See, I’ve already sent the screenshot of my transfer.', 'A screenshot can be edited. Only your own bank app counts.'],
      ['Can you share the TAC so that I can release the money?', 'Nobody needs your one-time code to pay you.'],
      ['Thank you so much. Have a nice day!'],
    ],
    after: 'To receive money, you only need to give your DuitNow ID. Then wait until you see it in your own app.',
  },
  you: {
    when: 'Splitting dinner, paying at a stall, and selling things online.',
    watch: 'A name on the screen that isn’t the one you expected.',
    next: 'Check which account your phone number is linked to in your bank app.',
  },
  decide: {
    setup: 'You typed one wrong digit and sent RM85 to a stranger. The app says “Successful”. What do you do first?',
    options: [
      ['Send that number angry messages', 'It might work. It also might start a fight with someone who hasn’t noticed yet.'],
      ['Report it to your bank right away, with the details', 'Right. The bank can contact the other bank. Early reports have a better chance.', true],
      ['Nothing. It’s gone', 'Mistaken transfers can sometimes be recovered, so don’t give up in the first minute.'],
    ],
    take: 'The cheapest fix takes two seconds: read the name.',
  },
  notes: ['Receiving never needs your approval.', null, 'A payment code starts a payment.'],
  checks: [
    { q: 'You type a friend’s number and a different name appears. What should you do?', options: ['Send it, the system knows', 'Stop and check the number', 'Send RM1 first'], answer: 1, why: 'The name is the last check before the money moves.', notes: ['The system sends to whoever owns that ID.', null, 'You might just give a stranger RM1, and still have the wrong number.'] },
    { q: 'How much does a RM200 DuitNow transfer normally cost you?', options: ['RM0', 'RM0.50', 'RM2'], answer: 0, why: 'There is no fee up to RM5,000.', notes: [null, 'A fee can apply above RM5,000, not here.', 'That isn’t a DuitNow fee.'] },
  ],
  action: 'Save the 997 hotline in your phone now, while nothing is wrong.',
}

export const LOANS: Lesson = {
  hook: '“Only RM106 a month!”',
  terms: ['flat-rate', 'eir', 'tenure'],
  see: ['Flat rate or effective rate?', 'The same RM5,000, three ways'],
  use: ['Licensed moneylender or Ah Long?', 'Six questions before you sign'],
  try: {
    title: 'The price of a smaller payment',
    lead: 'Add more years. The monthly payment looks nicer. Now look at the interest.',
    inputs: [
      { key: 'loan', label: 'You borrow', start: 5000, min: 500, max: 30000, step: 500, unit: 'RM' },
      { key: 'rate', label: 'Effective rate a year', start: 10, min: 4, max: 18, step: 0.5, unit: '%' },
      { key: 'years', label: 'Pay back over', start: 5, min: 1, max: 7, unit: 'years' },
    ],
    run: ({ loan, rate, years }) => {
      const month = loanPayment(loan, rate, years), all = month * years * 12, extra = all - loan, one = loanPayment(loan, rate, 1) * 12 - loan
      return {
        shape: 'bars',
        parts: [
          { label: 'You borrow', value: loan, text: rm0(loan), tone: 'beige' },
          { label: 'You pay back', value: all, text: rm0(all), tone: 'clay' },
        ],
        big: [rm0(extra), 'in interest'],
        sum: [`About ${rm0(month)} a month for ${years * 12} months`, `${rm(month)} × ${years * 12} = ${rm0(all)}`, `${rm0(all)} − ${rm0(loan)} = ${rm0(extra)}`],
        say: years === 1 ? 'One year is the cheapest choice here. Check that you can really manage the monthly amount.' : `Paid back in one year, the interest would be about ${rm0(one)}.`,
      }
    },
    note: 'An estimate with equal payments. Real loans can add fees, stamp duty or insurance. This doesn’t show whether you would be approved.',
  },
  you: {
    when: 'A broken laptop, a family emergency, or an advert at the wrong moment.',
    watch: 'Anyone who asks for a fee, your bank card or your PIN before giving you a loan.',
    next: 'Before you borrow, ask for the effective rate and the total repayment.',
  },
  decide: {
    setup: 'You need RM2,000. A WhatsApp “officer” says you’re approved in 5 minutes. You only need to pay RM300 first for processing. What do you do?',
    options: [
      ['Pay. RM300 to get RM2,000 is a good deal', 'The RM2,000 never arrives. Then there is a “tax”, and then a “release fee”.'],
      ['Pay half to show that you’re serious', 'They’ll take it, and now they know that you’re willing to pay.'],
      ['Stop. Check the lender and look for other help first', 'Right. A fee before the loan is a classic sign. Your university or AKPK can be a safer place to start.', true],
    ],
    take: 'Real lenders give you money and then you pay. Never the other way round.',
  },
  notes: ['A has bigger payments, but far fewer of them.', null, 'The same rate for longer means more interest.'],
  checks: [
    { q: 'Two offers: “5% flat” and “8% effective”. Which one is cheaper over 3 years?', options: ['5% flat, because 5 is smaller', 'You can’t compare them until both are effective rates', 'They’re always equal'], answer: 1, why: 'A flat rate looks small because it ignores what you’ve already paid back.', notes: ['They measure different things.', null, 'They measure different things, so they’re rarely equal.'] },
    { q: 'A “licensed moneylender” wants to keep your ATM card until you finish paying. What does it mean?', options: ['It’s normal security', 'Walk away', 'It’s fine if you change the PIN'], answer: 1, why: 'No honest lender needs your card.', notes: ['It gives them control of your salary or allowance.', null, 'Handing over the card at all is the problem.'] },
  ],
  action: 'If you have a loan now, find its effective rate in the agreement.',
}

export const FEES: Lesson = {
  hook: '“Why is my balance RM15 less?”',
  terms: ['basic-account'],
  see: ['The usual suspects', 'The RM1 ATM fee, with a twist', 'Transfers: mostly free'],
  use: ['The account that skips most of this', 'Do a 15-minute fee check'],
  try: {
    title: 'Your year of small fees',
    lead: 'Set these to match your own year.',
    inputs: [
      { key: 'cards', label: 'Debit cards with a yearly fee', start: 2, min: 0, max: 5, unit: 'cards' },
      { key: 'atm', label: 'Times a month at a non-bank ATM', start: 2, min: 0, max: 12, unit: 'times' },
      { key: 'trips', label: 'ATM withdrawals overseas', start: 2, min: 0, max: 10, unit: 'times' },
      { key: 'lost', label: 'Cards you replace', start: 1, min: 0, max: 3, unit: 'cards' },
    ],
    run: ({ cards, atm, trips, lost }) => {
      const a = cards * 15, b = atm * 12, c = trips * 10, d = lost * 12, all = a + b + c + d
      return {
        shape: 'split',
        parts: [
          { label: 'Yearly card fees', value: a, text: rm0(a), tone: 'forest' },
          { label: 'ATM fees', value: b, text: rm0(b), tone: 'gold' },
          { label: 'Overseas cash', value: c, text: rm0(c), tone: 'clay' },
          { label: 'New cards', value: d, text: rm0(d), tone: 'beige' },
        ],
        big: [rm0(all), 'in one year'],
        sum: [`Cards: ${cards} × RM15 = ${rm0(a)}`, `ATM: ${atm} × 12 months × RM1 = ${rm0(b)}`, `Overseas: ${trips} × RM10 = ${rm0(c)}`, `Lost cards: ${lost} × RM12 = ${rm0(d)}`],
        say: all === 0 ? 'Nothing at all. Nicely done.' : 'None of these hurts on its own. That’s why they’re easy to miss.',
      }
    },
    note: 'Uses one bank’s published fees, checked on 2 January 2027. Yours may be different, so look at your own bank’s list.',
  },
  you: {
    when: 'Choosing a student account, travelling, or opening a second account “just in case”.',
    watch: 'Old accounts that you no longer use but still pay for.',
    next: 'Spend 15 minutes looking for fees in last year’s transactions.',
  },
  decide: {
    setup: 'You have three bank accounts. You use one. The other two charge a yearly card fee. What’s the best move?',
    options: [
      ['Keep all three, you might need them', 'You’d be paying every year for “might”.'],
      ['Move the money out, cancel what you don’t need', 'Right. Check for automatic payments first, then close the account or the card.', true],
      ['Empty them and forget them', 'Fees can still be charged, and a forgotten account is easier to misuse.'],
    ],
    take: 'An account you don’t use isn’t free. It’s just quiet.',
  },
  notes: ['That was the rule before July 2026, and it may still apply at non-bank machines.', null, 'RM10 is one bank’s fee for cash overseas.'],
  checks: [
    { q: 'Which account was designed to have very few charges?', options: ['A premium account', 'A Basic Savings Account', 'A joint account'], answer: 1, why: 'Ask for it by name. Banks don’t always mention it.', notes: ['Those usually come with conditions.', null, 'Joint is about who owns it, not what it costs.'] },
    { q: 'You want to close an old account. What should you check first?', options: ['If anything is still paid from it automatically', 'If the app has a nice design', 'If your friends use that bank'], answer: 0, why: 'A failed payment could mean a late charge somewhere else.', notes: [null, 'That doesn’t matter when you’re leaving.', 'That doesn’t change your fees.'] },
  ],
  action: 'Search for “fee” or “caj” in your bank app’s history.',
}

export const PIDM: Lesson = {
  hook: '“What if my bank goes bankrupt?”',
  terms: ['pidm', 'member-bank', 'unit-trust', 'deposit'],
  see: ['RM250,000, but counted how?', 'Protected, and not protected'],
  use: ['What PIDM does not do', 'E-wallets and insurance'],
  try: {
    title: 'How much would be protected?',
    lead: 'Move the sliders. Watch what happens when one bank holds too much.',
    inputs: [
      { key: 'save', label: 'Bank A, savings', start: 80000, min: 0, max: 400000, step: 10000, unit: 'RM' },
      { key: 'fd', label: 'Bank A, fixed deposit', start: 220000, min: 0, max: 400000, step: 10000, unit: 'RM' },
      { key: 'other', label: 'Bank B, savings', start: 100000, min: 0, max: 400000, step: 10000, unit: 'RM' },
    ],
    run: ({ save, fd, other }) => {
      const a = save + fd, inA = Math.min(a, 250000), inB = Math.min(other, 250000), over = a + other - inA - inB
      return {
        shape: 'split',
        parts: [
          { label: 'Protected at Bank A', value: inA, text: rm0(inA), tone: 'forest' },
          { label: 'Protected at Bank B', value: inB, text: rm0(inB), tone: 'gold' },
          { label: 'Above the limit', value: over, text: rm0(over), tone: 'clay' },
        ],
        big: [rm0(over), 'above the limit'],
        sum: [`Bank A: ${rm0(save)} + ${rm0(fd)} = ${rm0(a)}, protected up to RM250,000`, `Bank B: ${rm0(other)}, protected up to RM250,000`, `Protected in total: ${rm0(inA + inB)}`],
        say: over === 0 ? 'Everything is within the limits. That is where nearly every student is.' : 'Moving some of it to another member bank would bring it under a separate limit.',
      }
    },
    note: 'For one person’s conventional deposits at two member banks. Joint, trust and Islamic accounts have separate limits.',
  },
  you: {
    when: 'Opening a savings account, or helping your parents with theirs.',
    watch: 'Something sold inside a bank that isn’t a deposit.',
    next: 'Look for your bank’s name on PIDM’s member list.',
  },
  decide: {
    setup: 'A bank officer shows your aunt something that “pays more than a fixed deposit and is just as safe”. It’s a unit trust. What should she ask?',
    options: [
      ['“Is this a deposit, and does PIDM protect it?”', 'Right. For a unit trust, the honest answer is no. Then she can decide knowing that.', true],
      ['“How much more does it pay?”', 'Useful, but second. First find out what could be lost.'],
      ['Nothing. It’s a bank, so it’s safe', 'Banks sell investments too. The building doesn’t protect them.'],
    ],
    take: 'Ask what it is, not where it’s sold.',
  },
  notes: ['They’re added together at the same bank.', null, 'There is: RM250,000.'],
  checks: [
    { q: 'You were tricked into transferring RM500 to a scammer. Will PIDM pay you back?', options: ['Yes, up to RM250,000', 'No', 'Only if it was a savings account'], answer: 1, why: 'PIDM is for bank failures. For a scam, call your bank or 997 quickly.', notes: ['The limit is for when a bank fails.', null, 'The type of account doesn’t change that.'] },
    { q: 'You have RM300 in an e-wallet, and the e-wallet company closes. Does PIDM cover that?', options: ['Yes, like a bank account', 'No, an e-wallet company isn’t a member bank', 'Yes, but only half'], answer: 1, why: 'E-wallet money isn’t a deposit. The rules on keeping customers’ money separately are what protect it.', notes: ['An e-wallet balance isn’t a bank deposit.', null, 'There’s no such rule.'] },
  ],
  action: 'Open your bank’s website and look for the PIDM logo at the bottom.',
}

export const IDENTITY: Lesson = {
  hook: '“Your loan is approved!” What loan?',
  terms: ['phishing', 'sim-swap', 'ccris', 'credit-report'],
  see: ['How they get your details', 'Signs that someone is being you'],
  use: ['The first 24 hours', 'If your MyKad is gone', 'When a company leaks your data'],
  spot: {
    title: 'Would you fill in this form?',
    from: 'Form from “Sunny Café Hiring Team”',
    lines: [
      ['Weekend crew wanted. RM12 an hour, near campus.'],
      ['Full name and phone number'],
      ['Which days can you work?'],
      ['Photo of your MyKad, front and back', 'An employer needs this after hiring you, not on a first form.'],
      ['A selfie holding your MyKad', 'This is what apps ask for when they open an account or a loan in your name.'],
      ['Online banking username, for your salary', 'Salary needs an account number at most, and only once you’re hired. Never a login.'],
      ['Your mother’s full name', 'Banks often use this as a security question.'],
      ['Form closes tonight!', 'Hurrying you is meant to stop you from checking.'],
    ],
    after: 'Each question looks harmless alone. Together, they’re enough to pretend to be you.',
  },
  you: {
    when: 'Job forms, room rentals, giveaways and “free membership” sign-ups.',
    watch: 'A phone that suddenly has no signal, or letters about money you never borrowed.',
    next: 'Get your credit report, and look for anything you don’t recognise.',
  },
  decide: {
    setup: 'A landlord you’ve never met wants a photo of your MyKad before you can view the room. What do you do?',
    options: [
      ['Send it, you really want the room', 'Now a stranger has your MyKad, and you haven’t even seen a door.'],
      ['Offer to show it in person, after the viewing', 'Right. And when you do give a copy, write the purpose and date across it.', true],
      ['Send a friend’s MyKad', 'Please don’t. That gives your friend the same problem.'],
    ],
    take: 'See the room, meet the person, then share a marked copy.',
  },
  notes: ['Silence lets the debt grow in your name.', null, 'Paying can look as if you accept the loan.'],
  checks: [
    { q: 'Your phone loses signal in your own room, and stays that way. What could it be?', options: ['Always just bad weather', 'Possibly a SIM swap', 'A full memory'], answer: 1, why: 'Someone may have moved your number, so they get your codes. Call your phone company from another phone.', notes: ['It may be harmless, but check quickly.', null, 'Storage doesn’t affect your signal.'] },
    { q: 'Who can correct a wrong loan record in CCRIS?', options: ['The lender that reported it', 'The police', 'Your university'], answer: 0, why: 'CCRIS shows what lenders send. So write to the lender, with your police report.', notes: [null, 'A police report supports your case, but the record belongs to the lender.', 'It isn’t part of this system.'] },
  ],
  action: 'Look through your chats for old MyKad photos you sent, and delete them.',
}
