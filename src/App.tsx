import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import Home from './pages/Home'

const Decode = lazy(() => import('./pages/Decode'))
const Topic = lazy(() => import('./pages/Topic'))
const Tools = lazy(() => import('./pages/Tools'))
const Quiz = lazy(() => import('./pages/Quiz'))
const Scenarios = lazy(() => import('./pages/Scenarios'))
const About = lazy(() => import('./pages/About'))
const Privacy = lazy(() => import('./pages/Privacy'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const NotFound = lazy(() => import('./pages/NotFound'))

const Loading = () => (
  <div className="container-dd grid min-h-[50vh] place-items-center" role="status" aria-live="polite">
    <span className="flex items-center gap-3 font-bold text-forest"><span className="h-5 w-5 animate-spin rounded-full border-4 border-beige border-t-forest" />Loading…</span>
  </div>
)

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="decode" element={<Suspense fallback={<Loading />}><Decode /></Suspense>} />
        <Route path="decode/:slug" element={<Suspense fallback={<Loading />}><Topic /></Suspense>} />
        <Route path="tools" element={<Suspense fallback={<Loading />}><Tools /></Suspense>} />
        <Route path="quiz" element={<Suspense fallback={<Loading />}><Quiz /></Suspense>} />
        <Route path="scenarios" element={<Suspense fallback={<Loading />}><Scenarios /></Suspense>} />
        <Route path="about" element={<Suspense fallback={<Loading />}><About /></Suspense>} />
        <Route path="privacy" element={<Suspense fallback={<Loading />}><Privacy /></Suspense>} />
        <Route path="dashboard" element={<Suspense fallback={<Loading />}><Dashboard /></Suspense>} />
        <Route path="*" element={<Suspense fallback={<Loading />}><NotFound /></Suspense>} />
      </Route>
    </Routes>
  )
}
