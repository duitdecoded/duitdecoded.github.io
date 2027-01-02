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
import { InstalmentBreakdown } from '../components/InstalmentBreakdown'
import { Emblem, Mirror } from '../features/mirror/art'
import { ORDER } from '../features/mirror/personalities'
import { InstagramLink } from '../components/InstagramLink'

/** Start from a situation, not a menu. */
const SITUATIONS = [
  { say: '“My allowance is gone by week three.”', to: '/dashboard', go: 'See where it goes', icon: 'dashboard' },
  { say: '“Should I buy this?”', to: '/reality-check', go: 'Run a Reality Check', icon: 'reality-check' },
  { say: '“I’m saving for something big.”', to: '/goals', go: 'Plan the goal', icon: 'goals' },
  { say: '“This message looks a bit off…”', to: '/scam-shield', go: 'Check it with Scam Shield', icon: 'scam-shield' },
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
      <section className="container-dd grid items-center gap-9 pt-8 sm:pt-12 lg:grid-cols-[1.06fr_1fr] lg:gap-12 lg:pt-10 xl:gap-16">
        <div>
          <h1 className="text-[clamp(3rem,15vw,3.6rem)] sm:text-[5rem] lg:text-[clamp(4.3rem,7.1vw,7.4rem)] lg:leading-[.96] animate-rise">
            Money can be confusing. <span className="block text-forest">Let’s decode it.</span>
          </h1>
          <p className="mt-5 max-w-[36rem] text-balance text-lg text-taupe sm:text-xl lg:mt-6 xl:text-[1.4rem] animate-rise" style={{ animationDelay: '80ms' }}>
            Real money lessons for real student life. Learn smarter, spend wiser and make money make sense.
          </p>
          <div className="mt-7 grid gap-3 sm:flex sm:flex-wrap lg:mt-8 animate-rise" style={{ animationDelay: '140ms' }}>
            <Link to="/decode" className="btn-primary text-lg lg:min-h-14 lg:px-7">Explore Money Topics</Link>
            <Link to="/reality-check" className="btn-secondary text-lg lg:min-h-14 lg:px-7">Try Money Reality Check</Link>
          </div>
        </div>
        <InstalmentBreakdown />
      </section>

      {/* Start from a situation */}
      <section className="container-dd section-gap" aria-labelledby="sit-h">
        <h2 id="sit-h" className="text-4xl sm:text-6xl">What’s going on with your money?</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SITUATIONS.map(x => (
            <li key={x.to}>
              <Link to={x.to} className="card card-link group flex h-full items-start gap-4 p-5 ">
                <TopicIcon slug={x.icon} className="h-12 w-12 shrink-0 transition group-hover:scale-110" />
                <span><span className="block block text-lg font-bold leading-snug">{x.say}</span><span className="mt-2 block font-bold text-forest">{x.go} →</span></span>
              </Link>
            </li>
          ))}
        </ul>
        <form className="mt-5 flex gap-2" role="search" onSubmit={e => { e.preventDefault(); navigate(`/search${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`) }}>
          <div className="min-w-0 flex-1"><SearchBox id="home-search" label="Search Duit Decoded" placeholder="Or search" value={q} onChange={setQ} /></div>
          <button className="btn-primary">Search</button>
        </form>
      </section>

      {/* Scam Shield */}
      <section className="container-dd section-gap" aria-labelledby="ss-h">
        <div className="deep grid items-center gap-6 rounded-[2rem] p-6 sm:p-10 md:grid-cols-[auto_1fr_auto] md:gap-7 lg:gap-9">
          <TopicIcon slug="scam-shield" className="h-20 w-20 md:h-24 md:w-24 lg:h-32 lg:w-32" />
          <div>
            <h2 id="ss-h" className="text-5xl sm:text-6xl lg:text-7xl">Scam Shield</h2>
            <p className="mt-1 lead text-xl text-gold-soft">Pause. Check. Protect.</p>
            <p className="mt-2 max-w-md text-lg text-cream/80">Check a message, screenshot or link before you click, pay or share.</p>
          </div>
          <div className="grid gap-2.5 md:w-52 lg:w-60"><Link to="/scam-shield" className="btn-light">Check something now</Link><Link to="/scam-shield/help" className="btn-line">I’ve been scammed</Link></div>
        </div>
      </section>

      {/* Money Mirror */}
      <section className="section-gap" aria-labelledby="mirror-h">
        <div className="container-dd">
          <div className="glass grid items-center gap-7 p-6 sm:p-10 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 id="mirror-h" className="text-6xl sm:text-8xl">Meet your Money Mirror</h2>
              <p className="mt-3 max-w-lg text-lg font-medium">Your money habits have a personality. Find yours.</p>
              <Link to="/money-mirror" className="btn-primary mt-6 w-full uppercase tracking-wide sm:w-auto">Try Money Mirror</Link>
              <p className="mt-4 text-sm font-medium text-taupe">10 questions, about 3 minutes. Your answers are never saved or sent.</p>
            </div>
            <Mirror className="mx-auto w-40 sm:w-56">
              <div className="mm-reflection grid-cols-2 content-center gap-[6%] px-[13%] pt-[14%] blur-[2px]">{ORDER.map(id => <Emblem key={id} id={id} className="w-full" />)}</div>
            </Mirror>
          </div>
        </div>
      </section>

      {/* Signature feature */}
      <section className="container-dd section-gap" aria-labelledby="rc-h">
        <div className="deep overflow-hidden rounded-[2rem] px-5 py-9 sm:px-10 sm:py-14">
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="inline-flex badge-gold rounded-full px-3 py-1 text-sm font-bold">Signature tool</span>
              <h2 id="rc-h" className="mt-3 text-5xl text-cream sm:text-6xl">Money Reality Check</h2>
              <p className="mt-2 lead text-xl text-gold-soft sm:text-2xl">Before you spend, decode the decision.</p>
              <p className="mt-4 max-w-lg text-lg text-cream/80">Thinking about a new phone, a concert or a trip? Enter your numbers and see what’s left this month, what instalments really cost, and whether saving first gives you more room.</p>
              <Link to="/reality-check" className="btn-light mt-6 w-full text-lg sm:w-auto">Try it now</Link>
              <p className="mt-3 text-sm text-cream/70">Runs on your device. Nothing you type is saved or sent.</p>
            </div>
            <div className="menu p-5 text-ink sm:p-6" aria-hidden="true">
              <p className="text-sm font-bold text-taupe">Illustrative example</p>
              <p className="mt-1 font-extrabold">RM1,200 phone · 6 instalments</p>
              <div className="mt-4 space-y-3">
                {[['Left after essentials', 'RM350', 100, 'fill'], ['Monthly instalment', 'RM200', 57, 'fill-gold'], ['Left for everything else', 'RM150', 43, 'fill-clay']].map(([l, v, w, c]) => (
                  <div key={l as string}>
                    <div className="flex justify-between text-[15px] font-semibold"><span>{l}</span><span>{v}</span></div>
                    <div className="mt-1 h-3 track"><div className={`h-full ${c}`} style={{ width: `${w}%` }} /></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="container-dd section-gap" aria-labelledby="topics-h">
        <SectionHead eyebrow="Decode your money" id="topics-h" title="Pick a topic. Get the real talk." link={{ to: '/decode', label: `All ${TOPICS.length} guides` }} />
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.slice(0, 9).map(t => (
            <li key={t.slug}>
              <Link to={`/decode/${t.slug}`} className="card card-link group flex h-full items-center gap-4 p-4  sm:p-5">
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
      <section className="section-gap" aria-labelledby="play-h">
        <div className="container-dd">
          <SectionHead eyebrow="Learn by playing" id="play-h" title="Make the mistakes here first." />
          <div className="mt-6 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
            <Link to="/multiverse" className="group deep flex flex-col rounded-[2rem] p-6 sm:p-10">
              <span className="eyebrow-light">Money Multiverse</span>
              <span className="mt-2 figure text-balance text-5xl sm:text-7xl">Aina has RM800 and 30 days.</span>
              <span className="mt-3 max-w-md text-lg text-cream/80">A birthday, a concert, a dead charger. You make the calls and find out how her month ends.</span>
              <span className="mt-6 flex flex-wrap gap-2 text-[15px] font-semibold" aria-hidden="true">{['Day 1 · Allowance', 'Day 14 · Concert drop', 'Day 18 · Surprise', 'Day 30 · ?'].map(x => <span key={x} className="rounded-full bg-white/12 px-3 py-1 ring-1 ring-white/20">{x}</span>)}</span>
              <span className="mt-auto pt-6"><span className="btn-light">Play the month</span></span>
            </Link>
            <div className="grid gap-3">
              {[['/challenges', 'challenges', `This week: ${weekly.title}`, 'Weekly challenges, scam spotting and badges'], ['/quiz', 'quiz', 'Think you know your money?', 'Money IQ: 19 quick questions, each with the “why”'], ['/scenarios', 'scenarios', 'What would you do?', 'Six quick dilemmas, from concert drops to “registration fees”']].map(([to, icon, h, t]) => (
                <Link key={to} to={to} className="card card-link flex items-center gap-4 p-5 "><TopicIcon slug={icon} className="h-14 w-14 shrink-0" /><span><span className="block text-xl font-extrabold leading-tight">{h}</span><span className="mt-1 block text-[15px] leading-snug text-taupe">{t}</span></span></Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Calculators */}
      <section className="container-dd section-gap" aria-labelledby="tools-h">
        <SectionHead eyebrow="Quick maths" id="tools-h" title="Do the maths before the money moves." link={{ to: '/tools', label: 'All tools' }} />
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[['/tools#budget', 'tools', 'Budget'], ['/tools#instalment', 'concert-instalments', 'Concert instalments'], ['/tools#epf', 'epf-i-simpan', 'EPF contributions'], ['/tools#subscriptions', 'subscriptions', 'Subscriptions']].map(([to, icon, h]) => (
            <li key={to}><Link to={to} className="card card-link flex h-full items-center gap-3 p-4 font-extrabold leading-tight "><TopicIcon slug={icon} className="h-11 w-11 shrink-0" />{h}</Link></li>
          ))}
        </ul>
      </section>

      {/* What is Duit Decoded */}
      <section className="container-dd section-gap" aria-labelledby="intro-h">
        <div className="card grid gap-6 p-6 sm:p-8 md:grid-cols-[1fr_1.4fr] md:items-center">
          <div>
            <p className="eyebrow">What is Duit Decoded?</p>
            <h2 id="intro-h" className="mt-2 text-4xl sm:text-5xl">Money talk, minus the boring bank voice.</h2>
          </div>
          <div>
            <p className="text-lg text-taupe">Duit Decoded is a student-led campaign making financial literacy simple for Malaysian university students. We explain allowances, petrol, instalments, scams and savings through short Reels and the tools on this site. No jargon, no judgement, no selling.</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-3">
              {[['Learn', 'Short guides with official sources'], ['Plan', 'Tools for your own numbers'], ['Play', 'Stories, quizzes and challenges']].map(([h, p]) => (
                <li key={h} className="tile-warm px-4 py-3"><p className="font-extrabold text-forest">{h}</p><p className="text-[15px] text-taupe">{p}</p></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Reels */}
      <section className="section-gap" aria-labelledby="reels-h">
        <div className="container-dd">
          <SectionHead eyebrow="Latest from the campaign" id="reels-h" title="Watch it. Then decode it." />
        </div>
        <ul className="no-scrollbar mx-auto mt-6 flex page-w snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-8 sm:scroll-px-8 sm:px-8" aria-label="Featured Reels (scroll sideways for more)">
          {featured.map(r => <li key={r.id} className="w-[72%] max-w-[18rem] shrink-0 snap-start sm:w-[16rem]"><ReelCard reel={r} /></li>)}
        </ul>
      </section>

      {/* Instagram */}
      <section className="container-dd mt-4" aria-labelledby="ig-h">
        <div className="card flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 id="ig-h" className="text-4xl">Follow Duit Decoded on Instagram</h2>
            <p className="mt-1 text-taupe">New Reels on the money moments every student knows.</p>
          </div>
          <InstagramLink placement="home-cta" button />
        </div>
      </section>

      <section className="container-dd mt-5"><Poll /></section>
    </>
  )
}
