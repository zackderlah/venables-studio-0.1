import { useRef, useState } from 'react'
import { useDnaCanvas } from '../hooks/useDnaCanvas.js'
import TopBar from './TopBar.jsx'

const PROJECT_TYPES = [
  'NEW WEBSITE',
  'REDESIGN / REBUILD',
  'SEO & GROWTH',
  'ONGOING PARTNERSHIP',
  'NOT SURE YET',
]

const INITIAL_FORM = {
  name: '',
  email: '',
  business: '',
  projectType: PROJECT_TYPES[0],
  message: '',
}

export default function ContactView({ active, onNavigate }) {
  const scrollRef = useRef(null)
  const [form, setForm] = useState(INITIAL_FORM)
  const [transmitted, setTransmitted] = useState(false)

  const canvasRef = useDnaCanvas({
    active,
    densityMultiplier: 1.1,
    alignment: 0.85,
    radius: 170,
    ySpacing: 16,
    yOffsetRatio: 0.05,
    size: 13,
    baseCount: 75,
    strokeStyle: 'rgba(0,0,0,0.08)',
    timeStep: 0.006,
    alphaNear: 0.85,
    alphaFar: 0.2,
    scrollParallax: 0.0015,
    getScrollY: () => scrollRef.current?.scrollTop ?? 0,
  })

  const handleExit = (event) => {
    event.preventDefault()
    onNavigate?.('landing')
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const subject = encodeURIComponent(
      `NEW ENQUIRY — ${form.projectType}${form.business ? ` / ${form.business}` : ''}`,
    )
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Business: ${form.business || '—'}`,
        `Project type: ${form.projectType}`,
        '',
        'Message:',
        form.message,
      ].join('\n'),
    )
    window.location.href = `mailto:studio@venables.xyz?subject=${subject}&body=${body}`
    setTransmitted(true)
  }

  const handleReset = () => {
    setForm(INITIAL_FORM)
    setTransmitted(false)
  }

  return (
    <section id="contact-view" ref={scrollRef}>
      <TopBar
        variant="light"
        fixed
        left="VENABLES // CONTACT_v0.1"
        center="TRANSMISSION: OPEN"
        right={
          <a href="#index" className="contact-back-link" onClick={handleExit}>
            RETURN TO INDEX
          </a>
        }
      />

      <canvas id="contact-canvas" ref={canvasRef} />

      <main className="contact-main">
        <header className="contact-header">
          <span className="contact-eyebrow">CONTACT / VENABLES STUDIO</span>
          <h1 className="contact-headline">
            LET&rsquo;S BUILD
            <br />
            SOMETHING WORTH
            <br />
            BUILDING.
          </h1>
          <p className="contact-lede">
            TELL US ABOUT YOUR BUSINESS AND WHAT YOU WANT YOUR NEXT SITE TO DO.
            WE READ EVERY MESSAGE AND REPLY WITHIN ONE WORKING DAY.
          </p>
        </header>

        <div className="contact-grid">
          <section className="contact-form-section">
            <div className="contact-form-label">[ TRANSMISSION_FORM ]</div>

            {transmitted ? (
              <div className="contact-success">
                <h2>MESSAGE TRANSMITTED.</h2>
                <p>
                  YOUR MAIL CLIENT HAS OPENED WITH YOUR MESSAGE READY TO SEND.
                  ONCE IT&rsquo;S AWAY, WE&rsquo;LL REPLY WITHIN ONE WORKING DAY.
                </p>
                <button type="button" className="contact-submit" onClick={handleReset}>
                  SEND ANOTHER <span aria-hidden="true">&rarr;</span>
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="field">
                  <label htmlFor="name">01 / NAME</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="YOUR NAME"
                  />
                </div>

                <div className="field">
                  <label htmlFor="email">02 / EMAIL</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="YOU@COMPANY.COM"
                  />
                </div>

                <div className="field">
                  <label htmlFor="business">03 / BUSINESS</label>
                  <input
                    id="business"
                    name="business"
                    type="text"
                    autoComplete="organization"
                    value={form.business}
                    onChange={handleChange}
                    placeholder="BUSINESS NAME (OPTIONAL)"
                  />
                </div>

                <div className="field">
                  <label htmlFor="projectType">04 / PROJECT TYPE</label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={form.projectType}
                    onChange={handleChange}
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field field--message">
                  <label htmlFor="message">05 / TELL US ABOUT YOUR PROJECT</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="GOALS, EXISTING SITE (IF ANY), TIMELINE, ANYTHING ELSE..."
                  />
                </div>

                <button type="submit" className="contact-submit">
                  TRANSMIT MESSAGE <span aria-hidden="true">&rarr;</span>
                </button>
              </form>
            )}
          </section>

          <aside className="contact-info">
            <div className="contact-info-block">
              <span className="contact-info-label">[ 01 ] DIRECT</span>
              <a href="mailto:studio@venables.xyz" className="contact-info-value">
                studio@venables.xyz
              </a>
            </div>
            <div className="contact-info-block">
              <span className="contact-info-label">[ 02 ] LOCATION</span>
              <span className="contact-info-value">
                MELBOURNE
                <br />
                AUSTRALIA
              </span>
            </div>
            <div className="contact-info-block">
              <span className="contact-info-label">[ 03 ] HOURS</span>
              <span className="contact-info-value">
                MON &ndash; FRI
                <br />
                09:00 &ndash; 18:00 AEDT
              </span>
            </div>
            <div className="contact-info-block">
              <span className="contact-info-label">[ 04 ] RESPONSE</span>
              <span className="contact-info-value">
                WITHIN 1 WORKING DAY
              </span>
            </div>
          </aside>
        </div>

        <footer className="contact-footer">
          <div>VENABLES // CONTACT V.0.1</div>
          <div>&copy; 2024 VENABLES STUDIO &mdash; MELBOURNE, AUSTRALIA</div>
        </footer>
      </main>
    </section>
  )
}
