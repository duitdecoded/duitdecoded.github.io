import { Link } from 'react-router-dom'
import { SITE } from '../config'
import { GENERAL_DISCLAIMER } from '../data/topics'
import { PageHeader, usePageTitle } from '../components/ui'
import { NAV_GROUPS } from '../data/nav'
import { InstagramLink } from '../components/InstagramLink'

const HELP = [
  ['Scammed? Call 997', 'The National Scam Response Centre. Contact your bank straight away too.', 'https://www.malaysia.gov.my/en/topics/hotline-nsrc-997'],
  ['AKPK', 'Free help with budgeting, managing debt and learning about money, set up by Bank Negara Malaysia.', 'https://www.akpk.org.my/'],
  ['Bank Negara Malaysia: financial consumers', 'Consumer guides and what to do if you have a problem with a bank or insurer.', 'https://www.bnm.gov.my/financial-consumers/'],
  ['KWSP (EPF)', 'Your EPF membership, contributions and withdrawals.', 'https://www.kwsp.gov.my/'],
]

export default function About() {
  usePageTitle('About')
  return (
    <>
      <PageHeader eyebrow="About" title={<>Making money <span className="text-forest">make sense.</span></>}>
        {SITE.name} is a student-led financial literacy campaign for Malaysian university and college students. It started on Instagram and continues here.
      </PageHeader>
      <section className="container-dd mb-6" aria-labelledby="mission-h">
        <div className="rounded-[2rem] deep px-6 py-8 text-cream sm:px-10 sm:py-10">
          <h2 id="mission-h" className="eyebrow-light">Our educational mission</h2>
          <p className="mt-3 max-w-3xl lead text-xl sm:text-3xl">To help students understand money well enough to make their own confident, informed decisions, without jargon, judgement or a sales pitch.</p>
        </div>
      </section>
      <div className="container-dd grid gap-4 sm:gap-6 md:grid-cols-3">
        {[
          ['Why we exist', 'Money talk is often too formal, too boring or too far from student life. We explain allowances, petrol, instalments, scams and savings using the situations you actually face.'],
          ['How we explain', 'Short Instagram Reels meet the situations students actually face: allowance day, concert drops, “registration fees”. This site goes deeper with plain-language guides, official sources, calculators, planners, challenges and stories you can play.'],
          ['What we’re not', 'We’re not financial advisers, a bank or a government agency. We don’t sell products, and we never ask for your bank details, passwords or OTPs. Duit Decoded is independent and is not affiliated with or endorsed by the Ministry of Finance, Bank Negara Malaysia, KWSP (EPF), any university or any institution we cite.'],
        ].map(([h, p]) => <div key={h} className="card p-6 sm:p-8"><h2 className="text-3xl">{h}</h2><p className="mt-3 text-taupe">{p}</p></div>)}
      </div>
      <section className="container-dd mt-12 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="card p-6 sm:p-8">
          <h2 className="text-4xl">Who it’s for</h2>
          <ul className="mt-4 space-y-2 text-lg">
            {['Students aged 18–24 at Malaysian universities and colleges', 'Anyone living on an allowance, part-time pay or an internship allowance', 'Young adults making their first independent money decisions'].map(x => <li key={x} className="flex gap-3"><span className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-gold" />{x}</li>)}
          </ul>
        </div>
        <div className="card flex flex-col justify-center p-6 sm:p-8">
          <h2 className="text-4xl">Follow the campaign</h2>
          <p className="mt-2 text-taupe">New Reels on the money moments every student knows.</p>
          <div className="mt-4"><InstagramLink placement="about" /></div>
          <Link to="/decode" className="btn-primary mt-6 w-fit">Start decoding</Link>
        </div>
      </section>
      <section className="container-dd mt-12" aria-labelledby="how-h">
        <h2 id="how-h" className="text-4xl sm:text-5xl">What you can do here</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {NAV_GROUPS.map(g => <div key={g.id} className="card p-6"><h3 className="text-2xl text-forest">{g.label}</h3><ul className="mt-2">{g.items.map(i => <li key={i.to}><Link className="link-arrow" to={i.to}>{i.label} →</Link></li>)}</ul></div>)}
        </div>
      </section>
      <section className="container-dd mt-12 grid gap-4 lg:grid-cols-2">
        <div className="card p-6 sm:p-8">
          <h2 className="text-4xl">How we check our facts</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>Rules, limits and rates come from official sources first, linked on the page where we use them.</li>
            <li>When a source isn’t official, such as a law firm’s summary, we say so.</li>
            <li>Student stories, prices and example amounts are made up and labelled as illustrative.</li>
            <li>Time-sensitive pages show when we last checked. Most recent check: {SITE.sourcesCheckedOn}.</li>
          </ul>
        </div>
        <div id="help" className="card scroll-mt-28 p-6 sm:p-8">
          <h2 className="text-4xl">Where to get help</h2>
          <p className="mt-2 text-taupe">We can’t give personal advice. These organisations can help, and they’re independent of us.</p>
          <ul className="mt-4 space-y-4">
            {HELP.map(([h, t, url]) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="link-arrow">{h} ↗</a><p className="text-[15px]">{t}</p></li>)}
            <li><Link to="/scam-shield/help" className="link-arrow">Our step-by-step scam guide →</Link><p className="text-[15px]">What to do first if you paid, clicked or shared something.</p></li>
            <li><p className="font-bold">Your university’s counselling service</p><p className="text-[15px]">Money stress is a good enough reason to talk to someone.</p></li>
          </ul>
        </div>
      </section>
      <section id="disclaimer" className="container-dd mt-12 scroll-mt-28">
        <div className="card p-6 sm:p-8">
          <h2 className="text-4xl">Educational disclaimer</h2>
          <p className="mt-3 text-lg">{GENERAL_DISCLAIMER}</p>
          <ul className="mt-4 list-disc space-y-1 pl-6 text-taupe">
            <li>Calculators give illustrative results based on what you type in. They are not quotes, offers or predictions.</li>
            <li>We do not promise investment returns. EPF dividend rates vary, and any projection here uses a rate you choose.</li>
            <li>Instalment, BNPL and credit card terms differ between providers. Always read the provider’s terms.</li>
            <li>Sources were last checked on {SITE.sourcesCheckedOn}.</li>
          </ul>
        </div>
      </section>
    </>
  )
}
