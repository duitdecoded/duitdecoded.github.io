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
const RealityCheck = lazy(() => import('./pages/RealityCheck'))
const Glossary = lazy(() => import('./pages/Glossary'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Forecast = lazy(() => import('./pages/Forecast'))
const Goals = lazy(() => import('./pages/Goals'))
const Challenges = lazy(() => import('./pages/Challenges'))
const Multiverse = lazy(() => import('./pages/Multiverse'))
const MoneyMirror = lazy(() => import('./pages/MoneyMirror'))
const Search = lazy(() => import('./pages/Search'))
const ShieldHome = lazy(() => import('./pages/shield/ShieldHome'))
const ShieldMessage = lazy(() => import('./pages/shield/Message'))
const ShieldScreenshot = lazy(() => import('./pages/shield/Screenshot'))
const ShieldLinkCheck = lazy(() => import('./pages/shield/LinkCheck'))
const ShieldHelp = lazy(() => import('./pages/shield/Help'))
const ShieldAlerts = lazy(() => import('./pages/shield/Alerts'))
const ShieldCheckup = lazy(() => import('./pages/shield/Checkup'))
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
        <Route path="reality-check" element={<Suspense fallback={<Loading />}><RealityCheck /></Suspense>} />
        <Route path="glossary" element={<Suspense fallback={<Loading />}><Glossary /></Suspense>} />
        <Route path="dashboard" element={<Suspense fallback={<Loading />}><Dashboard /></Suspense>} />
        <Route path="forecast" element={<Suspense fallback={<Loading />}><Forecast /></Suspense>} />
        <Route path="goals" element={<Suspense fallback={<Loading />}><Goals /></Suspense>} />
        <Route path="challenges" element={<Suspense fallback={<Loading />}><Challenges /></Suspense>} />
        <Route path="multiverse" element={<Suspense fallback={<Loading />}><Multiverse /></Suspense>} />
        <Route path="money-mirror" element={<Suspense fallback={<Loading />}><MoneyMirror /></Suspense>} />
        <Route path="scam-shield" element={<Suspense fallback={<Loading />}><ShieldHome /></Suspense>} />
        <Route path="scam-shield/message" element={<Suspense fallback={<Loading />}><ShieldMessage /></Suspense>} />
        <Route path="scam-shield/screenshot" element={<Suspense fallback={<Loading />}><ShieldScreenshot /></Suspense>} />
        <Route path="scam-shield/link" element={<Suspense fallback={<Loading />}><ShieldLinkCheck /></Suspense>} />
        <Route path="scam-shield/help" element={<Suspense fallback={<Loading />}><ShieldHelp /></Suspense>} />
        <Route path="scam-shield/alerts" element={<Suspense fallback={<Loading />}><ShieldAlerts /></Suspense>} />
        <Route path="scam-shield/checkup" element={<Suspense fallback={<Loading />}><ShieldCheckup /></Suspense>} />
        <Route path="search" element={<Suspense fallback={<Loading />}><Search /></Suspense>} />
        <Route path="*" element={<Suspense fallback={<Loading />}><NotFound /></Suspense>} />
      </Route>
    </Routes>
  )
}
