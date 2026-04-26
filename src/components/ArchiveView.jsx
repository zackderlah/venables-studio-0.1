import { useRef } from 'react'
import { useDnaCanvas } from '../hooks/useDnaCanvas.js'
import { PROJECTS } from '../data/projects.js'
import TopBar from './TopBar.jsx'

export default function ArchiveView({ active, onNavigate }) {
  const scrollRef = useRef(null)

  const canvasRef = useDnaCanvas({
    active,
    densityMultiplier: 1.3,
    alignment: 0.82,
    radius: 220,
    ySpacing: 20,
    yOffsetRatio: 0.05,
    size: 15,
    baseCount: 65,
    lineWidth: 1,
    timeStep: 0.008,
    alphaNear: 1,
    alphaFar: 0.3,
    scrollParallax: 0.002,
    getScrollY: () => scrollRef.current?.scrollTop ?? 0,
    color: '0, 255, 65',
    font: 'monospace',
    bases: ['0', '1', '0', '1'],
    angleStep: 0.06,
    glowThreshold: 1.1,
    glowColor: '#00ff41',
    glowBlur: 10,
    dynamicStroke: true,
    strokeOpacityMultiplier: 0.2,
  })

  const handleExit = (event) => {
    event.preventDefault()
    onNavigate?.('landing')
  }

  const handleHome = (event) => {
    event.preventDefault()
    onNavigate?.('landing')
  }

  const handleAbout = (event) => {
    event.preventDefault()
    onNavigate?.('landing', { anchor: 'about' })
  }

  return (
    <section id="archive-view" ref={scrollRef}>
      <TopBar
        variant="dark"
        fixed
        left={
          <a href="#home" className="landing-nav-link" onClick={handleHome}>
            VENABLES // STUDIO 0.1
          </a>
        }
        center="STATUS: DEPLOYING..."
        right={
          <a href="#about" className="landing-nav-link" onClick={handleAbout}>
            ABOUT &mdash;
          </a>
        }
      />

      <canvas id="archive-canvas" ref={canvasRef} />

      <main className="archive-main">
        <header className="archive-header">
          <a href="#core" className="back-link" onClick={handleExit}>
            _EXIT_TO_CORE
          </a>
          <h1>
            PROJECT
            <br />
            ARCHIVE
          </h1>
          <p>
            A SELECTION OF WEBSITES AND DIGITAL WORK WE HAVE BUILT FOR CLIENTS. CLICK A ROW TO OPEN
            THE PROJECT.
          </p>
        </header>

        <div className="project-table">
          <div className="table-head">
            <div>Project Identifier</div>
            <div>Entity</div>
            <div>Cycle</div>
            <div>Classification</div>
          </div>

          {PROJECTS.map((project) => (
            <a
              key={project.id}
              href={`#${project.id}`}
              className="project-row"
              onClick={(e) => {
                e.preventDefault()
                onNavigate?.('project', { projectId: project.id })
              }}
            >
              <div className="project-name">{project.name}</div>
              <div className="project-client">{project.client}</div>
              <div className="project-year">{project.year}</div>
              <div className="project-cat">{project.category}</div>
            </a>
          ))}
        </div>

        <footer className="footer-minimal">
          <div>© 2024 VENABLES STUDIO // DECRYPTED</div>
          <div>
            <span className="status-glow" />
            SECURE_CONNECTION_ESTABLISHED
          </div>
          <div>RELAY: [35.6895° N, 139.6917° E]</div>
        </footer>
      </main>
    </section>
  )
}
