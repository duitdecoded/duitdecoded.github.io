import { Link } from 'react-router-dom'
import { TOPICS } from '../data/topics'
import { REELS } from '../data/reels'
import { TopicIcon } from '../components/TopicIcon'
import { ReelCard } from '../components/ReelCard'
import { Poll } from '../components/Feedback'
import { usePageTitle } from '../components/ui'
import { InstagramLink } from '../components/InstagramLink'

function HeroArt() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md" aria-hidden="true">
      <div className="absolute inset-6 rounded-full bg-sand" />
      <div className="absolute left-[8%] top-[14%] w-[62%] -rotate-6 animate-floaty card p-5">
        <p className="text-sm font-bold text-taupe">Monthly allowance</p>
        <p className="text-4xl font-extrabold text-forest">RM500</p>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-sand"><div className="h-full w-[64%] rounded-full bg-forest" /></div>
        <p className="mt-2 text-xs font-semibold text-taupe">Essentials first. Then savings. Then fun.</p>
      </div>
      <div className="absolute bottom-[12%] right-[4%] w-[56%] rotate-3 card p-5" style={{ animation: 'floaty 6s ease-in-out infinite .8s' }}>
        <p className="text-sm font-bold text-taupe">RM100 × 6 months</p>
        <p className="text-3xl font-extrabold text-clay">= RM600</p>
        <p className="mt-1 text-xs font-semibold text-taupe">The total doesn’t disappear.</p>
      </div>
      <div className="absolute right-[12%] top-[8%] grid h-20 w-20 place-items-center rounded-full bg-gold text-2xl font-extrabold text-forest-dark shadow-lg">RM</div>
    </div>
  )
}

export default function Home() {
  usePageTitle('')
  const featured = REELS.filter(r => r.featured)
  return (
    <>
      <section className="container-dd grid items-center gap-10 pt-12 pb-16 sm:pt-20 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="eyebrow animate-rise">For Malaysian university students</p>
          <h1 className="mt-4 text-5xl sm:text-7xl animate-rise" style={{ animationDelay: '60ms' }}>
            Money can be confusing. <span className="text-forest">Let’s decode it.</span>
          </h1>
          <p className="mt-6 max-w-xl text-xl text-taupe animate-rise" style={{ animationDelay: '120ms' }}>
            Real money lessons for real student life. Learn smarter, spend wiser and make money make sense.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 animate-rise" style={{ animationDelay: '180ms' }}>
            <Link to="/decode" className="btn-primary text-lg">Explore Your Money</Link>
            <Link to="/quiz" className="btn-secondary text-lg">Test Your Money IQ</Link>
          </div>
        </div>
        <HeroArt />
      </section>

      <section className="container-dd py-12" aria-labelledby="topics-h">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Decode your money</p>
            <h2 id="topics-h" className="mt-2 text-4xl sm:text-5xl">Pick a topic. Get the real talk.</h2>
          </div>
          <Link to="/decode" className="font-bold text-forest hover:underline">All topics →</Link>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOPICS.map((t, i) => (
            <li key={t.slug} className="animate-rise" style={{ animationDelay: `${i * 40}ms` }}>
              <Link to={`/decode/${t.slug}`} className="card group flex h-full flex-col p-6 transition hover:-translate-y-1 hover:ring-forest">
                <TopicIcon slug={t.slug} className="h-14 w-14 transition group-hover:scale-110" />
                <span className="chip mt-4 w-fit">{t.category}</span>
                <h3 className="mt-3 text-xl">{t.title}</h3>
                <p className="mt-2 text-[15px] text-taupe">{t.short}</p>
                <span className="mt-auto pt-4 font-bold text-forest">Decode it →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-dd py-12">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest px-6 py-12 text-cream sm:px-12 sm:py-16">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-forest-dark/50" aria-hidden="true" />
          <div className="absolute -bottom-20 right-24 h-40 w-40 rounded-full bg-gold/20" aria-hidden="true" />
          <div className="relative grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[.14em] text-gold">Money IQ Quiz</p>
              <h2 className="mt-3 text-4xl text-cream sm:text-5xl">Think you know your money?</h2>
              <p className="mt-4 max-w-lg text-lg text-cream/80">19 quick questions on budgeting, EPF, credit cards, BNPL, scams and more. Every answer comes with the “why”.</p>
            </div>
            <div className="flex flex-col gap-3 md:items-end">
              <Link to="/quiz" className="btn bg-cream text-lg text-forest hover:bg-gold">Take the quiz</Link>
              <Link to="/scenarios" className="font-bold text-cream underline-offset-4 hover:underline">Or try “What Would You Do?” →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-dd py-12" aria-labelledby="reels-h">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Latest from the campaign</p>
            <h2 id="reels-h" className="mt-2 text-4xl sm:text-5xl">Watch it. Then decode it.</h2>
          </div>
          <InstagramLink placement="home-reels" />
        </div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map(r => <li key={r.id}><ReelCard reel={r} /></li>)}
        </ul>
      </section>

      <section className="container-dd grid gap-6 py-12 lg:grid-cols-[1fr_1fr]">
        <Poll />
        <div className="card flex flex-col justify-center p-6 sm:p-8">
          <p className="eyebrow">Money Tools</p>
          <h3 className="mt-2 text-2xl sm:text-3xl">Do the maths in seconds</h3>
          <ul className="mt-4 space-y-2 text-lg">
            <li><Link className="font-bold text-forest hover:underline" to="/tools#budget">Student Budget Calculator</Link></li>
            <li><Link className="font-bold text-forest hover:underline" to="/tools#instalment">Concert Instalment Calculator</Link></li>
            <li><Link className="font-bold text-forest hover:underline" to="/tools#epf">EPF Contribution Calculator</Link></li>
            <li><Link className="font-bold text-forest hover:underline" to="/tools#subscriptions">Subscription Cost Calculator</Link></li>
          </ul>
        </div>
      </section>
    </>
  )
}
