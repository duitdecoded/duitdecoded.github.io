import { Link } from 'react-router-dom'
import { BudgetCalculator, EpfCalculator, InstalmentCalculator, SubscriptionCalculator } from '../tools/Calculators'
import { PageHeader, usePageTitle } from '../components/ui'
import { NAV_GROUPS } from '../data/nav'
import { TopicIcon } from '../components/TopicIcon'
import { Feedback } from '../components/Feedback'

const LINKS = [['#budget', 'Budget'], ['#instalment', 'Concert instalments'], ['#epf', 'EPF'], ['#subscriptions', 'Subscriptions']]

export default function Tools() {
  usePageTitle('Money Tools')
  return (
    <>
      <PageHeader eyebrow="Money Tools" title="Do the maths before the money moves">
        Four quick calculators for real student decisions. Everything updates instantly. Nothing you type on this page is saved or sent.
      </PageHeader>
      <nav className="sticky top-16 z-30 border-y border-beige/50 bg-cream/90 backdrop-blur" aria-label="Calculators">
        <ul className="no-scrollbar container-dd flex gap-2 overflow-x-auto py-2">
          {LINKS.map(([h, l]) => <li key={h} className="shrink-0"><a href={h} className="chip-btn">{l}</a></li>)}
          <li className="shrink-0"><Link to="/reality-check" className="chip-btn bg-forest text-cream">Reality Check ✦</Link></li>
        </ul>
      </nav>
      <div className="container-dd mt-6 space-y-6 sm:mt-10 sm:space-y-10">
        <div className="grid gap-3 sm:grid-cols-3">
          {NAV_GROUPS.find(g => g.id === 'plan')!.items.filter(i => i.to !== '/tools').map(i => <Link key={i.to} to={i.to} className="card flex items-center gap-3 p-4 transition hover:ring-forest"><TopicIcon slug={i.icon} className="h-11 w-11 shrink-0" /><span><span className="block font-extrabold leading-tight text-forest">{i.label} →</span><span className="mt-1 block text-[15px] leading-snug text-taupe">{i.blurb}</span></span></Link>)}
        </div>
        <BudgetCalculator />
        <InstalmentCalculator />
        <EpfCalculator />
        <SubscriptionCalculator />
        <section aria-label="Feedback" className="mx-auto max-w-3xl"><Feedback page="tools" /></section>
      </div>
    </>
  )
}
