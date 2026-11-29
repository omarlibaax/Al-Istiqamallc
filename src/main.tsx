import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

const url = new URL(window.location.href)
const base = import.meta.env.BASE_URL
const legacyPages = ['home', 'about', 'services', 'destinations', 'packages', 'contact', 'booking']
if (url.hash.startsWith('#/')) {
  const legacyRoute = new URL(url.hash.slice(1), url.origin)
  url.pathname = base + legacyRoute.pathname.slice(1)
  url.search = legacyRoute.search
  url.hash = legacyRoute.hash
} else if (url.pathname === base || url.pathname === base.slice(0, -1)) {
  const page = url.searchParams.get('page')
  if (page && legacyPages.includes(page)) {
    url.searchParams.delete('page')
    url.pathname = base + (page === 'home' ? '' : page)
  }
}
if (url.href !== window.location.href) window.history.replaceState(window.history.state, '', url)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={base}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
