import { BudgetCalculator, EpfCalculator, InstalmentCalculator, SubscriptionCalculator } from '../tools/Calculators'
import { PageHeader, usePageTitle } from '../components/ui'
import { Feedback } from '../components/Feedback'

const LINKS = [['#budget', 'Budget'], ['#instalment', 'Concert instalments'], ['#epf', 'EPF contributions'], ['#subscriptions', 'Subscriptions']]

export default function Tools() {
  usePageTitle('Money Tools')
  return (
    <>
      <PageHeader eyebrow="Money Tools" title="Do the maths before the money moves">
        Four quick calculators for real student decisions. Everything updates instantly and stays on your device.
      </PageHeader>
      <nav className="container-dd" aria-label="Calculators">
        <ul className="flex flex-wrap gap-2">{LINKS.map(([h, l]) => <li key={h}><a href={h} className="chip px-4 py-2 text-[15px] ring-2 ring-transparent hover:ring-forest">{l}</a></li>)}</ul>
      </nav>
      <div className="container-dd mt-10 space-y-10">
        <BudgetCalculator />
        <InstalmentCalculator />
        <EpfCalculator />
        <SubscriptionCalculator />
        <section aria-label="Feedback" className="mx-auto max-w-3xl"><Feedback page="tools" /></section>
      </div>
    </>
  )
}
