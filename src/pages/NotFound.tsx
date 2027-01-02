import { Link } from 'react-router-dom'
import { SiteMap } from '../components/SiteMap'
import { usePageTitle } from '../components/ui'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <>
    <section className="container-dd pt-10 text-center sm:pt-14">
      <p className="figure text-8xl text-forest">404</p>
      <h1 className="mt-4 text-5xl">This page went missing, like your allowance by week three.</h1>
      <p className="mt-4 text-lg text-taupe">Let’s get you back on track.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3"><Link to="/" className="btn-primary">Go home</Link><Link to="/search" className="btn-secondary">Search the site</Link></div>
    </section>
    <SiteMap title="Or pick a page" id="map-h" />
    </>
  )
}
