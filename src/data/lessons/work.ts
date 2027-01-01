import { rm, rm0 } from '../../lib/format'
import type { Lesson } from './types'

const r2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100

/** Resident rates for Year of Assessment 2025, as listed in the income tax guide: [up to, rate %]. */
const BANDS: [number, number][] = [[5000, 0], [20000, 1], [35000, 3], [50000, 6], [70000, 11]]
/** Tax on a year of pay with only two reliefs: RM9,000 for yourself and EPF up to RM4,000. */
export function simpleTax(pay: number) {
  const epf = Math.min(4000, pay * 0.11), chargeable = Math.max(0, pay - 9000 - epf)
  let tax = 0, from = 0
  for (const [to, rate] of BANDS) {
    tax += (Math.max(0, Math.min(chargeable, to) - from) * rate) / 100
    from = to
  }
  const rebate = chargeable <= 35000 ? Math.min(400, tax) : 0
  return { epf: r2(epf), chargeable: r2(chargeable), before: r2(tax), rebate: r2(rebate), tax: r2(tax - rebate) }
}

export const PAYSLIP: Lesson = {
  hook: 'Payday, finally',
  terms: ['basic', 'gross', 'net', 'deduction', 'epf', 'socso', 'eis', 'pcb', 'lhdn'],
  use: ['How to read your payslip, line by line', 'If something looks wrong', 'Before you say yes to a salary'],
  try: {
    title: 'From your offer to your bank',
    lead: 'Change the pay and watch each deduction come off.',
    inputs: [
      { key: 'basic', label: 'Basic salary', start: 2500, min: 1700, max: 4000, step: 50, unit: 'RM' },
      { key: 'extra', label: 'Fixed allowance', start: 200, min: 0, max: 600, step: 50, unit: 'RM' },
    ],
    run: ({ basic, extra }) => {
      const gross = basic + extra, epf = Math.round(gross * 0.11), socso = Math.round(gross * 0.005), eis = Math.round(gross * 0.002), net = gross - epf - socso - eis
      return {
        shape: 'split',
        parts: [
          { label: 'Net pay', value: net, text: rm0(net), tone: 'forest' },
          { label: 'EPF', value: epf, text: rm0(epf), tone: 'gold' },
          { label: 'SOCSO and EIS', value: socso + eis, text: rm0(socso + eis), tone: 'clay' },
        ],
        big: [`≈ ${rm0(net)}`, 'net pay'],
        sum: [`${rm0(basic)} + ${rm0(extra)} = ${rm0(gross)} gross`, `EPF 11% ≈ ${rm0(epf)}`, `SOCSO 0.5% ≈ ${rm0(socso)}, EIS 0.2% ≈ ${rm0(eis)}`, `${rm0(gross)} − ${rm0(epf + socso + eis)} ≈ ${rm0(net)} net`],
        say: 'The EPF part is still your money. It goes into your own retirement savings.',
      }
    },
    note: 'For a Malaysian under 60. Without PCB or LINDUNG 24 Jam. Real amounts use wage tables, so yours will differ a little.',
  },
  you: {
    when: 'Your first internship, part-time job or full-time salary.',
    watch: 'A deduction you don’t recognise, missing overtime, or EPF that never reaches your account.',
    next: 'Match your payslip to your contract, then to your bank account.',
  },
  decide: {
    setup: 'Your offer says RM2,500 basic. A room you like costs RM1,200 a month, and the agent wants an answer today. What do you check first?',
    options: [
      ['RM2,500 minus RM1,200, so RM1,300 left. Take it', 'That uses basic pay. After deductions, less than RM2,500 reaches your bank.'],
      ['Work out your net pay, then see what’s left', 'Strong choice. Net pay is the number to budget with. Now you can see whether the rent really fits.', true],
      ['Ask for overtime to cover it', 'Overtime isn’t promised every month, so it’s risky to build rent on it.'],
    ],
    take: 'Ask whether an offer is basic or gross, then plan with net.',
  },
  notes: ['Basic salary is before extras and before deductions.', 'Gross pay is what you earn, but deductions still come off.', null],
  checks: [
    { q: 'True or false: the EPF line on your payslip is money you’ve lost.', options: ['True', 'False'], answer: 1, why: 'Your share and your employer’s share are both credited to your own EPF account.', notes: ['You can’t spend it now, but it’s still yours.', null] },
    { q: 'Your payslip shows a deduction called “misc”. What should you do?', options: ['Ignore it', 'Ask HR, in writing, what it is', 'Quit'], answer: 1, why: 'Employers can only make deductions the law allows, and your wage statement must show them.', notes: ['Small unexplained lines can repeat every month.', null, 'Start with a polite question. It may have a simple answer.'] },
  ],
  action: 'Save your latest payslip as a PDF, and circle the net pay.',
}

export const SOCSO: Lesson = {
  hook: 'Two lines nobody reads',
  terms: ['socso', 'eis', 'invalidity', 'jsa', 'assumed-wage'],
  see: ['SOCSO and EIS side by side'],
  use: ['How to claim'],
  try: {
    title: 'If a job ends, what could EIS pay?',
    lead: 'The Job Search Allowance falls over time. Here are the first two months.',
    inputs: [{ key: 'wage', label: 'Assumed monthly wage', start: 2000, min: 1700, max: 5000, step: 100, unit: 'RM' }],
    run: ({ wage }) => ({
      shape: 'bars',
      parts: [
        { label: 'Your wage before', value: wage, text: rm0(wage), tone: 'beige' },
        { label: 'First month, 80%', value: wage * 0.8, text: rm0(wage * 0.8), tone: 'forest' },
        { label: 'Second month, 50%', value: wage * 0.5, text: rm0(wage * 0.5), tone: 'gold' },
      ],
      big: [rm0(wage * 0.8), 'first month, if approved'],
      sum: [`${rm0(wage)} × 80% = ${rm0(wage * 0.8)}`, `${rm0(wage)} × 50% = ${rm0(wage * 0.5)}`],
      say: 'After that it drops further, and it’s paid for three to six months in all. It buys time, not a full salary.',
    }),
    note: 'A rough guide. PERKESO decides every claim using its own assumed wage and conditions.',
  },
  you: {
    when: 'Both can appear on your very first payslip.',
    watch: 'Deadlines. You have 60 days to apply for EIS after losing a job.',
    next: 'Keep six months of payslips, and report any work accident the same day.',
  },
  decide: {
    setup: 'You slip on the way to work and hurt your wrist. It looks minor and you’re already late. What do you do?',
    options: [
      ['Carry on and mention it if it gets worse', 'If it does get worse, there’s no record of when or how it happened.'],
      ['Get it checked, tell your employer today, and keep the receipts', 'Strong choice. Travel between home and work can be covered, and you’ll have what a claim needs.', true],
      ['Assume SOCSO only covers the office', 'A common myth. It can also cover travel between home and work.'],
    ],
    take: 'Report it the same day, even when it looks small.',
  },
  notes: [null, 'Six months is too late. You would have missed it.', 'There is one, and it’s short.'],
  checks: [
    { q: 'You resign because you’d like a break. Can you claim EIS?', options: ['Yes, always', 'No, resigning by choice isn’t covered', 'Only for one month'], answer: 1, why: 'EIS is for losing a job. Resigning by choice, a contract that simply ends and retirement are not covered.', notes: ['It depends on why the job ended.', null, 'There’s no one-month version for resigning by choice.'] },
    { q: 'Which scheme could help if you’re hurt on the way to work?', options: ['SOCSO', 'EIS', 'Neither'], answer: 0, why: 'SOCSO’s Employment Injury Scheme covers accidents at work and on the way between home and work.', notes: [null, 'EIS is for losing your job.', 'Travel between home and work can be covered.'] },
  ],
  action: 'Save PERKESO’s number, 1-300-22-8000, in your phone.',
}

export const TAX: Lesson = {
  hook: 'Three letters, one question',
  terms: ['pcb', 'chargeable', 'relief', 'rebate', 'lhdn'],
  see: ['Reliefs and rebates: not the same thing'],
  use: ['Filing, in simple steps'],
  try: {
    title: 'Would this salary be taxed?',
    lead: 'Slide to a yearly income and follow the sum.',
    inputs: [{ key: 'pay', label: 'Yearly pay from a job', start: 36000, min: 0, max: 72000, step: 1000, unit: 'RM' }],
    run: ({ pay }) => {
      const t = simpleTax(pay), off = Math.min(pay, 9000 + t.epf)
      return {
        shape: 'split',
        parts: [
          { label: 'Reliefs', value: off, text: rm0(off), tone: 'beige' },
          { label: 'Chargeable income', value: t.chargeable, text: rm0(t.chargeable), tone: 'forest' },
        ],
        big: [rm(t.tax), 'tax for the year'],
        sum: [`${rm0(pay)} − RM9,000 relief − ${rm0(t.epf)} EPF`, `= ${rm0(t.chargeable)} chargeable income`, `Tax on that: ${rm(t.before)}`, `Rebate: ${rm(t.rebate)}`],
        say: t.tax === 0 ? 'No tax to pay at this level. You may still need to file, for example to claim back PCB.' : 'Only the income left after reliefs is taxed, one slice at a time.',
      }
    },
    note: 'For one resident with job income only. Uses 2025 rates and two reliefs, so a real bill may be lower.',
  },
  you: {
    when: 'Internship pay, a part-time job, tutoring or content creation.',
    watch: 'Thinking that being a student means you’re exempt. What matters is how much you earn.',
    next: 'Keep payslips, your EA form and education receipts in one folder.',
  },
  decide: {
    setup: 'You interned for three months and RM60 of PCB was taken from your pay. Your income for the year was tiny. A text message offers a “tax refund” link. What do you do?',
    options: [
      ['Tap the link and enter your bank details', 'Refund messages are classic scam bait. Never sign in through a link in a message.'],
      ['Type LHDN’s MyTax address yourself and file a return', 'Strong choice. Filing is how overpaid PCB comes back to you.', true],
      ['Forget it, RM60 isn’t worth the trouble', 'It’s your money. Filing a return is how you claim it back.'],
    ],
    take: 'PCB is an early payment, not an extra tax. Filing a return settles the difference.',
  },
  notes: ['Nothing is returned until you file.', null, 'You can. That’s what the return is for.'],
  checks: [
    { q: 'Your income moves into a higher tax band. What gets the higher rate?', options: ['All of your income', 'Only the slice inside that band', 'Nothing until next year'], answer: 1, why: 'Malaysia uses bands, so a higher rate only applies to the income inside that band.', notes: ['A raise can’t make all your earlier income taxed more.', null, 'The bands apply to this year’s income.'] },
    { q: 'What’s the difference between a relief and a rebate?', options: ['They’re the same', 'A relief lowers taxed income. A rebate cuts the bill', 'A rebate is only for companies'], answer: 1, why: 'Reliefs come off before tax is worked out. A rebate comes off the tax itself.', notes: ['They work at different steps of the sum.', null, 'Individuals can get one too, if their chargeable income is low enough.'] },
  ],
  action: 'Start one “Tax” folder on your phone for payslips and receipts.',
}

export const PRICING: Lesson = {
  hook: '“It’s quick, right?”',
  terms: ['buffer', 'profit', 'invoice', 'ssm', 'lhdn'],
  see: ['What that looks like for four students'],
  use: ['Deposits, terms and invoices', 'Living with irregular income'],
  try: {
    title: 'Price your next job',
    lead: 'Count every hour, including messages, travel and changes.',
    inputs: [
      { key: 'hours', label: 'All hours', start: 7, min: 1, max: 20, unit: 'hours' },
      { key: 'rate', label: 'Hourly rate', start: 25, min: 9, max: 80, unit: 'RM' },
      { key: 'costs', label: 'Costs', start: 30, min: 0, max: 200, step: 5, unit: 'RM' },
    ],
    run: ({ hours, rate, costs }) => {
      const work = hours * rate, base = work + costs, buffer = Math.round(base * 0.1), price = base + buffer
      return {
        shape: 'split',
        parts: [
          { label: 'Your time', value: work, text: rm0(work), tone: 'forest' },
          { label: 'Costs', value: costs, text: rm0(costs), tone: 'clay' },
          { label: 'Buffer', value: buffer, text: rm0(buffer), tone: 'gold' },
        ],
        big: [rm0(price), 'your quote'],
        sum: [`${hours} × ${rm0(rate)} = ${rm0(work)}`, `${rm0(work)} + ${rm0(costs)} costs = ${rm0(base)}`, `+ 10% buffer ≈ ${rm0(price)}`],
        say: `At a RM100 offer, you’d really earn ${rm(Math.max(0, (100 - costs) / hours))} an hour.`,
      }
    },
    note: 'Illustrative only. RM25 is an example rate, not a market rate.',
  },
  you: {
    when: 'The first time a friend, club or small shop asks, “How much do you charge?”',
    watch: 'Unlimited changes, no deposit and jobs that land in exam week.',
    next: 'Write one message you can reuse: what’s included, the price, the date and when you’re paid.',
  },
  decide: {
    setup: 'Your quote is RM225. The club says, “Our budget is only RM150.” What do you say?',
    options: [
      ['Okay, RM150 for the same work', 'You keep the client, but the hours and costs haven’t shrunk. Only your pay has.'],
      ['For RM150 I can do a smaller package', 'Strong choice. A smaller budget gets a smaller job, and both sides feel it’s fair.', true],
      ['No, take it or leave it', 'You’re allowed to, but offering a smaller option often saves the job.'],
    ],
    take: 'If a client’s budget is smaller, make the job smaller. Don’t just cut your price.',
  },
  notes: ['That leaves out most of your hours.', 'That covers your time but not your costs.', null],
  checks: [
    { q: 'You’re paid RM100. Costs were RM30 and the job took 7 hours. What did you earn an hour?', options: ['RM10', 'RM14', 'RM25'], answer: 0, why: 'RM100 − RM30 = RM70, and RM70 ÷ 7 hours = RM10.', notes: [null, 'That forgets to take off the RM30 of costs.', 'That’s the rate you wanted, not what the job paid.'] },
    { q: 'How should you budget when your income changes every month?', options: ['Use your best month', 'Use your lowest normal month', 'Don’t budget at all'], answer: 1, why: 'If a slow month is covered, a good month becomes savings instead of a rescue.', notes: ['Your bills would fail in every slower month.', null, 'Irregular income needs a plan even more.'] },
  ],
  action: 'Time your next job from the first message to the last edit.',
}

export const FREELANCING: Lesson = {
  hook: 'Congratulations, boss',
  terms: ['profit', 'invoice', 'ssm', 'lhdn', 'relief', 'epf', 'socso'],
  see: ['Which expenses can you deduct?'],
  use: ['Bookkeeping, the simple version', 'Do you need to register with SSM?', 'Getting paid, and getting protected'],
  try: {
    title: 'What’s left to tax?',
    lead: 'You’re taxed on profit, not on every ringgit that comes in.',
    inputs: [
      { key: 'income', label: 'Freelance income for the year', start: 9600, min: 1000, max: 40000, step: 200, unit: 'RM' },
      { key: 'costs', label: 'Costs only for work', start: 1300, min: 0, max: 8000, step: 100, unit: 'RM' },
    ],
    run: ({ income, costs }) => {
      const profit = Math.max(0, income - costs), left = Math.max(0, profit - 9000)
      return {
        shape: 'split',
        parts: [
          { label: 'Work costs', value: Math.min(costs, income), text: rm0(costs), tone: 'clay' },
          { label: 'Individual relief', value: Math.min(profit, 9000), text: rm0(Math.min(profit, 9000)), tone: 'beige' },
          { label: 'Left to tax', value: left, text: rm0(left), tone: 'forest' },
        ],
        big: [rm0(left), 'left to tax'],
        sum: [costs > income ? `${rm0(income)} − ${rm0(costs)} = a loss, so no profit` : `${rm0(income)} − ${rm0(costs)} = ${rm0(profit)} profit`, `${rm0(profit)} − RM9,000 relief = ${rm0(left)}`],
        say: left ? 'This part goes through the tax bands. Good records keep it honest, and can keep it lower.' : 'Nothing left to tax here. You still keep your records and file Form B.',
      }
    },
    note: 'Assumes no other income, one relief for 2026 income, and costs that were only for work.',
  },
  you: {
    when: 'The first time someone pays you directly for a video, a design or a class.',
    watch: 'Mixing work money with personal money. In a year you won’t remember what “thanks bro RM80” was for.',
    next: 'Start one sheet today: date, client, what it was for, money in, money out.',
  },
  decide: {
    setup: 'A brand pays you RM300 in cash for a video and says, “No need to record this one.” What do you do?',
    options: [
      ['Agree, cash doesn’t count', 'Income is income, whether it arrives by cash, transfer or e-wallet.'],
      ['Write it down and keep a copy of your invoice', 'Strong choice. Your record shows the income, and supports the costs you set against it.', true],
      ['Wait until tax season to sort it out', 'By then, the date, the client and the receipts are hard to find.'],
    ],
    take: 'You are taxed on profit, so good records can lower your bill as well as keep it correct.',
  },
  notes: ['That’s income, before taking off your costs.', null, 'That’s what you spent, not what you made.'],
  checks: [
    { q: 'Which of these can usually be deducted?', options: ['A new outfit worn in one video', 'Website costs for the business', 'Travel from home to your workplace'], answer: 1, why: 'A cost must be wholly and exclusively for earning that income.', notes: ['Personal spending isn’t deductible.', null, 'LHDN does not count home-to-work travel.'] },
    { q: 'True or false: registering with SSM also registers you for tax.', options: ['True', 'False'], answer: 1, why: 'They are separate. SSM registers the business. LHDN handles your tax.', notes: ['You need to deal with each one.', null] },
  ],
  action: 'Record your last three freelance payments in one sheet.',
}
