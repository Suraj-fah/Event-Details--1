import { useState } from 'react'
import { EventCountdown, GlobalBackground } from './GlobalEffects'

type SectionId = 'overview' | 'timeline' | 'venue' | 'guidelines'

const navigation: { id: SectionId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'timeline', label: 'Schedule' },
  { id: 'venue', label: 'Venue' },
  { id: 'guidelines', label: 'Guidelines' },
]

function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('overview')

  const goToSection = (id: SectionId) => {
    setActiveSection(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main>
      <GlobalBackground />
      <EventCountdown />

      <header className="topbar">
        <a className="brand" href="#top" aria-label="HACKUTSAV home">
          <span className="brand-mark">H<span>+</span></span>
          <span className="brand-name">HACKUTSAV<span>'27</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <button
              className={activeSection === item.id ? 'nav-link active' : 'nav-link'}
              key={item.id}
              onClick={() => goToSection(item.id)}
              type="button"
            >
              {item.label}
            </button>
          ))}
        </nav>
        <a className="top-cta" href="#registration">Registration info <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> THE NEXT ERA STARTS HERE</div>
          <p className="hero-kicker">COLLABORATE. CREATE. DISRUPT.</p>
          <h1>HACKUTSAV <span>'27</span></h1>
          <p className="hero-subtitle">NEXT ERA <strong>HACKATHON</strong></p>
          <p className="hero-description">
            A space for bold ideas, curious minds, and teams ready to build what comes next.
            Explore the event details and get ready to create.
          </p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={() => goToSection('overview')} type="button">
              Explore event <span>↓</span>
            </button>
            <button className="button button-ghost" onClick={() => goToSection('timeline')} type="button">
              View schedule <span>↗</span>
            </button>
          </div>
          <div className="hero-meta">
            <div><span className="meta-label">EVENT DATE</span><strong>19 FEB 2027</strong></div>
            <i />
            <div><span className="meta-label">TIME ZONE</span><strong>IST · UTC+05:30</strong></div>
          </div>
        </div>

        <div className="hero-art" aria-label="Abstract crimson event graphic">
          <div className="art-orbit orbit-a" />
          <div className="art-orbit orbit-b" />
          <div className="art-core"><span>H</span><small>27</small></div>
          <div className="art-cross cross-one" />
          <div className="art-cross cross-two" />
          <div className="art-label label-top">INNOVATION / 2027</div>
          <div className="art-label label-bottom">BUILD THE UNBUILT</div>
          <div className="art-index">01<span>—</span>04</div>
        </div>
        <div className="hero-bottomline"><span>EVENT INTELLIGENCE / 001</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="section overview-section" id="overview">
        <div className="section-heading">
          <div><span className="section-index">01 / EVENT DATA</span><h2>THE EVENT<br /><em>AT A GLANCE.</em></h2></div>
          <p className="section-intro">Everything you need to know before stepping into the HACKUTSAV experience.</p>
        </div>
        <div className="info-grid">
          <article className="info-card feature-card">
            <span className="card-number">01</span><span className="card-symbol">✳</span>
            <p className="card-label">EVENT IDENTITY</p><h3>HACKUTSAV '27</h3>
            <p>Next Era Hackathon — a collaborative event focused on ideas, technology, and building solutions.</p>
            <span className="card-foot">THE NEXT ERA STARTS HERE</span>
          </article>
          <article className="info-card">
            <span className="card-number">02</span><span className="card-symbol">⌁</span>
            <p className="card-label">EVENT CATEGORY</p><h3>HACKATHON</h3>
            <p>A team-based innovation event. Official challenge tracks and participation format will be announced by the organizers.</p>
            <span className="card-foot">FORMAT DETAILS TO BE CONFIRMED</span>
          </article>
          <article className="info-card">
            <span className="card-number">03</span><span className="card-symbol">◎</span>
            <p className="card-label">ORGANIZER</p><h3>HACKUTSAV TEAM</h3>
            <p>Organizer contact details and support channels will be published here once confirmed.</p>
            <span className="card-foot">CONTACT DETAILS PENDING</span>
          </article>
        </div>
      </section>

      <section className="section registration-section" id="registration">
        <div className="section-heading compact-heading">
          <div><span className="section-index">02 / EVENT DURATION</span><h2>MARK YOUR<br /><em>CALENDAR.</em></h2></div>
          <p className="section-intro">Key dates currently listed for HACKUTSAV '27. Please check official announcements for any updates.</p>
        </div>
        <div className="date-track">
          <article className="date-item"><span className="date-dot" /><span className="date-status">REGISTRATION OPENS</span><strong>01 <small>JAN</small></strong><span className="date-year">2027</span></article>
          <article className="date-item"><span className="date-dot" /><span className="date-status">REGISTRATION CLOSES</span><strong>14 <small>FEB</small></strong><span className="date-year">2027</span></article>
          <article className="date-item highlight-date"><span className="date-dot" /><span className="date-status">HACKATHON DAY</span><strong>19 <small>FEB</small></strong><span className="date-year">2027</span></article>
        </div>
        <div className="duration-note"><span className="note-icon">!</span><p><strong>Event duration awaiting confirmation.</strong> The planning information currently contains both 24-hour and 45-hour references. The official duration will be displayed after organizer confirmation.</p></div>
      </section>

      <section className="section schedule-section" id="timeline">
        <div className="section-heading">
          <div><span className="section-index">03 / EVENT TIME TABLE</span><h2>THE RUN<br /><em>OF SHOW.</em></h2></div>
          <p className="section-intro">A clear event timetable will help participants plan each stage. The official session timings have not yet been provided.</p>
        </div>
        <div className="schedule-panel">
          <div className="schedule-top"><span>PROGRAMME / 19.02.2027</span><span className="pending-pill">OFFICIAL SCHEDULE PENDING</span></div>
          <div className="schedule-empty">
            <div className="schedule-icon">◷</div>
            <h3>THE TIMETABLE IS IN DEVELOPMENT.</h3>
            <p>Session names, start times, breaks, submission deadlines, and closing details will appear here after confirmation from the event organizers.</p>
          </div>
          <div className="schedule-bottom"><span>ALL TIMES WILL BE SHOWN IN IST (UTC+05:30)</span><span>STAY TUNED <b>↗</b></span></div>
        </div>
      </section>

      <section className="section venue-section" id="venue">
        <div className="section-heading">
          <div><span className="section-index">04 / VENUE</span><h2>FIND YOUR<br /><em>WAY IN.</em></h2></div>
          <p className="section-intro">We’ll make sure you know exactly where to go before event day.</p>
        </div>
        <div className="venue-panel">
          <div className="venue-graphic"><div className="venue-grid" /><div className="pin">⌖</div><span>LOCATION DATA / AWAITING INPUT</span></div>
          <div className="venue-copy"><span className="card-label">EVENT LOCATION</span><h3>VENUE<br /><em>TO BE ANNOUNCED.</em></h3><p>The campus, building, room number, full address, and directions will be added once confirmed by the organizers.</p><span className="pending-pill">LOCATION PENDING</span></div>
        </div>
      </section>

      <section className="section guidelines-section" id="guidelines">
        <div className="section-heading compact-heading">
          <div><span className="section-index">05 / DISCLAIMER</span><h2>KNOW BEFORE<br /><em>YOU BUILD.</em></h2></div>
          <p className="section-intro">Important participation rules and registration conditions will be published here.</p>
        </div>
        <div className="guideline-row"><span>01</span><div><h3>PARTICIPATION RULES</h3><p>Official eligibility, team-size limits, and participation requirements are awaiting organizer confirmation.</p></div><b>↗</b></div>
        <div className="guideline-row"><span>02</span><div><h3>REGISTRATION CONDITIONS</h3><p>Registration confirmation, required details, and any applicable conditions will be announced officially.</p></div><b>↗</b></div>
        <div className="guideline-row"><span>03</span><div><h3>EVENT INSTRUCTIONS</h3><p>Rules for submissions, conduct, intellectual property, and participant responsibilities will be shared before the event.</p></div><b>↗</b></div>
      </section>

      <footer className="footer">
        <div className="footer-top"><a className="brand" href="#top"><span className="brand-mark">H<span>+</span></span><span className="brand-name">HACKUTSAV<span>'27</span></span></a><p>IDEAS INTO IMPACT.<br />BUILD THE NEXT ERA.</p><button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} type="button">BACK TO TOP ↑</button></div>
        <div className="footer-bottom"><span>© 2027 HACKUTSAV. EVENT DETAILS.</span><span>DESIGNED FOR THE NEXT ERA <b>✳</b></span></div>
      </footer>
    </main>
  )
}

export default App
