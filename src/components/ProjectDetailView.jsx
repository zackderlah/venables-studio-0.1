import { useEffect, useRef, useState } from 'react'
import { useDnaCanvas } from '../hooks/useDnaCanvas.js'
import { PROJECTS } from '../data/projects.js'
import TopBar from './TopBar.jsx'

const EXIT_MS = 300
const ENTER_MS = 350

export default function ProjectDetailView({
  active,
  projectId,
  onNavigate,
  exiting = false,
  targetView = null,
}) {
  const scrollRef = useRef(null)
  // The project currently rendered; swapped mid-animation so the
  // slide-out shows the old project and the slide-in shows the new one.
  const [displayedId, setDisplayedId] = useState(projectId)
  const [animPhase, setAnimPhase] = useState('idle') // 'idle' | 'exiting' | 'entering'
  const [animDir, setAnimDir] = useState(null) // 'next' | 'prev'

  const displayedIndex = Math.max(
    0,
    PROJECTS.findIndex((p) => p.id === displayedId),
  )
  const project = PROJECTS[displayedIndex] || PROJECTS[0]
  const prev = PROJECTS[(displayedIndex - 1 + PROJECTS.length) % PROJECTS.length]
  const next = PROJECTS[(displayedIndex + 1) % PROJECTS.length]

  const canvasRef = useDnaCanvas({
    active,
    densityMultiplier: 1,
    alignment: 0.9,
    getScrollY: () => scrollRef.current?.scrollTop ?? 0,
    scrollParallax: 0.002,
  })

  // Reset scroll when the displayed project actually changes
  // (i.e. at the swap moment, between exit and enter).
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }, [displayedId])

  // Detect incoming projectId prop change and kick off the exit animation.
  useEffect(() => {
    if (projectId === displayedId) return
    if (animPhase !== 'idle') return
    const N = PROJECTS.length
    const fromIdx = PROJECTS.findIndex((p) => p.id === displayedId)
    const toIdx = PROJECTS.findIndex((p) => p.id === projectId)
    if (fromIdx < 0 || toIdx < 0) {
      setDisplayedId(projectId)
      return
    }
    // Circular adjacency: next wraps forward, everything else is treated
    // as "prev" for a coherent directional feel.
    const dir = toIdx === (fromIdx + 1) % N ? 'next' : 'prev'
    setAnimDir(dir)
    setAnimPhase('exiting')
  }, [projectId, displayedId, animPhase])

  // Orchestrate phases: exit -> swap -> enter -> idle.
  useEffect(() => {
    if (animPhase === 'exiting') {
      const t = setTimeout(() => {
        setDisplayedId(projectId)
        setAnimPhase('entering')
      }, EXIT_MS)
      return () => clearTimeout(t)
    }
    if (animPhase === 'entering') {
      const t = setTimeout(() => {
        setAnimPhase('idle')
        setAnimDir(null)
      }, ENTER_MS)
      return () => clearTimeout(t)
    }
    return undefined
  }, [animPhase, projectId])

  const handleBack = (event) => {
    event.preventDefault()
    onNavigate?.('archive')
  }

  const handleHome = (event) => {
    event.preventDefault()
    onNavigate?.('landing')
  }

  const goToProject = (id) => (event) => {
    event.preventDefault()
    onNavigate?.('project', { projectId: id })
  }

  const mainClass = [
    'project-main',
    animPhase === 'exiting' ? `is-exiting-${animDir}` : '',
    animPhase === 'entering' ? `is-entering-${animDir}` : '',
  ]
    .filter(Boolean)
    .join(' ')

  // Slide back down only when returning to the archive. When the user
  // navigates to landing, the landing view slides over the top and the
  // project stays put -- no double-motion.
  const viewClass = exiting && targetView === 'archive' ? 'is-exiting-to-archive' : ''

  return (
    <section id="project-view" className={viewClass} ref={scrollRef}>
      <TopBar
        variant="light"
        fixed
        left={
          <a href="#home" onClick={handleHome} className="project-nav-link">
            VENABLES // ARCHIVE 0.1
          </a>
        }
        center={`PROJECT: ${project.name}`}
        right={`INDEXED ${project.year}`}
      />

      <canvas id="project-canvas" ref={canvasRef} />

      <main className={mainClass} key={displayedId}>
        <section className="project-hero">
          <a href="#archive" className="back-link" onClick={handleBack}>
            &larr; RETURN TO ARCHIVE
          </a>
          <h1
            className="hero-title"
            style={{ '--title-chars': project.name.length }}
          >
            {project.name}
          </h1>
        </section>

        <ProjectImage image={project.images[0]} />

        <section className="content-split">
          <div className="metadata">
            <div className="metadata-item">
              <span className="metadata-label">CLIENT</span>
              <span>{project.client}</span>
            </div>
            <div className="metadata-item">
              <span className="metadata-label">YEAR</span>
              <span>{project.year}</span>
            </div>
            <div className="metadata-item">
              <span className="metadata-label">SECTOR</span>
              <span>{project.sector}</span>
            </div>
            <div className="metadata-item">
              <span className="metadata-label">LOCATION</span>
              <span>{project.location}</span>
            </div>
          </div>
          <div className="narrative">
            {project.narrative.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>

        {project.images.slice(1).map((img) => (
          <ProjectImage key={img.label} image={img} />
        ))}

        <nav className="navigation-footer">
          <a
            href="#prev"
            className="nav-link nav-prev"
            onClick={goToProject(prev.id)}
          >
            <span className="nav-label">PREVIOUS</span>
            <span className="nav-project-name">{prev.name}</span>
          </a>
          <a
            href="#next"
            className="nav-link nav-next"
            onClick={goToProject(next.id)}
          >
            <span className="nav-label">NEXT</span>
            <span className="nav-project-name">{next.name}</span>
          </a>
        </nav>

        <footer className="footer-minimal">
          <div>&copy; 2024 VENABLES STUDIO</div>
          <div>ALL SYSTEMS OPERATIONAL</div>
          <div>COORDINATES: 37.81S 144.96E</div>
        </footer>
      </main>
    </section>
  )
}

function ProjectImage({ image }) {
  return (
    <div
      className="full-bleed-image"
      style={image.tone ? { backgroundColor: image.tone } : undefined}
    >
      <div className="image-placeholder-label">[ {image.label} ]</div>
    </div>
  )
}
