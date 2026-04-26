import { useEffect, useRef } from 'react'
import { useDnaCanvas } from '../hooks/useDnaCanvas.js'
import { METHODOLOGY } from '../data/methodology.js'
import TopBar from './TopBar.jsx'
import TimelineStage from './TimelineStage.jsx'

export default function LandingView({
  onEnter,
  onNavigate,
  view,
  pendingAnchor,
  onAnchorConsumed,
}) {
  const scrollRef = useRef(null)
  const aboutRef = useRef(null)
  const progressRef = useRef(0)
  const prevViewRef = useRef(view)

  const canvasRef = useDnaCanvas({
    densityMultiplier: 1.5,
    alignment: 0.5,
    scrollParallax: 0.0015,
    getScrollY: () => scrollRef.current?.scrollTop ?? 0,
  })

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return undefined

    let rafId = null
    const writeProgress = () => {
      rafId = null
      const max = el.scrollHeight - el.clientHeight
      const raw = max > 0 ? Math.min(1, Math.max(0, el.scrollTop / max)) : 0
      // Accelerate the bone wash so it hits full warmth well before the
      // bottom of the page -- saturates around ~40% scroll.
      const eased = Math.min(1, raw * 2.5)
      progressRef.current = eased
      el.style.setProperty('--invert', eased.toFixed(4))
    }
    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(writeProgress)
    }
    writeProgress()
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      el.removeEventListener('scroll', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  useEffect(() => {
    const prev = prevViewRef.current
    prevViewRef.current = view
    // Only react to transitions INTO landing from another view.
    if (view !== 'landing' || prev === 'landing' || !scrollRef.current) return
    const el = scrollRef.current
    if (pendingAnchor === 'about' && aboutRef.current) {
      // Land already positioned at the About section so the slide-in
      // reveals it directly instead of the hero.
      el.scrollTop = aboutRef.current.offsetTop
      progressRef.current = 1
      el.style.setProperty('--invert', '1')
      onAnchorConsumed?.()
    } else {
      el.scrollTop = 0
      progressRef.current = 0
      el.style.setProperty('--invert', '0')
    }
  }, [view, pendingAnchor, onAnchorConsumed])

  const scrollToAbout = (event) => {
    event.preventDefault()
    aboutRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const scrollToTop = (event) => {
    event.preventDefault()
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goToContact = (event) => {
    event.preventDefault()
    onNavigate?.('contact')
  }

  return (
    <section id="landing-view" ref={scrollRef}>
      <canvas id="landing-canvas" ref={canvasRef} />

      <TopBar
        variant="light"
        fixed
        left={
          <a href="#top" className="landing-nav-link" onClick={scrollToTop}>
            VENABLES // STUDIO 0.1
          </a>
        }
        center="STATUS: DEPLOYING..."
        right={
          <a href="#about" className="landing-nav-link" onClick={scrollToAbout}>
            ABOUT —
          </a>
        }
      />

      <div className="landing-hero">
        <div className="mission-overlay">
          <h2>
            REWRITING
            <br />
            THE ARCHITECTURE
            <br />
            OF DIGITAL
          </h2>
          <p>
            WE REWRITE THE DIGITAL LAYER FOR LOCAL CAFÉS, TRADES, CLINICS, AND STOREFRONTS—STRUCTURE
            BEFORE FLAIR: CLEAR SPINES, ORDERED SURFACES, AND PATHS THAT HOLD UP IN LOCAL SEARCH, ON
            MOBILE, AND IN THE BEAT BEFORE SOMEONE WALKS THROUGH YOUR DOOR.
          </p>
          <a href="#contact" className="hero-cta" onClick={goToContact}>
            BOOK A DISCOVERY CALL <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <div className="enter-container">
          <button type="button" className="enter-btn" onClick={onEnter}>
            <span>STUDIO PORTAL</span>
            VIEW WORK &mdash;
          </button>
        </div>
      </div>

      <section className="landing-about" id="about" ref={aboutRef}>
        <header className="about-intro">
          <span className="about-eyebrow">ABOUT / VENABLES STUDIO</span>
          <h1 className="about-headline">
            A MELBOURNE WEB STUDIO
            <br />
            BUILT FOR LOCAL BUSINESSES.
          </h1>
          <p className="about-lede">
            WE PARTNER WITH MELBOURNE CAFES, TRADES, CLINICS, AND SHOPFRONTS TO BUILD
            BEAUTIFUL, DISTINCTIVE WEBSITES THAT RANK HIGHER, ATTRACT MORE VISITORS, AND
            TURN THEM INTO BOOKINGS, ENQUIRIES, AND SALES.
          </p>
        </header>

        <div className="timeline-container">
          {METHODOLOGY.map((phase, i) => (
            <TimelineStage key={phase.index} {...phase} reversed={i % 2 === 1} />
          ))}
        </div>

        <div className="about-cta">
          <span className="about-cta-eyebrow">[ READY TO BUILD? ]</span>
          <h2 className="about-cta-headline">
            LET&rsquo;S MAKE YOUR
            <br />
            MELBOURNE BUSINESS
            <br />
            IMPOSSIBLE TO IGNORE.
          </h2>
          <p className="about-cta-copy">
            TELL US ABOUT YOUR BUSINESS AND WHAT YOU WANT YOUR NEXT SITE TO DO.
            WE REPLY WITHIN ONE WORKING DAY.
          </p>
          <a href="#contact" className="about-cta-btn" onClick={goToContact}>
            START A PROJECT <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <footer className="about-footer">
          <div>VENABLES // STUDIO V.0.1</div>
          <div>&copy; 2024 VENABLES STUDIO &mdash; MELBOURNE, AUSTRALIA</div>
        </footer>
      </section>
    </section>
  )
}
