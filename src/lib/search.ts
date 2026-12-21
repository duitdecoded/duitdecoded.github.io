import { TOPICS } from '../data/topics'
import { GLOSSARY } from '../data/glossary'
import { SCENARIOS } from '../data/scenarios'
import { CHALLENGES } from '../data/challenges'
import { NAV_GROUPS } from '../data/nav'

export type ResultType = 'Guide' | 'Tool' | 'Money word' | 'Challenge' | 'Story'
export interface Result { type: ResultType; title: string; text: string; to: string; icon: string }
interface Item extends Result { body: string }

const tool = (title: string, text: string, to: string, icon: string, extra: string): Item => ({ type: 'Tool', title, text, to, icon, body: extra })
/** Built only from content already on the site. */
export const INDEX: Item[] = [
  ...TOPICS.map((t): Item => ({ type: 'Guide', title: t.title, text: t.short, to: `/decode/${t.slug}`, icon: t.slug, body: [t.category, t.intro, ...t.explanation, ...t.remember, ...t.mistakes].join(' ') })),
  ...NAV_GROUPS.flatMap(g => g.items).filter(i => !['/decode', '/glossary', '/multiverse', '/challenges', '/scenarios'].includes(i.to)).map(i => tool(i.label, i.blurb, i.to, i.icon, i.keywords)),
  tool('Student Budget Calculator', 'See where your allowance really goes.', '/tools#budget', 'tools', 'budget allowance expenses money plan'),
  tool('Concert Instalment Calculator', 'Buy now vs save first, side by side.', '/tools#instalment', 'concert-instalments', 'bnpl instalment ticket monthly payment fees'),
  tool('EPF Contribution Calculator', 'How small monthly amounts add up.', '/tools#epf', 'epf-i-simpan', 'kwsp i-simpan retirement dividend voluntary'),
  tool('Subscription Cost Calculator', 'The yearly total of “just RM15”.', '/tools#subscriptions', 'subscriptions', 'netflix music streaming monthly yearly'),
  tool('Where to get help', 'AKPK, the 997 scam line and more.', '/about#help', 'emergency-funds', 'debt counselling scam scammed hotline 997 akpk stress'),
  ...GLOSSARY.map((t): Item => ({ type: 'Money word', title: t.term, text: t.meaning, to: `/glossary?q=${encodeURIComponent(t.term)}`, icon: 'glossary', body: `${t.aka ?? ''} ${t.example}` })),
  ...CHALLENGES.map((c): Item => ({ type: 'Challenge', title: c.title, text: c.hook, to: `/challenges#${c.id}`, icon: c.id, body: `${c.why} ${c.steps.map(s => s.label).join(' ')}` })),
  { type: 'Story', title: 'Money Multiverse', text: 'One student, one month, five endings.', to: '/multiverse', icon: 'multiverse', body: 'aina game story choices allowance friends concert' },
  ...SCENARIOS.map((s): Item => ({ type: 'Story', title: s.title, text: s.setup, to: `/scenarios?s=${s.id}`, icon: 'scenarios', body: `${s.bubble} ${s.takeaway}` })),
]

/** Every word must match somewhere. Matches in the title come first. */
export function search(q: string, limit = 40): Result[] {
  const words = q.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean)
  if (!words.length) return []
  return INDEX.map(i => {
    const title = i.title.toLowerCase(), text = i.text.toLowerCase(), body = i.body.toLowerCase()
    let score = 0
    for (const w of words) {
      const hit = title === w ? 12 : new RegExp(`(^|[^\\p{L}])${w}`, 'u').test(title) ? 8 : title.includes(w) ? 4 : text.includes(w) ? 2 : body.includes(w) ? 1 : 0
      if (!hit) return { i, score: 0 }
      score += hit
    }
    return { i, score }
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, limit).map(({ i: { type, title, text, to, icon } }) => ({ type, title, text, to, icon }))
}
