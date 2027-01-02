import { Link } from 'react-router-dom'
import { NAV_GROUPS } from '../data/nav'

/** Everything on the site, grouped like the menu. */
export function SiteMap({ title, id = 'how-h' }: { title: string; id?: string }) {
  return (
    <section className="container-dd section-gap" aria-labelledby={id}>
      <h2 id={id} className="text-4xl sm:text-5xl">{title}</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {NAV_GROUPS.map(g => <div key={g.id} className="card p-6"><h3 className="text-2xl text-forest">{g.label}</h3><ul className="mt-2">{g.items.map(i => <li key={i.to}><Link className="link-arrow" to={i.to}>{i.label} →</Link></li>)}</ul></div>)}
      </div>
    </section>
  )
}
