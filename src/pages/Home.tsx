import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { weeklyFor } from '../lib/challenges'
import { SearchBox } from '../components/SearchBox'
import { TOPICS } from '../data/topics'
import { REELS } from '../data/reels'
import { TopicIcon } from '../components/TopicIcon'
import { ReelCard } from '../components/ReelCard'
import { Poll } from '../components/Feedback'
import { SectionHead, usePageTitle } from '../components/ui'
import { Emblem, Mirror, Orbs } from '../features/mirror/art'
import { ORDER } from '../features/mirror/personalities'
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

/** Start from a situation, not a menu. */
const SITUATIONS = [
  { say: '“My allowance is gone by week three.”', to: '/dashboard', go: 'See where it goes', icon: 'dashboard' },
  { say: '“Should I buy this?”', to: '/reality-check', go: 'Run a Reality Check', icon: 'reality-check' },
  { say: '“I’m saving for something big.”', to: '/goals', go: 'Plan the goal', icon: 'goals' },
  { say: '“This message looks a bit off…”', to: '/challenges#spot-the-scam', go: 'Practise spotting scams', icon: 'internship-scams' },
  { say: '“What does BNPL even mean?”', to: '/glossary?q=BNPL', go: 'Decode the word', icon: 'glossary' },
  { say: '“I’m bored. Entertain me.”', to: '/multiverse', go: 'Play Money Multiverse', icon: 'multiverse' },
]

export default function Home() {
  usePageTitle('')
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const [weekly] = useState(() => weeklyFor(new Date()))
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

      {/* Start from a situation */}
      <section className="container-dd" aria-labelledby="sit-h">
        <h2 id="sit-h" className="text-3xl sm:text-5xl">What’s going on with your money?</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SITUATIONS.map(x => (
            <li key={x.to}>
              <Link to={x.to} className="card group flex h-full items-start gap-4 p-5 transition hover:-translate-y-0.5 hover:ring-forest">
                <TopicIcon slug={x.icon} className="h-12 w-12 shrink-0 transition group-hover:scale-110" />
                <span><span className="block font-serif text-2xl leading-tight">{x.say}</span><span className="mt-2 block font-bold text-forest">{x.go} →</span></span>
              </Link>
            </li>
          ))}
        </ul>
        <form className="mt-5 flex gap-2" role="search" onSubmit={e => { e.preventDefault(); navigate(`/search${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`) }}>
          <div className="min-w-0 flex-1"><SearchBox id="home-search" label="Search Duit Decoded" placeholder="Or search" value={q} onChange={setQ} /></div>
          <button className="btn-primary">Search</button>
        </form>
      </section>

      {/* Money Mirror */}
      <section className="mm mt-10 overflow-hidden py-8 sm:mt-14 sm:py-14" aria-labelledby="mirror-h">
        <Orbs />
        <div className="container-dd">
          <div className="glass grid items-center gap-7 p-6 sm:p-10 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 id="mirror-h" className="text-[3.2rem] sm:text-7xl">Meet your Money Mirror</h2>
              <p className="mt-3 max-w-lg text-lg font-medium">Your money habits have a personality. Find yours.</p>
              <Link to="/money-mirror" className="mm-btn mm-btn-main mt-6 w-full uppercase tracking-wide sm:w-auto">Try Money Mirror</Link>
              <p className="mt-4 text-sm font-medium text-taupe">10 questions, about 3 minutes. Your answers are never saved or sent.</p>
            </div>
            <Mirror className="mx-auto w-40 sm:w-56">
              <div className="mm-reflection grid-cols-2 content-center gap-[6%] px-[13%] pt-[14%] blur-[2px]">{ORDER.map(id => <Emblem key={id} id={id} className="w-full" />)}</div>
            </Mirror>
          </div>
        </div>
      </section>

      {/* Signature feature */}
      <section className="container-dd mt-10 sm:mt-14" aria-labelledby="rc-h">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest px-6 py-10 text-cream sm:px-10 sm:py-14">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-forest-dark/50" aria-hidden="true" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="inline-flex rounded-full bg-gold px-3 py-1 text-sm font-extrabold text-forest-dark">Signature tool</span>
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

      {/* Play */}
      <section className="bg-sand/60 py-12 sm:py-16" aria-labelledby="play-h">
        <div className="container-dd">
          <SectionHead eyebrow="Learn by playing" id="play-h" title="Make the mistakes here first." />
          <div className="mt-6 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
            <Link to="/multiverse" className="group flex flex-col rounded-[2rem] bg-forest-dark p-6 text-cream transition hover:-translate-y-0.5 sm:p-10">
              <span className="text-sm font-bold uppercase tracking-[.14em] text-gold">Money Multiverse</span>
              <span className="mt-2 text-3xl font-extrabold leading-tight sm:text-5xl">Aina has RM800 and 30 days.</span>
              <span className="mt-3 max-w-md text-lg text-cream/80">A birthday, a concert, a dead charger. You make the calls and find out how her month ends.</span>
              <span className="mt-6 flex flex-wrap gap-2 text-[15px] font-semibold" aria-hidden="true">{['Day 1 · Allowance', 'Day 14 · Concert drop', 'Day 18 · Surprise', 'Day 30 · ?'].map(x => <span key={x} className="rounded-full bg-cream/10 px-3 py-1">{x}</span>)}</span>
              <span className="mt-auto pt-6"><span className="btn bg-gold text-forest-dark group-hover:bg-cream">Play the month</span></span>
            </Link>
            <div className="grid gap-3">
              {[['/challenges', 'challenges', `This week: ${weekly.title}`, 'Weekly challenges, scam spotting and badges'], ['/quiz', 'quiz', 'Think you know your money?', 'Money IQ: 19 quick questions, each with the “why”'], ['/scenarios', 'scenarios', 'What would you do?', 'Six quick dilemmas, from concert drops to “registration fees”']].map(([to, icon, h, t]) => (
                <Link key={to} to={to} className="card flex items-center gap-4 p-5 transition hover:ring-forest"><TopicIcon slug={icon} className="h-14 w-14 shrink-0" /><span><span className="block text-xl font-extrabold leading-tight">{h}</span><span className="mt-1 block text-[15px] leading-snug text-taupe">{t}</span></span></Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Calculators */}
      <section className="container-dd py-12 sm:py-16" aria-labelledby="tools-h">
        <SectionHead eyebrow="Quick maths" id="tools-h" title="Do the maths before the money moves." link={{ to: '/tools', label: 'All tools' }} />
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[['/tools#budget', 'tools', 'Budget'], ['/tools#instalment', 'concert-instalments', 'Concert instalments'], ['/tools#epf', 'epf-i-simpan', 'EPF contributions'], ['/tools#subscriptions', 'subscriptions', 'Subscriptions']].map(([to, icon, h]) => (
            <li key={to}><Link to={to} className="card flex h-full items-center gap-3 p-4 font-extrabold leading-tight transition hover:ring-forest"><TopicIcon slug={icon} className="h-11 w-11 shrink-0" />{h}</Link></li>
          ))}
        </ul>
      </section>

      {/* What is Duit Decoded */}
      <section className="container-dd pb-8" aria-labelledby="intro-h">
        <div className="card grid gap-6 p-6 sm:p-8 md:grid-cols-[1fr_1.4fr] md:items-center">
          <div>
            <p className="eyebrow">What is Duit Decoded?</p>
            <h2 id="intro-h" className="mt-2 text-3xl sm:text-4xl">Money talk, minus the boring bank voice.</h2>
          </div>
          <div>
            <p className="text-lg text-taupe">Duit Decoded is a student-led campaign making financial literacy simple for Malaysian university students. We explain allowances, petrol, instalments, scams and savings through short Reels and the tools on this site. No jargon, no judgement, no selling.</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-3">
              {[['Learn', 'Short guides with official sources'], ['Plan', 'Tools for your own numbers'], ['Play', 'Stories, quizzes and challenges']].map(([h, p]) => (
                <li key={h} className="rounded-2xl bg-sand/70 px-4 py-3"><p className="font-extrabold text-forest">{h}</p><p className="text-[15px] text-taupe">{p}</p></li>
              ))}
            </ul>
          </div>
        </div>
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
