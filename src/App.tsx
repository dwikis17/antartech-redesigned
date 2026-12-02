import { lazy, Suspense } from 'react'
import './site.css'
import { Nav } from './sections/Nav'
import { Hero } from './sections/Hero'
import { Showreel } from './sections/Showreel'
import { Story } from './sections/Story'
import { Services } from './sections/Services'
import { Work } from './sections/Work'
import { Process } from './sections/Process'
import { Articles, Testimonials } from './sections/Testimonials'
import { Contact, Footer } from './sections/Contact'

const StyleGuide = lazy(() => import('./pages/StyleGuide'))

export default function App() {
  if (window.location.pathname.replace(/\/$/, '') === '/styleguide') {
    return (
      <Suspense fallback={null}>
        <StyleGuide />
      </Suspense>
    )
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Showreel />
        <Work />
        <Testimonials />
        <Story />
        <Services />
        <Process />
        <Articles />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
