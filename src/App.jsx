import { lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import useHashRoute from './hooks/useHashRoute'

const HomeOps = lazy(() => import('./pages/HomeOps'))
const pages = { homeops: HomeOps }

export default function App() {
  const route = useHashRoute()
  const Page = pages[route]
  return (
    <>
      <div className="backdrop" aria-hidden><span /><span /><span /></div>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-foam focus:px-4 focus:py-2">
        Saltar al contenido
      </a>
      <div className="relative z-10">
        <Navbar key={route || 'home'} />
        <main id="main">
          {Page ? <Suspense fallback={<div className="min-h-screen" />}><Page /></Suspense> : <Home />}
        </main>
        <footer className="py-10 text-center text-sm text-muted">
          Hecho en Barcelona con café · © {new Date().getFullYear()} Francisco Martín Balagna
        </footer>
      </div>
    </>
  )
}
