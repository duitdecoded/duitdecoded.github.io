import { payoff, flatLoan } from '../../lib/calc'
import { rm, rm0 } from '../../lib/format'
import type { Lesson } from './types'

export const CCRIS: Lesson = {
  hook: '“We just need to check your CCRIS.”',
  terms: ['ccris', 'credit-report', 'credit-agency', 'arrears'],
  see: ['How one late payment travels'],
  use: ['How to check your own record', 'Found a mistake?'],
  try: {
    title: 'How long does a late month show?',
    lead: 'CCRIS keeps 12 months. Move time forward and watch.',
    inputs: [
      { key: 'late', label: 'Months paid late, in a row', start: 3, min: 1, max: 6, unit: 'months' },
      { key: 'ago', label: 'Months paid on time since then', start: 4, min: 0, max: 14, unit: 'months' },
    ],
    run: ({ late, ago }) => {
      const seen = Math.max(0, Math.min(late, 12 - ago)), good = Math.min(ago, 12), rest = 12 - seen - good
      return {
        shape: 'bars',
        parts: [
          { label: 'Late months still showing', value: seen, text: `${seen}`, tone: 'clay' },
          { label: 'On-time months since then', value: good, text: `${good}`, tone: 'forest' },
          { label: 'Months before the trouble', value: rest, text: `${rest}`, tone: 'beige' },
        ],
        big: [`${seen} of 12`, seen === 1 ? 'month still shows as late' : 'months still show as late'],
        sum: ['The report always covers the last 12 months', `${good} on time + ${seen} late + ${rest} earlier = 12`],
        say: seen === 0 ? 'The late months have dropped out of the 12-month window.' : ago === 0 ? 'Start paying on time now, and each month pushes the old ones further back.' : `After ${12 - ago} more on-time ${12 - ago === 1 ? 'month' : 'months'}, all of them will be gone.`,
      }
    },
    note: 'A simple picture of a 12-month window. The exact month depends on when your lender sends its update.',
  },
  you: {
    when: 'Your first car loan, credit card or PTPTN repayment.',
    watch: 'Small payments you forget. A few months of arrears can show up just when you need a loan.',
    next: 'Check your own record before a big application. Your CCRIS report is free.',
  },
  decide: {
    setup: 'Someone on Telegram says they can delete your late payments from CCRIS for RM300. What do you do?',
    options: [
      ['Pay. RM300 is cheap for a clean record', 'Only the lender that reported an entry can change it. Your RM300 would buy nothing, and they may ask for your IC and bank details next.'],
      ['Block them, and talk to your lender about the arrears', 'Right. Catch up or ask for a new plan. The old months drop off after 12 months.', true],
      ['Stop borrowing forever', 'You don’t need to go that far. Paying on time is enough to rebuild a record.'],
    ],
    take: 'A true record can’t be bought away. It can only be outgrown.',
  },
  notes: ['Paying adds a good month. It doesn’t delete the old ones.', null, 'CCRIS has no blacklist, and nothing in the report stays forever.'],
  checks: [
    { q: 'There’s a loan in your CCRIS report that isn’t yours. Who do you contact first?', options: ['The lender named beside it', 'CTOS', 'The police'], answer: 0, why: 'Only the institution that reported the information can correct it in CCRIS.', notes: [null, 'CTOS can show CCRIS data, but it can’t edit it.', 'You may need a police report if someone used your identity. The lender still has to fix the entry.'] },
    { q: 'True or false: checking your own CTOS report lowers your score.', options: ['True', 'False'], answer: 1, why: 'CTOS says looking at your own report has no effect on your score.', notes: ['It’s applications sent to lenders that leave a mark.', null] },
  ],
  action: 'List every loan or card in your name, and the day each payment is due.',
}

export const DEBT: Lesson = {
  hook: '“Minimum payment: RM100.”',
  terms: ['minimum-payment', 'interest', 'dmp', 'ccris'],
  see: ['How interest eats your payment', 'Two ways to attack several debts'],
  use: ['A plan you can start tonight', 'When the sums no longer work'],
  try: {
    title: 'How long until it’s gone?',
    lead: 'Compare the minimum with a fixed amount you choose.',
    inputs: [
      { key: 'owe', label: 'What you owe', start: 2000, min: 200, max: 10000, step: 100, unit: 'RM' },
      { key: 'rate', label: 'Interest a year', start: 18, min: 12, max: 18, step: 1, unit: '%' },
      { key: 'pay', label: 'Your fixed payment a month', start: 200, min: 50, max: 1000, step: 10, unit: 'RM' },
    ],
    run: ({ owe, rate, pay }) => {
      const a = payoff(owe, rate), b = payoff(owe, rate, pay), long = (m: number) => (m < 12 ? `${m} ${m === 1 ? 'month' : 'months'}` : `${Math.floor(m / 12)} ${m < 24 ? 'year' : 'years'}${m % 12 ? ` ${m % 12} ${m % 12 === 1 ? 'month' : 'months'}` : ''}`)
      if (!b.clears) return {
        shape: 'bars',
        parts: [{ label: 'One month of interest', value: owe * rate / 1200, text: rm(owe * rate / 1200), tone: 'clay' }, { label: 'Your payment', value: pay, text: rm0(pay), tone: 'forest' }],
        big: ['Never', 'at this payment'],
        sum: [`Interest: ${rm0(owe)} × ${rate}% ÷ 12 = ${rm(owe * rate / 1200)} a month`, `You pay ${rm0(pay)}`],
        say: 'Your payment doesn’t even cover the interest, so the debt keeps growing. Try a bigger amount.',
      }
      return {
        shape: 'bars',
        parts: [
          { label: 'Interest: only the minimum', value: a.interest, text: rm0(a.interest), tone: 'clay' },
          { label: `Interest: ${rm0(pay)} every month`, value: b.interest, text: rm0(b.interest), tone: 'forest' },
        ],
        big: [long(b.months), `to clear it with ${rm0(pay)} a month`],
        sum: [`First month’s interest: ${rm0(owe)} × ${rate}% ÷ 12 = ${rm(owe * rate / 1200)}`, `Only the minimum: ${long(a.months)}`, `${rm0(pay)} a month: ${long(b.months)}`],
        say: b.interest < a.interest - 1 ? `The fixed payment saves you about ${rm0(a.interest - b.interest)} in interest.` : 'This payment is close to the minimum, or below it at the start. A higher one would save you more.',
      }
    },
    note: 'An illustration: interest charged monthly, minimum of 5% or RM50, no new spending and no fees. Your bank works this out daily and may differ.',
  },
  you: {
    when: 'A card bill you can’t pay in full, or several small instalments at once.',
    watch: 'The minimum shrinking each month. It feels like relief, but it stretches the debt.',
    next: 'Write down each debt with its balance, rate and due date. Then choose one to attack.',
  },
  decide: {
    setup: 'You have RM300 spare this month. Your card has RM900 at 18%. You also owe RM200 on a 0% phone plan that’s due next month. What now?',
    options: [
      ['Put the spare RM300 on the card, and pay the phone when it’s due', 'Good. The card is the one charging you. The phone plan costs nothing extra as long as you’re on time.', true],
      ['Split it in half to be fair', 'It works, but RM150 is sitting on a debt that charges you nothing.'],
      ['Keep the RM300 and pay both minimums', 'Having some cash is useful. Still, the card interest keeps running on the full RM900.'],
    ],
    take: 'Keep everything on time first. Then send the extra to the debt that costs the most.',
  },
  notes: ['On time is good. But the minimum is what makes it slow.', null, 'The debt would still be there, with more on top.'],
  checks: [
    { q: 'You owe RM1,000 at 18% a year. About how much interest is one month?', options: ['RM1.80', 'RM15', 'RM180'], answer: 1, why: 'RM1,000 × 18% = RM180 a year. Divide by 12 and it’s RM15 a month.', notes: ['Check the decimal point: that’s 0.18%.', null, 'That’s a whole year of interest.'] },
    { q: 'True or false: AKPK’s programme cancels part of your debt.', options: ['True', 'False'], answer: 1, why: 'It rearranges repayments so that you can manage them. You still repay what you owe.', notes: ['AKPK says the goal is to make repayment realistic, not to cancel it.', null] },
  ],
  action: 'Raise one repayment by RM20, and keep it there.',
}

export const PTPTN: Lesson = {
  hook: '“No letter yet. Nothing to pay?”',
  terms: ['ujrah', 'flat-rate', 'arrears', 'ccris'],
  see: ['What is ujrah?', 'How the 10% discount works'],
  use: ['Help if your salary is low in 2027', 'Cannot afford the instalment?', 'First-class degree?'],
  try: {
    title: 'What could your instalment be?',
    lead: 'Uses PTPTN’s formula: balance × 1% × years.',
    inputs: [
      { key: 'owe', label: 'What you owe', start: 19400, min: 2000, max: 80000, step: 200, unit: 'RM' },
      { key: 'years', label: 'Years to repay', start: 10, min: 1, max: 20, unit: 'years' },
    ],
    run: ({ owe, years }) => {
      const u = owe * 0.01 * years, each = (owe + u) / (years * 12), usual = owe <= 10000 ? 5 : owe <= 22000 ? 10 : owe <= 50000 ? 15 : 20
      return {
        shape: 'split',
        parts: [{ label: 'The loan itself', value: owe, text: rm0(owe), tone: 'forest' }, { label: 'Ujrah', value: u, text: rm0(u), tone: 'gold' }],
        big: [rm(each), 'a month'],
        sum: [`Ujrah: ${rm0(owe)} × 1% × ${years} = ${rm0(u)}`, `Total: ${rm0(owe)} + ${rm0(u)} = ${rm0(owe + u)}`, `Divide by ${years * 12} months = ${rm(each)}`],
        say: years > usual ? `That’s longer than the usual ${usual} years for this amount. The monthly sum is smaller, but you pay more ujrah.` : years < usual ? `Faster than the usual ${usual} years for this amount. It costs more each month and less in total.` : `${usual} years is the usual period for this amount.`,
      }
    },
    note: 'An estimate with PTPTN’s published formula. Your own schedule in myPTPTN is the one that counts.',
  },
  you: {
    when: 'The year after you graduate, often before your salary has settled.',
    watch: 'Month 13. Ujrah and arrears can begin without any letter.',
    next: 'Log in to myPTPTN and write down your balance and your first due date.',
  },
  decide: {
    setup: 'It’s February 2027. You earn RM2,300 before deductions and your PTPTN instalment is RM180. Money is tight. What do you do?',
    options: [
      ['Pay RM50 whenever you can', 'Without approval, anything below the instalment becomes arrears. Those months can show in CCRIS.'],
      ['Ignore it until you earn more', 'The loan doesn’t pause by itself. Arrears build up, and PTPTN can take action.'],
      ['Apply for the 2027 pause before 31 March', 'Right. At RM2,500 or below you can apply, and no ujrah is charged while it’s approved. You can still pay a little if you want to.', true],
    ],
    take: 'The help is real, but you have to ask for it.',
  },
  notes: ['The 12 months end with or without a letter.', null, 'Loans don’t disappear because the post is quiet.'],
  checks: [
    { q: 'You owe RM10,000 over 5 years at 1% flat. How much ujrah is that?', options: ['RM100', 'RM500', 'RM5,000'], answer: 1, why: 'RM10,000 × 1% × 5 years = RM500.', notes: ['That’s only one year.', null, 'That would be 10% a year.'] },
    { q: 'You pay RM200 by direct debit in June 2027, with no arrears. What does the 10% discount do?', options: ['Cuts your instalment to RM180', 'Sends RM20 to your bank account', 'Takes an extra RM20 off your balance'], answer: 2, why: 'Your instalment stays the same. The discount reduces what you still owe.', notes: ['The instalment doesn’t change.', 'It isn’t cash back.', null] },
  ],
  action: 'Set a calendar reminder for 12 months after your loan period ends.',
}

export const CARLOAN: Lesson = {
  hook: '“2.9%? That’s so cheap!”',
  terms: ['hire-purchase', 'flat-rate', 'eir', 'rule-78'],
  see: ['Flat rate and effective rate', 'Why early settlement is fairer now'],
  use: ['How to compare two offers', 'If you miss payments'],
  try: {
    title: 'What is that flat rate really?',
    lead: 'Turn a flat rate into the true yearly cost.',
    inputs: [
      { key: 'loan', label: 'Loan amount', start: 40000, min: 5000, max: 120000, step: 1000, unit: 'RM' },
      { key: 'flat', label: 'Flat rate a year', start: 3, min: 1, max: 10, step: 0.1, unit: '%' },
      { key: 'years', label: 'Years', start: 9, min: 1, max: 9, unit: 'years' },
    ],
    run: ({ loan, flat, years }) => {
      const x = flatLoan(loan, flat, years)
      return {
        shape: 'split',
        parts: [{ label: 'What you borrowed', value: loan, text: rm0(loan), tone: 'forest' }, { label: 'Interest', value: x.interest, text: rm0(x.interest), tone: 'clay' }],
        big: [`≈ ${x.effective.toFixed(1)}%`, 'effective rate a year'],
        sum: [`Interest: ${rm0(loan)} × ${flat}% × ${years} = ${rm0(x.interest)}`, `Total: ${rm0(loan + x.interest)}`, `Divide by ${years * 12} months = ${rm0(x.monthly)} a month`],
        say: `“${flat}% flat” costs the same as a normal loan at about ${x.effective.toFixed(1)}%. That’s the number to compare with other banks.`,
      }
    },
    note: 'Worked out from equal monthly payments, without fees. Banks’ own EIR figures may differ slightly.',
  },
  you: {
    when: 'Your first car or motorcycle, or when a relative asks you to take a loan in your name.',
    watch: 'The word “flat”, and an instalment that looks small only because it lasts 9 years.',
    next: 'Ask each bank for the EIR and the total repayment in writing.',
  },
  decide: {
    setup: 'It’s February 2027. You want a used car and the bank offers a loan that uses the Rule of 78. You hope to settle it early. What do you do?',
    options: [
      ['Sign, because all loans are the same now', 'Not yet. Banks may use the old method for new loans until 31 March 2027.'],
      ['Ask for a reducing balance loan, or try another bank', 'Right. If you plan to settle early, the method matters a lot.', true],
      ['Ask a friend with a good record to sign for you', 'Then your friend owes the bank. That’s a fast way to lose a friend.'],
    ],
    take: 'Ask how interest is counted, not only how much it is.',
  },
  notes: ['You can’t compare those two numbers directly.', null, 'The effective rate for 3% flat is higher than 5%.'],
  checks: [
    { q: 'You borrow RM20,000 at 4% flat for 5 years. How much interest is that?', options: ['RM800', 'RM4,000', 'RM2,000'], answer: 1, why: 'RM20,000 × 4% × 5 = RM4,000.', notes: ['That’s only one year.', null, 'That would be 2% a year.'] },
    { q: 'You’ve paid off 80% of the car’s cash price and then miss two payments. What does the lender need before taking the car?', options: ['Only a phone call to you', 'A court order and a written notice', 'Nothing'], answer: 1, why: 'Above 75%, the law asks for a court order as well as the notice.', notes: ['A call isn’t enough.', null, 'The law gives you protection. Use the time to talk to the bank.'] },
  ],
  action: 'If you have a car loan, find the agreement and check how many years are left.',
}

export const GUARANTOR: Lesson = {
  hook: '“Just sign here. It’s only a formality.”',
  terms: ['guarantor', 'social-guarantor', 'default', 'bankruptcy'],
  see: ['What a guarantor promises', 'Can a guarantor go bankrupt?'],
  use: ['How to say no and stay friends', 'Your rights as a social guarantor'],
  try: {
    title: 'What could land on the guarantor?',
    lead: 'The borrower stops paying, and the car is sold.',
    inputs: [
      { key: 'owed', label: 'Still owed on the loan', start: 25000, min: 1000, max: 100000, step: 1000, unit: 'RM' },
      { key: 'sold', label: 'The car sells for', start: 17000, min: 0, max: 100000, step: 1000, unit: 'RM' },
      { key: 'cost', label: 'Legal and other costs', start: 1000, min: 0, max: 10000, step: 500, unit: 'RM' },
    ],
    run: ({ owed, sold, cost }) => {
      const total = owed + cost, paid = Math.min(sold, total), left = total - paid
      return {
        shape: 'split',
        parts: [{ label: 'Covered by selling the car', value: paid, text: rm0(paid), tone: 'forest' }, { label: 'Still to be paid', value: left, text: rm0(left), tone: 'clay' }],
        big: [rm0(left), left > 0 ? 'that someone still has to pay' : 'left to pay'],
        sum: [`${rm0(owed)} + ${rm0(cost)} = ${rm0(total)}`, `The car covers ${rm0(paid)}`, `Left: ${rm0(left)}`],
        say: left > 0 ? 'The bank must try the borrower first. If that fails, it can come to you.' : 'This time the car covers it. Don’t count on that, because cars lose value.',
      }
    },
    note: 'A simplified example. Real cases involve notices, interest and legal steps.',
  },
  you: {
    when: 'A friend short before payday, or a relative buying a car.',
    watch: 'The words “only a formality”.',
    next: 'Decide on your own lending rule before anyone asks.',
  },
  decide: {
    setup: 'A close friend asks you to be a guarantor for a RM15,000 loan to open a stall. “Sign today, the bank is waiting.” What do you do?',
    options: [
      ['Sign. It’s a close friend', 'This is a business loan, so the protection for social guarantors wouldn’t apply. You could owe RM15,000.'],
      ['Say you won’t sign, and offer help with the business plan', 'Right. You’re protecting yourself and still showing up.', true],
      ['Sign, but ask them to promise on WhatsApp', 'The bank isn’t part of that chat. Your signature is what counts.'],
    ],
    take: 'Hurry is a reason to slow down.',
  },
  notes: ['You promised to pay if they don’t.', null, 'A guarantor doesn’t own anything.'],
  checks: [
    { q: 'How much should you lend to a friend?', options: ['Whatever they ask for', 'Only what you could afford to lose', 'Half of your savings'], answer: 1, why: 'Then a late repayment is annoying, not a disaster.', notes: ['Their need isn’t your limit.', null, 'That could empty your emergency fund.'] },
    { q: 'You agree to be a social guarantor. What must the bank give you before you sign the contract?', options: ['Five working days to think again', 'A discount on your own loan', 'Nothing'], answer: 0, why: 'It’s in Bank Negara’s rules for banks, along with a written explanation of your duties.', notes: [null, 'There’s no reward for guaranteeing.', 'You have rights. Use them.'] },
  ],
  action: 'Write your own lending rule in one sentence, and save it in your notes.',
}

export const MULES: Lesson = {
  hook: '“RM300 a week. You only need a bank account.”',
  terms: ['money-mule', 'otp', 'nsrc', 'account-freeze'],
  see: ['How students get recruited', 'What the law says'],
  use: ['How to stay out of it', 'Already involved?'],
  spot: {
    title: 'Would you take this job?',
    from: 'A WhatsApp message from an unknown number',
    lines: [
      ['Hi! We saw your profile on a student job page.'],
      ['Position: Payment Assistant. No experience or interview needed.', 'A job that handles money but needs no interview is strange.'],
      ['You receive customer payments in your own bank account.', 'A real company uses its own account.'],
      ['Keep 5% and send the rest to the accounts we give you.', 'That’s exactly what a money mule does.'],
      ['Pay is RM300 a week, and you can work from your phone.'],
      ['We also rent ATM cards, RM300 a month. PIN needed for verification.', 'Nobody has a good reason to need your card and your PIN.'],
      ['Please don’t tell your bank, they only make things slow.', 'They want to keep you away from the people who would stop it.'],
    ],
    after: 'This message is made up. Two of its lines are ordinary on purpose, because real scams mix normal sentences with the dangerous ones.',
  },
  you: {
    when: 'A job post, a friend of a friend, or a surprise transfer.',
    watch: 'Anyone who wants your account, your card or your OTP.',
    next: 'Check which accounts you still have. Close the ones you don’t use.',
  },
  decide: {
    setup: 'RM800 from a stranger appears in your account. A message says: “Sorry, wrong transfer! Please send it to this number instead.” It’s a different account. What do you do?',
    options: [
      ['Send it straight away. It isn’t yours', 'Kind, but you may have just moved stolen money to a new account.'],
      ['Leave it there, and tell your bank', 'Right. The bank can check it and return it properly.', true],
      ['Keep quiet and spend it', 'It’s not your money, and spending it can get you into trouble.'],
    ],
    take: 'Let the bank move the money. Not you.',
  },
  notes: ['Empty is what they want. They’ll fill it with stolen money.', null, 'The smallest fine in that section is RM10,000.'],
  checks: [
    { q: 'A friend asks you to receive RM5,000 from “a client” and pass it on. What’s the safest answer?', options: ['“Okay, but only once.”', '“No. Use your own account.”', '“Okay, for 5%.”'], answer: 1, why: 'You don’t know where the money comes from, and your name would be on the transfer.', notes: ['Once is enough.', null, 'Taking a cut makes it look worse.'] },
    { q: 'True or false: it’s only a problem if you knew the money was stolen.', options: ['True', 'False'], answer: 1, why: 'Lending out your account without a lawful purpose can be an offence by itself.', notes: ['Look at section 424B again. It’s about giving others the use of your account.', null] },
  ],
  action: 'Tell one younger friend or sibling: never rent out your bank account.',
}
