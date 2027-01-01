/** What Money Forecast says about the numbers. Each message needs its own evidence; without it, nothing is said. */
import { addDays, type Forecast, type Gap, type Maturity } from './forecast'
import { rm, rm0 } from './format'
import { daysBetween, planGoal, type Goal } from './goals'
import { summarise, type Month } from './money'

export const money = (n: number) => (Math.abs(n - Math.round(n)) < 0.005 ? rm0(n) : rm(n))
const SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
/** 25 Jan */
export const shortDate = (iso: string) => `${Number(iso.slice(8))} ${SHORT[Number(iso.slice(5, 7)) - 1]}`
export const inDays = (from: string, to: string) => { const n = daysBetween(from, to); return n === 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days` }
export const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`

export const MATURITY: Record<Maturity, { name: string; step: number }> = {
  limited: { name: 'Limited data', step: 1 }, early: { name: 'Early estimate', step: 2 }, developing: { name: 'Developing forecast', step: 3 }, established: { name: 'More established forecast', step: 4 },
}

/** One sentence on where the day-to-day estimate comes from. */
export function rateText({ rate, pattern }: Forecast): string {
  const a = rate.perDay === null ? '' : `About ${money(Math.round(rate.perDay * 100) / 100)} a day`
  switch (rate.from) {
    case 'own': return `${a}, from the weekly amount you typed.`
    case 'log': return `${a}, from ${plural(pattern.days, 'day')} of purchases you logged${pattern.days >= 21 ? '. The last two weeks count for more' : ''}.`
    case 'months': return `${a}, from your day-to-day totals in ${rate.months === 1 ? 'last month’s' : `${rate.months} past months’`} My Money.`
    case 'plan': return `${a}, from this month’s plan in My Money.`
    case 'budget': return `${a}, from the budgets you set in My Money.`
    case 'month': return `${a}, from what you’ve typed so far this month.`
    case 'few': return `${a}, from only ${plural(pattern.days, 'day')} of purchases. Expect this to change.`
    default: return 'Not estimated yet, so this forecast only counts payments and income.'
  }
}

export type TipLevel = 'high' | 'moderate' | 'low' | 'good'
export interface Tip { id: string; level: TipLevel; title: string; what: string; why: string; data: string; consider: string }

/** What the person's savings target, or their goals, still need this month. */
export function goalNeed(m: Month | undefined, goals: Goal[], today: string): number {
  const s = m ? summarise(m) : null
  const want = s && s.target > 0 ? s.target : goals.reduce((a, g) => a + planGoal(g, today).monthly, 0)
  return Math.max(0, Math.round((want - (s?.saved ?? 0)) * 100) / 100)
}

const names = (ls: string[]) => (ls.length > 2 ? `${ls[0]}, ${ls[1]} and ${ls.length - 2} more` : ls.join(' and '))

/** Problems worth acting on, most serious first. */
export function warnings(f: Forecast, need: number): Tip[] {
  const out: Tip[] = []
  const has = (g: Gap) => f.gaps.includes(g)
  const until = f.nextIncome && f.end === addDays(f.nextIncome, -1) ? `your next income on ${shortDate(f.nextIncome)}` : shortDate(f.end)
  // Without an income date, a later month looks emptier than it is.
  const unsure = has('basis') || (date(f.knownShort ?? f.runsOut) > f.today.slice(0, 7) && has('no-income-date'))

  if (f.knownShort) {
    const gap = Math.abs(Math.min(0, f.lowest.balance))
    out.push({
      id: 'known', level: unsure ? 'low' : 'high', title: unsure ? 'Payments may be more than your money' : 'Payments are more than your money',
      what: f.now < 0 ? `My Money already shows ${money(-f.now)} more going out than coming in.` : `Payments you’ve listed go past your money around ${shortDate(f.knownShort)}, before any day-to-day spending.`,
      why: f.atRisk.length ? `${names([...new Set(f.atRisk.map(e => e.label))])} may not be fully covered.` : `By ${shortDate(f.lowest.date)} you could be about ${money(gap)} short.`,
      data: `${money(f.now)} now, ${money(f.income)} expected and ${money(f.payments)} in payments by ${shortDate(f.end)}.${unsure ? ' Some details are missing, so this may change.' : ''}`,
      consider: 'Ask early whether a payment can move to after your next income. For debts you can’t keep up with, AKPK gives free advice.',
    })
  } else if (f.runsOut) {
    const weak = f.maturity === 'limited' && f.rate.from !== 'own'
    out.push({
      id: 'short', level: weak || unsure ? 'low' : 'moderate', title: weak ? 'Early sign: money may run short' : 'Your money may run out early',
      what: `At this pace, it may run out around ${shortDate(f.runsOut)}, before ${until}.`,
      why: f.atRisk.length ? `${names([...new Set(f.atRisk.map(e => e.label))])} may not be fully covered.` : `You could be about ${money(Math.abs(f.lowest.balance))} short by ${shortDate(f.lowest.date)}.`,
      data: rateText(f),
      consider: f.perDay ? `Around ${money(f.perDay)} a day would last. Or see if a payment can move.` : 'See if a payment can move, or if some spending can wait.',
    })
  } else if (need > 0 && f.balance < need && f.rate.perDay !== null) {
    out.push({
      id: 'goal', level: f.maturity === 'limited' ? 'low' : 'moderate', title: 'Your savings may fall behind',
      what: `About ${money(Math.max(0, f.balance))} may be left by ${shortDate(f.end)}.`,
      why: `Your savings target or goals still need ${money(need)} this month.`,
      data: `${money(f.payments)} in payments and about ${money(f.spending)} of day-to-day spending come first.`,
      consider: 'Save a smaller amount now, or give the goal a later date.',
    })
  }

  const guesses = f.events.filter(e => e.certainty === 'guess')
  if (guesses.length) out.push({
    id: 'guess', level: 'low', title: 'Still empty this month',
    what: `${names(guesses.map(e => e.label))}: ${money(guesses.reduce((a, e) => a + e.amount, 0))} last month, nothing typed this month.`,
    why: 'The forecast expects the same again, so your money isn’t counted as free.',
    data: 'Last month’s amounts in My Money.',
    consider: 'Type this month’s amount in My Money, or 0 if you don’t pay it any more.',
  })
  return out
}
const date = (iso: string | null) => (iso ?? '').slice(0, 7)

/** Useful observations. At most four, and only with enough records behind them. */
export function insights(f: Forecast, goals: Goal[], warned: Tip[] = []): Tip[] {
  const out: Tip[] = []
  const soon = f.events.filter(e => e.kind !== 'income' && e.certainty !== 'guess' && e.dated && daysBetween(f.today, e.date) <= 7)
  if (soon.length) {
    const e = soon[0], rest = soon.slice(1)
    out.push({
      id: 'soon', level: 'low', title: `${e.label} ${inDays(f.today, e.date)}`,
      what: `${money(e.amount)}${e.instalment ? ' instalment' : ''} on ${shortDate(e.date)}.${rest.length ? ` Another ${money(rest.reduce((a, x) => a + x.amount, 0))} follows within a week.` : ''}`,
      why: 'It is already taken off your forecast.', data: e.kind === 'bill' ? 'The payment you added.' : 'The payment day in My Money.', consider: 'Keep this amount aside until then.',
    })
  }
  const big = (c: { now: number; before: number }) => Math.abs(c.now - c.before) >= 10 && (c.now >= c.before * 1.25 || c.now <= c.before * 0.8)
  const { change, changes, busiest } = f.pattern
  const vs = (c: { now: number; before: number; weeks: number }) => `${money(c.now)} in the last 7 days, compared with ${c.weeks > 1 ? `an average of ${money(c.before)} over the ${c.weeks} weeks` : `${money(c.before)} the week`} before.`
  const up = changes.filter(c => big(c) && c.now > c.before && c.before > 0).sort((a, b) => (b.now - b.before) - (a.now - a.before))[0]
  if (up) out.push({ id: 'up', level: 'low', title: `${up.label} went up`, what: vs(up), why: `If it stays this way, that’s about ${money(Math.round(up.now - up.before))} more a week.`, data: 'Purchases you logged, without unusually big ones.', consider: 'Was it a one-off week? If so, nothing to do.' })
  if (change && big(change) && change.now < change.before) out.push({ id: 'down', level: 'good', title: 'You spent less this week', what: vs(change), why: 'Your money lasts longer at this pace.', data: 'Purchases you logged, without unusually big ones.', consider: 'You could set some of the difference aside.' })
  const goal = goals.map(g => ({ g, p: planGoal(g, f.today) })).find(x => x.p.status === 'active')
  if (goal && !warned.some(w => w.id !== 'guess') && f.balance - goal.p.weekly >= 0 && f.rate.perDay !== null) out.push({
    id: 'save', level: 'low', title: `Room for ${goal.g.name}?`,
    what: `Setting aside ${money(goal.p.weekly)} this week would change your forecast from ${money(f.balance)} to ${money(f.balance - goal.p.weekly)}.`,
    why: 'That is this week’s share of your goal.', data: 'Your goal in Goal Getter and this forecast.', consider: 'Try it in What If below first.',
  })
  if (busiest) out.push({ id: 'busy', level: 'low', title: `${DAYS[busiest.day]}s cost more`, what: `You spend about ${money(busiest.perDay)} on ${DAYS[busiest.day]}s. Your usual day is ${money(Math.round(f.pattern.plainPerDay! * 100) / 100)}.`, why: 'The forecast allows a little more for those days.', data: `${plural(f.pattern.days, 'day')} of purchases you logged.`, consider: `Plan a little more for ${DAYS[busiest.day]}s.` })
  return out.slice(0, 4)
}

/** Everything the forecast takes for granted, in plain words. */
export function assumptions(f: Forecast, m: Month | undefined): string[] {
  const { nowParts: p, pattern } = f, out: string[] = []
  out.push(`Money now (${money(f.now)}) is My Money’s balance of ${money(p.left)}${p.carry ? `, plus ${money(p.carry)} from last month` : ''}${p.toPay ? `, plus ${money(p.toPay)} for payments not made yet` : ''}${p.planned ? `, plus ${money(p.planned)} of this month’s plan not spent yet` : ''}${p.toCome ? `, minus ${money(p.toCome)} that hasn’t arrived yet` : ''}.`)
  if (f.saved) out.push(`The ${money(f.saved)} you set aside this month isn’t counted as money to spend.`)
  if (pattern.oneOffs.length) out.push(`Left out of your usual spending as one-off${pattern.oneOffs.length > 1 ? 's' : ''}: ${pattern.oneOffs.slice(0, 3).map(o => `${o.label} ${money(o.amount)}`).join(', ')}.`)
  if (m?.basis === 'plan' && !(m.log ?? []).length && p.planned) out.push('No purchases are logged, so your plan is assumed to be spent evenly through the month.')
  if (f.events.some(e => e.certainty === 'repeat')) out.push('Fixed expenses are expected to repeat next month with the same amount.')
  if (f.undatedLines.length) out.push(`No payment day yet: ${names(f.undatedLines)}. This month’s are already taken off. Later ones are placed on the 1st.`)
  if (f.duplicates.length) out.push(`Counted once because it looked like a repeat: ${names(f.duplicates)}.`)
  return out
}

