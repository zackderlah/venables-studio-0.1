import { useDnaCanvas } from '../hooks/useDnaCanvas.js'
import ServiceItem from './ServiceItem.jsx'
import TopBar from './TopBar.jsx'

const SERVICES = [
  {
    id: '01:00',
    title: 'SYSTEMS & INTERFACE',
    description: 'UX DESIGN FOR COMPLEX DATA & HIGH-END BRAND ENVIRONMENTS.',
    features: [
      'VISUAL BRAND ARCHITECTURE',
      'INTERACTIVE MOTION DESIGN',
      'ACCESSIBILITY OPTIMIZATION',
    ],
  },
  {
    id: '02:45',
    title: 'TECHNICAL INFRASTRUCTURE',
    description: 'ENGINEERING ROBUST DIGITAL PRODUCTS WITH SCALABLE FRAMEWORKS.',
    features: ['NEXT-GEN WEB DEVELOPMENT', 'CUSTOM CONTENT ARCHITECTURE'],
  },
]

export default function LabView({ active, onNavigate }) {
  const canvasRef = useDnaCanvas({ densityMultiplier: 1, alignment: 0.75, active })

  const goToArchive = (event) => {
    event.preventDefault()
    onNavigate?.('archive')
  }

  return (
    <section id="lab-view">
      <canvas id="dna-canvas-main" ref={canvasRef} />

      <TopBar
        variant="light"
        fixed
        left="VENABLES // STUDIO 0.1"
        center="STATUS: OPERATIONAL"
        right="EST. 2024"
      />

      <main className="lab-main">
        <nav className="lab-sub-nav">
          <a href="#archive" onClick={goToArchive}>
            → PROJECT ARCHIVE
          </a>
        </nav>

        <header className="hero">
          <h1 className="hero-title">
            DIGI<br />
            TAL<br />
            CRAFT<br />
            VENA<br />
            BLES<br />
            STUDIO —
          </h1>

          <div className="hero-meta">
            <div className="block">
              EST. 2024
              <br />
              GLOBAL OPERATIONS
            </div>
            <div className="block">
              WEB ARCHITECTURE
              <br />
              &amp; EXPERIENCE DESIGN
            </div>
          </div>
        </header>

        <section className="services-section">
          <div className="section-label">
            CAPABILITIES
            <br />
            V. 1.0
          </div>

          <ul className="service-list">
            {SERVICES.map((service) => (
              <ServiceItem key={service.id} {...service} />
            ))}
          </ul>
        </section>

        <footer className="footer">
          <div className="footer-grid">
            <div>
              <div className="footer-heading">
                READY
                <br />
                TO
                <br />
                BUILD?
              </div>
              <a href="#contact" className="cta-btn">
                CONTACT VENABLES
              </a>
            </div>
            <div className="legal-block">
              VENABLES STUDIO, SECTOR 0, DIGITAL DISTRICT. REGISTERED AGENTS OF INTERFACE.
              ALL PROJECTS SUBJECT TO ARCHITECTURAL REVIEW.
            </div>
          </div>
        </footer>
      </main>
    </section>
  )
}
