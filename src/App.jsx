import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import AgentStrip from './components/AgentStrip.jsx'
import About from './components/About.jsx'
import Workflow from './components/Workflow.jsx'
import Install from './components/Install.jsx'
import QuickStart from './components/QuickStart.jsx'
import Features from './components/Features.jsx'
import Shortcuts from './components/Shortcuts.jsx'
import Config from './components/Config.jsx'
import Privacy from './components/Privacy.jsx'
import Feedback from './components/Feedback.jsx'
import Footer from './components/Footer.jsx'
import StatusBar from './components/StatusBar.jsx'
import { NAV } from './data.js'

const SECTION_IDS = NAV.map(([href]) => href)

export default function App() {
  const [active, setActive] = useState('')
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const nodes = SECTION_IDS.map(id => document.querySelector(id)).filter(Boolean)

    let queued = false
    const measure = () => {
      queued = false
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setPct(scrollable > 0 ? Math.min(100, Math.round((window.scrollY / scrollable) * 100)) : 0)

      let current = ''
      for (const node of nodes) {
        if (node.getBoundingClientRect().top <= 160) current = `#${node.id}`
      }
      setActive(current)
    }
    const onScroll = () => {
      if (queued) return
      queued = true
      requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    const items = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      entries => {
        let step = 0
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.style.setProperty('--reveal-step', step)
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
          step += 1
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -48px 0px' },
    )

    items.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        跳到主要内容
      </a>
      <Header active={active} />
      <main id="main">
        <Hero />
        <AgentStrip />
        <About />
        <Workflow />
        <Install />
        <QuickStart />
        <Features />
        <Shortcuts />
        <Config />
        <Privacy />
        <Feedback />
      </main>
      <Footer />
      <StatusBar active={active} pct={pct} />
    </>
  )
}
