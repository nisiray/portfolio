import { useEffect } from 'react'
import { Navigation } from './components/Navigation'
import { Hero } from './sections/Hero'
import { Skills } from './sections/Skills'
import { Projects } from './sections/Projects'
import { Contact, Footer } from './sections/Contact'
import './styles/intro.css'
import './styles/motion.css'

// Observe the static page once. Without observer support content stays at rest.
function observeEntrances() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  if (!('IntersectionObserver' in window) || reduced.matches) return
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue
      observer.unobserve(target)
      if (!target.matches(':focus-within')) target.classList.add('arriving')
    }
  }, { rootMargin: '0px 0px 32px' })
  const targets = document.querySelectorAll('.section-heading, .skill-card, .project-card, .contact-info > :is(h2, p), .contact-row > form')
  targets.forEach(node => observer.observe(node))
  // A control reached by keyboard should never wait for its row's stagger.
  const reveal = (event: FocusEvent) => {
    if (event.target instanceof Element) event.target.closest('.arriving')?.classList.remove('arriving')
  }
  function stop() {
    observer.disconnect()
    targets.forEach(node => node.classList.remove('arriving'))
    document.removeEventListener('focusin', reveal)
    reduced.removeEventListener('change', stop)
  }
  document.addEventListener('focusin', reveal)
  reduced.addEventListener('change', stop)
  return stop
}

export function App() {
  useEffect(observeEntrances, [])
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
