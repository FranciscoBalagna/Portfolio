import { lazy, Suspense } from 'react'
import Hero from '../components/Hero'
import Projects from '../components/Projects'

// Las secciones bajo el primer scroll se cargan en diferido.
const Experience = lazy(() => import('../components/Experience'))
const Gallery = lazy(() => import('../components/Gallery'))
const HowIWork = lazy(() => import('../components/HowIWork'))
const Contact = lazy(() => import('../components/Contact'))

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Suspense fallback={null}>
        <Experience />
        <Gallery />
        <HowIWork />
        <Contact />
      </Suspense>
    </>
  )
}
