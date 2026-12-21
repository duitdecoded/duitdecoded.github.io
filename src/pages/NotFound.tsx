import { Link } from 'react-router-dom'
import { usePageTitle } from '../components/ui'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <section className="container-dd py-24 text-center">
      <p className="text-7xl font-extrabold text-forest">404</p>
      <h1 className="mt-4 text-4xl">This page went missing, like your allowance by week three.</h1>
      <p className="mt-4 text-lg text-taupe">Let’s get you back on track.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3"><Link to="/" className="btn-primary">Go home</Link><Link to="/search" className="btn-secondary">Search the site</Link></div>
    </section>
  )
}
