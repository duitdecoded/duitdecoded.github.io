import { Link } from 'react-router-dom'
import { SITE } from '../config'
import { GENERAL_DISCLAIMER } from '../data/topics'
import { PageHeader, usePageTitle } from '../components/ui'
import { InstagramLink } from '../components/InstagramLink'

export default function About() {
  usePageTitle('About')
  return (
    <>
      <PageHeader eyebrow="About" title={<>Making money <span className="text-forest">make sense.</span></>}>
        {SITE.name} is a student-led financial literacy campaign for Malaysian university and college students. It started on Instagram and continues here.
      </PageHeader>
      <section className="container-dd mb-6" aria-labelledby="mission-h">
        <div className="rounded-[2rem] bg-forest px-6 py-8 text-cream sm:px-10 sm:py-10">
          <h2 id="mission-h" className="text-sm font-bold uppercase tracking-[.14em] text-gold">Our educational mission</h2>
          <p className="mt-3 max-w-3xl font-serif text-[1.6rem] leading-snug sm:text-4xl">To help students understand money well enough to make their own confident, informed decisions, without jargon, judgement or a sales pitch.</p>
        </div>
      </section>
      <div className="container-dd grid gap-4 sm:gap-6 md:grid-cols-3">
        {[
          ['Why we exist', 'Money talk is often too formal, too boring or too far from student life. We explain allowances, petrol, instalments, scams and savings using the situations you actually face.'],
          ['How we explain', 'Short Instagram Reels meet the situations students actually face: allowance day, concert drops, “registration fees”. This site goes deeper with plain-language guides, official sources, calculators, a quiz, stories and Money Reality Check.'],
          ['What we’re not', 'We’re not financial advisers, a bank or a government agency. We don’t sell products, and we never ask for your bank details, passwords or OTPs. Duit Decoded is independent and is not affiliated with or endorsed by the Ministry of Finance, Bank Negara Malaysia, KWSP (EPF) or any institution we cite.'],
        ].map(([h, p]) => <div key={h} className="card p-6 sm:p-8"><h2 className="text-2xl">{h}</h2><p className="mt-3 text-taupe">{p}</p></div>)}
      </div>
      <section className="container-dd mt-12 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="card p-6 sm:p-8">
          <h2 className="text-3xl">Who it’s for</h2>
          <ul className="mt-4 space-y-2 text-lg">
            {['Students aged 18–24 at Malaysian universities and colleges', 'Anyone living on an allowance, part-time pay or an internship allowance', 'Young adults making their first independent money decisions'].map(x => <li key={x} className="flex gap-3"><span className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-gold" />{x}</li>)}
          </ul>
        </div>
        <div className="card flex flex-col justify-center p-6 sm:p-8">
          <h2 className="text-3xl">Follow the campaign</h2>
          <p className="mt-2 text-taupe">New Reels on the money moments every student knows.</p>
          <div className="mt-4"><InstagramLink placement="about" /></div>
          <Link to="/decode" className="btn-primary mt-6 w-fit">Start decoding</Link>
        </div>
      </section>
      <section id="disclaimer" className="container-dd mt-12 scroll-mt-24">
        <div className="card p-6 sm:p-8">
          <h2 className="text-3xl">Educational disclaimer</h2>
          <p className="mt-3 text-lg">{GENERAL_DISCLAIMER}</p>
          <ul className="mt-4 list-disc space-y-1 pl-6 text-taupe">
            <li>Calculators give illustrative results based on what you type in. They are not quotes, offers or predictions.</li>
            <li>We do not promise investment returns. EPF dividends vary and are not guaranteed.</li>
            <li>Instalment, BNPL and credit card terms differ between providers. Always read the provider’s terms.</li>
            <li>Sources were last checked on {SITE.sourcesCheckedOn}.</li>
          </ul>
        </div>
      </section>
    </>
  )
}
