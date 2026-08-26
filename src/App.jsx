import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Install from './components/Install.jsx'
import QuickStart from './components/QuickStart.jsx'
import Shortcuts from './components/Shortcuts.jsx'
import Config from './components/Config.jsx'
import Features from './components/Features.jsx'
import Privacy from './components/Privacy.jsx'
import Feedback from './components/Feedback.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      entries => {
        let delay = 0
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.style.setProperty('--i', delay)
            delay += 1
            e.target.classList.add('visible')
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Install />
        <QuickStart />
        <Shortcuts />
        <Config />
        <Features />
        <Privacy />
        <Feedback />
      </main>
      <Footer />
    </>
  )
}
