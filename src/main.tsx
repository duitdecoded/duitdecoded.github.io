import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App'
import { initAnalytics } from './lib/analytics'
import { removeLocal } from './lib/storage'

initAnalytics()
// Earlier versions saved calculator inputs on the device. Financial inputs are no longer stored: clear any old copies.
for (const k of ['calc:budget', 'calc:instalment', 'calc:epf', 'calc:subs', 'scenarios']) removeLocal(k)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
