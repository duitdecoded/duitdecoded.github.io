import { Link } from 'react-router-dom'
import type { Reel } from '../data/reels'
import { topicBySlug } from '../data/topics'
import { track } from '../lib/analytics'
import { TopicIcon } from './TopicIcon'
import { IgIcon } from './InstagramLink'
import { SITE, instagramProfileUrl } from '../config'

/** Placeholder Reel thumbnail in the campaign style, with working "Learn more" and Instagram links (the Reel itself once its URL is set, else the profile). */
export function ReelCard({ reel }: { reel: Reel }) {
  const topic = topicBySlug(reel.topic)
  // Until a Reel's own URL is added, link to the campaign profile instead (still never a guessed Reel URL)
  const href = reel.url || instagramProfileUrl()
  return (
    <article className="card group flex flex-col overflow-hidden">
      <div className="relative aspect-[4/5] overflow-hidden bg-forest p-5 text-cream">
        <div className="absolute -right-10 -bottom-10 h-48 w-48 rounded-full bg-forest-dark/60 transition duration-500 group-hover:scale-110" />
        <div className="absolute right-5 top-5 rounded-full bg-cream/15 px-3 py-1 text-[13px] font-bold uppercase tracking-wider">Reel</div>
        <TopicIcon slug={reel.topic} className="relative h-16 w-16 rounded-2xl bg-cream p-2" />
        <p className="relative mt-4 text-xl font-extrabold leading-tight">{reel.title}</p>
        <p className="relative mt-2 font-serif text-lg italic text-beige">“{reel.hook}”</p>
        <span className="absolute bottom-5 left-5 grid h-12 w-12 place-items-center rounded-full bg-cream text-forest" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        {topic && <span className="chip w-fit">{topic.title}</span>}
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2">
          <Link to={`/decode/${reel.topic}`} className="link-arrow">Learn more →</Link>
          {href
            ? <a href={href} target="_blank" rel="noopener noreferrer" onClick={() => track('instagram_click', { choice: reel.url ? `reel:${reel.id}` : `profile-via:${reel.id}`, topic: reel.topic })}
                className="inline-flex min-h-11 items-center gap-1.5 font-bold text-clay hover:underline"><IgIcon className="h-4 w-4" /> {reel.url ? 'Watch on Instagram' : `Watch on @${SITE.instagramUsername}`}</a>
            : <span className="inline-flex min-h-11 items-center gap-1.5 text-sm text-taupe"><IgIcon className="h-4 w-4" /> Reel link coming soon</span>}
        </div>
      </div>
    </article>
  )
}
