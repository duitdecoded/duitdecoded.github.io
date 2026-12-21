import { Link } from 'react-router-dom'
import { TOPICS } from '../data/topics'
import { REELS } from '../data/reels'
import { TopicIcon } from '../components/TopicIcon'
import { ReelCard } from '../components/ReelCard'
import { Poll } from '../components/Feedback'
import { SectionHead, usePageTitle } from '../components/ui'
import { InstagramLink } from '../components/InstagramLink'

function HeroArt() {
  return (
    <>
      {/* Phones: two tidy cards, no overlap */}
      <div className="grid grid-cols-2 gap-3 sm:hidden" aria-hidden="true">
        <div className="card -rotate-2 p-4">
          <p className="text-[13px] font-bold text-taupe">Monthly allowance</p>
          <p className="text-2xl font-extrabold text-forest">RM500</p>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-sand"><div className="h-full w-[64%] rounded-full bg-forest" /></div>
          <p className="mt-2 text-[13px] font-semibold leading-snug text-taupe">Essentials first. Then savings. Then fun.</p>
        </div>
        <div className="card rotate-2 p-4">
          <p className="text-[13px] font-bold text-taupe">RM100 × 6 months</p>
          <p className="text-2xl font-extrabold text-clay">= RM600</p>
          <p className="mt-2 text-[13px] font-semibold leading-snug text-taupe">The total doesn’t disappear.</p>
        </div>
      </div>
      {/* Tablet and desktop: floating composition */}
      <div className="relative mx-auto hidden aspect-[5/4] w-full max-w-md sm:block lg:aspect-square" aria-hidden="true">
        <div className="absolute inset-[8%] rounded-full bg-sand" />
        <div className="card absolute left-[4%] top-[10%] w-[64%] -rotate-6 animate-floaty p-5">
          <p className="text-sm font-bold text-taupe">Monthly allowance</p>
          <p className="text-4xl font-extrabold text-forest">RM500</p>
          <div className="mt-3 h-3 overflow-hidden rounded-full bg-sand"><div className="h-full w-[64%] rounded-full bg-forest" /></div>
          <p className="mt-2 text-[13px] font-semibold text-taupe">Essentials first. Then savings. Then fun.</p>
        </div>
        <div className="card absolute bottom-[4%] right-[2%] w-[58%] rotate-3 p-5" style={{ animation: 'floaty 6s ease-in-out infinite .8s' }}>
          <p className="text-sm font-bold text-taupe">RM100 × 6 months</p>
          <p className="text-3xl font-extrabold text-clay">= RM600</p>
          <p className="mt-1 text-[13px] font-semibold text-taupe">The total doesn’t disappear.</p>
        </div>
        <div className="absolute right-[8%] top-[2%] grid h-20 w-20 place-items-center rounded-full bg-gold text-2xl font-extrabold text-forest-dark shadow-lg">RM</div>
      </div>
    </>
  )
}

const TOOLS = [
  { to: '/reality-check', icon: 'reality-check', title: 'Money Reality Check', blurb: 'Before you spend, decode the decision.', badge: 'New' },
  { to: '/tools#budget', icon: 'emergency-funds', title: 'Budget Calculator', blurb: 'See where your allowance really goes.' },
  { to: '/tools#instalment', icon: 'concert-instalments', title: 'Concert Instalments', blurb: 'Buy now vs save first, side by side.' },
  { to: '/tools#epf', icon: 'epf-i-simpan', title: 'EPF Contributions', blurb: 'How small monthly amounts add up.' },
  { to: '/tools#subscriptions', icon: 'subscriptions', title: 'Subscription Cost', blurb: 'The yearly total of “just RM15”.' },
  { to: '/glossary', icon: 'glossary', title: 'Money Slang Decoder', blurb: 'APR, BNPL, compound interest: decoded.' },
]

export default function Home() {
  usePageTitle('')
  const featured = REELS.filter(r => r.featured)
  return (
    <>
      {/* Hero */}
      <section className="container-dd grid items-center gap-8 pt-10 pb-10 sm:pt-16 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:pt-20 lg:pb-16">
        <div>
          <p className="eyebrow animate-rise">For Malaysian university students</p>
          <h1 className="mt-3 text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl animate-rise" style={{ animationDelay: '60ms' }}>
            Money can be confusing. <span className="text-forest">Let’s decode it.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-taupe sm:text-xl animate-rise" style={{ animationDelay: '120ms' }}>
            Real money lessons for real student life. Learn smarter, spend wiser and make money make sense.
          </p>
          <div className="mt-7 grid gap-3 sm:flex sm:flex-wrap animate-rise" style={{ animationDelay: '180ms' }}>
            <Link to="/decode" className="btn-primary text-lg">Explore Money Topics</Link>
            <Link to="/reality-check" className="btn-secondary text-lg">Try Money Reality Check</Link>
          </div>
        </div>
        <HeroArt />
      </section>

      {/* What is Duit Decoded */}
      <section className="container-dd" aria-labelledby="intro-h">
        <div className="card grid gap-6 p-6 sm:p-8 md:grid-cols-[1fr_1.4fr] md:items-center">
          <div>
            <p className="eyebrow">What is Duit Decoded?</p>
            <h2 id="intro-h" className="mt-2 text-3xl sm:text-4xl">Money talk, minus the boring bank voice.</h2>
          </div>
          <div>
            <p className="text-lg text-taupe">Duit Decoded is a student-led campaign making financial literacy simple for Malaysian university students. We explain allowances, petrol, instalments, scams and savings through short Reels and the tools on this site. No jargon, no judgement, no selling.</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-3">
              {[['Learn', 'Short, honest topic guides'], ['Try', 'Calculators that do the maths'], ['Test', 'Quiz and real-life stories']].map(([h, p]) => (
                <li key={h} className="rounded-2xl bg-sand/70 px-4 py-3"><p className="font-extrabold text-forest">{h}</p><p className="text-[15px] text-taupe">{p}</p></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Signature feature */}
      <section className="container-dd mt-10 sm:mt-14" aria-labelledby="rc-h">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest px-6 py-10 text-cream sm:px-10 sm:py-14">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-forest-dark/50" aria-hidden="true" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="inline-flex rounded-full bg-gold px-3 py-1 text-sm font-extrabold text-forest-dark">New</span>
              <h2 id="rc-h" className="mt-3 text-4xl text-cream sm:text-5xl">Money Reality Check</h2>
              <p className="mt-2 font-serif text-2xl italic text-beige sm:text-3xl">Before you spend, decode the decision.</p>
              <p className="mt-4 max-w-lg text-lg text-cream/80">Thinking about a new phone, a concert or a trip? Enter your numbers and see what’s left this month, what instalments really cost, and whether saving first gives you more room.</p>
              <Link to="/reality-check" className="btn mt-6 w-full bg-cream text-lg text-forest hover:bg-gold sm:w-auto">Try it now</Link>
              <p className="mt-3 text-sm text-cream/70">Runs on your device. Nothing you type is saved or sent.</p>
            </div>
            <div className="rounded-3xl bg-cream p-5 text-ink shadow-xl" aria-hidden="true">
              <p className="text-sm font-bold text-taupe">Illustrative example</p>
              <p className="mt-1 font-extrabold">RM1,200 phone · 6 instalments</p>
              <div className="mt-4 space-y-3">
                {[['Left after essentials', 'RM350', 100, 'bg-forest'], ['Monthly instalment', 'RM200', 57, 'bg-gold'], ['Left for everything else', 'RM150', 43, 'bg-clay']].map(([l, v, w, c]) => (
                  <div key={l as string}>
                    <div className="flex justify-between text-[15px] font-semibold"><span>{l}</span><span>{v}</span></div>
                    <div className="mt-1 h-3 rounded-full bg-sand"><div className={`h-full rounded-full ${c}`} style={{ width: `${w}%` }} /></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="container-dd py-12 sm:py-16" aria-labelledby="topics-h">
        <SectionHead eyebrow="Decode your money" id="topics-h" title="Pick a topic. Get the real talk." link={{ to: '/decode', label: 'All topics' }} />
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map(t => (
            <li key={t.slug}>
              <Link to={`/decode/${t.slug}`} className="card group flex h-full items-center gap-4 p-4 transition hover:-translate-y-0.5 hover:ring-forest sm:p-5">
                <TopicIcon slug={t.slug} className="h-12 w-12 shrink-0 transition group-hover:scale-110 sm:h-14 sm:w-14" />
                <span className="min-w-0">
                  <span className="block text-lg font-extrabold leading-tight text-ink">{t.title}</span>
                  <span className="mt-1 block text-[15px] leading-snug text-taupe">{t.short}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Tools */}
      <section className="bg-sand/60 py-12 sm:py-16" aria-labelledby="tools-h">
        <div className="container-dd">
          <SectionHead eyebrow="Interactive tools" id="tools-h" title="Do the maths before the money moves." link={{ to: '/tools', label: 'All tools' }} />
        </div>
        <ul className="no-scrollbar container-dd mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible">
          {TOOLS.map(t => (
            <li key={t.to} className="w-[78%] shrink-0 snap-start sm:w-[45%] md:w-auto">
              <Link to={t.to} className="card group flex h-full flex-col p-5 transition hover:-translate-y-0.5 hover:ring-forest">
                <span className="flex items-start justify-between">
                  <TopicIcon slug={t.icon} className="h-12 w-12" />
                  {t.badge && <span className="rounded-full bg-gold px-2.5 py-0.5 text-sm font-extrabold text-forest-dark">{t.badge}</span>}
                </span>
                <span className="mt-3 text-lg font-extrabold text-ink">{t.title}</span>
                <span className="mt-1 text-[15px] text-taupe">{t.blurb}</span>
                <span className="mt-auto pt-3 font-bold text-forest">Open →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Quiz + scenarios */}
      <section className="container-dd grid gap-4 py-12 sm:py-16 md:grid-cols-2">
        <Link to="/quiz" className="card group relative overflow-hidden p-6 transition hover:ring-forest sm:p-8">
          <p className="eyebrow">Money IQ</p>
          <h2 className="mt-2 text-3xl">Think you know your money?</h2>
          <p className="mt-2 text-taupe">19 quick questions. Every answer comes with the “why”.</p>
          <span className="btn-primary mt-5">Take the quiz</span>
        </Link>
        <Link to="/scenarios" className="card group relative overflow-hidden p-6 transition hover:ring-forest sm:p-8">
          <p className="eyebrow">What would you do?</p>
          <h2 className="mt-2 text-3xl">Six real student moments. Your call.</h2>
          <p className="mt-2 text-taupe">A RM600 concert, a “registration fee”, a free trial ending tomorrow…</p>
          <span className="btn-secondary mt-5">Play the stories</span>
        </Link>
      </section>

      {/* Reels */}
      <section className="py-4 sm:py-8" aria-labelledby="reels-h">
        <div className="container-dd">
          <SectionHead eyebrow="Latest from the campaign" id="reels-h" title="Watch it. Then decode it." />
        </div>
        <ul className="no-scrollbar container-dd mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3" aria-label="Featured Reels (scroll sideways for more)">
          {featured.map(r => <li key={r.id} className="w-[72%] max-w-[18rem] shrink-0 snap-start sm:w-[16rem]"><ReelCard reel={r} /></li>)}
        </ul>
      </section>

      {/* Instagram */}
      <section className="container-dd py-10" aria-labelledby="ig-h">
        <div className="card flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 id="ig-h" className="text-3xl">Follow Duit Decoded on Instagram</h2>
            <p className="mt-1 text-taupe">New Reels on the money moments every student knows.</p>
          </div>
          <InstagramLink placement="home-cta" button />
        </div>
      </section>

      <section className="container-dd pb-4"><Poll /></section>
    </>
  )
}
