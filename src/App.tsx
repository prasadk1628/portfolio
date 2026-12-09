import { useEffect, useRef, useState } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import { siteConfig } from './config/siteConfig'
import { BarChart } from './components/BarChart'
import { CloseIcon, DownloadIcon, ExternalIcon, MenuIcon } from './components/Icons'
import {
  certifications, education, experience, itemsPerSession,
  likesPerSession, loopRate, pipeline, skills,
} from './data/portfolio'

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  if (!href) return null
  return (
    <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">
      {children} <ExternalIcon />
    </a>
  )
}

function ResumeLink({ className, label = 'Download resume (PDF)', onClick }: {
  className: string
  label?: string
  onClick?: () => void
}) {
  return (
    <a className={className} href={siteConfig.resumeHref} download={siteConfig.resumeFilename} onClick={onClick}>
      <DownloadIcon /> {label}
    </a>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const closeMenu = () => setMenuOpen(false)
  const p = siteConfig.projects

  const navigateFromMenu = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!menuOpen || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const target = document.getElementById(event.currentTarget.hash.slice(1))
    target?.focus({ preventScroll: true })
    closeMenu()
  }

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 1041px)')
    const onDesktop = () => {
      if (desktop.matches) setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onDesktop)
    return () => {
      document.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onDesktop)
    }
  }, [menuOpen])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#top" onClick={navigateFromMenu}>{siteConfig.name}</a>
          <button
            ref={menuButton}
            className="menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen(o => !o)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
            <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          </button>
          <nav id="site-nav" className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main">
            <a href="#doomscroll" onClick={navigateFromMenu}>Case study</a>
            <a href="#projects" onClick={navigateFromMenu}>Projects</a>
            <a href="#experience" onClick={navigateFromMenu}>Experience</a>
            <a href="#credentials" onClick={navigateFromMenu}>Skills</a>
            <a href="#contact" onClick={navigateFromMenu}>Contact</a>
            <ResumeLink className="nav-resume" label="Resume" onClick={menuOpen ? () => {
              closeMenu()
              menuButton.current?.focus()
            } : undefined} />
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero" id="top" aria-labelledby="hero-title" tabIndex={-1}>
          <div className="hero-copy">
            <p className="kicker">Entry-level Data Analyst · Hyderabad, India</p>
            <h1 id="hero-title">{siteConfig.name}</h1>
            <p className="lede">
              I use SQL and Python to analyze how people interact with products and services,
              then share the findings in Power BI and Tableau dashboards.
            </p>
            <div className="actions">
              <a className="button button-primary" href="#doomscroll">Explore the case study</a>
              <ResumeLink className="button button-secondary" label="Download resume" />
            </div>
          </div>

          <figure className="hero-figure">
            <figcaption>
              <p className="kicker">DoomScroll Analytics Engine</p>
              <p className="figure-headline">Who watches more, and who likes more?</p>
            </figcaption>
            <BarChart id="hero-items" title="Items viewed per session" unit="average" data={itemsPerSession} max={70} />
            <BarChart id="hero-likes" title="Likes per session" unit="average" data={likesPerSession} max={10} />
          </figure>
        </section>

        <section className="flagship" id="doomscroll" aria-labelledby="doomscroll-title" tabIndex={-1}>
          <div className="shell">
            <div className="flagship-head">
              <div>
                <p className="kicker">Flagship project</p>
                <h2 id="doomscroll-title">DoomScroll Analytics Engine</h2>
              </div>
              <p className="flagship-summary">
                A product analytics case study that turns synthetic interaction events into session metrics,
                four behavior-based segments, and a four-page Power BI report.
              </p>
            </div>

            <ul className="facts" aria-label="Project scale">
              <li><strong>855K+</strong><span>behavioral events</span></li>
              <li><strong>5,000</strong><span>users</span></li>
              <li><strong>5,000</strong><span>sessions</span></li>
              <li><strong>4</strong><span>behavior-based segments</span></li>
            </ul>
            <p className="tools">Python, SQL, SQLite, Power BI</p>
            <div className="project-links">
              <ExternalLink href={p.doomscrollRepo}>View repository</ExternalLink>
              <ExternalLink href={p.doomscrollDemo}>Open live report</ExternalLink>
            </div>

            <div className="cs-row">
              <h3>The question</h3>
              <div className="cs-body">
                <p>
                  Does a person who views more content engage more with it? I separated consumption depth
                  (items viewed per session) from active engagement (likes per session) and compared them
                  across segments.
                </p>
              </div>
            </div>

            <div className="cs-row">
              <h3>The pipeline</h3>
              <div className="cs-body">
                <ol className="pipeline">
                  {pipeline.map(step => (
                    <li key={step.tool}><strong>{step.tool}</strong><span>{step.text}</span></li>
                  ))}
                </ol>
                <p>
                  Sessions were grouped into four behavior-based segments. Three appear in the findings below:
                  Deep Consumers, Deep Engagers, and Light Passive.
                </p>
              </div>
            </div>

            <div className="cs-row">
              <h3>Deep Engagers liked more per session</h3>
              <div className="cs-body">
                <p>
                  Deep Consumers viewed 65.28 items per session, against 50.79 for Deep Engagers. But Deep Engagers
                  logged 9.18 likes per session against 4.09 for Deep Consumers, more than twice as many.
                </p>
                <div className="chart-pair">
                  <BarChart id="f1-items" title="Items viewed per session" unit="average" data={itemsPerSession} max={70} />
                  <BarChart id="f1-likes" title="Likes per session" unit="average" data={likesPerSession} max={10} />
                </div>
              </div>
            </div>

            <div className="cs-row">
              <h3>Deep Consumers had the highest loop rate shown</h3>
              <div className="cs-body">
                <p>
                  Consumption-loop behavior appeared in 13.34% of all sessions. Among Deep Consumers the rate was 29%,
                  among Light Passive users it was 4.56%, so Deep Consumers looped at more than six times that rate.
                </p>
                <BarChart id="f2-loop" title="Sessions with consumption-loop behavior" unit="share of sessions" data={loopRate} max={30} />
              </div>
            </div>

            <div className="cs-row">
              <h3>What it means</h3>
              <div className="cs-body">
                <p>
                  Reporting views and likes separately makes it easier to distinguish viewing depth from active
                  engagement. The four-page Power BI report lets readers explore those patterns by segment.
                </p>
              </div>
            </div>

            <div className="cs-row">
              <h3>Limits</h3>
              <div className="cs-body">
                <p>
                  The comparisons describe associations within the synthetic dataset. They support exploration of
                  the analytical method and would need validation with real platform data.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section shell" id="projects" aria-labelledby="projects-title" tabIndex={-1}>
          <h2 id="projects-title">More projects</h2>

          <div className="project-grid">
            <article className="project-card">
              <div className="project-id">
                <h3>CivicLens</h3>
                <p className="tools">Python, Pandas, Streamlit, geospatial visualization</p>
              </div>
              <p>Explore 16,000+ municipal complaints by agency, location, category, and time.</p>
              <div className="project-links">
                <ExternalLink href={p.cityComplaintRepo}>View repository</ExternalLink>
                <ExternalLink href={p.cityComplaintDemo}>Open live app</ExternalLink>
              </div>
              <details className="project-details">
                <summary>Methods and limitations</summary>
                <p>I prepared the records with Pandas and built KPI dashboards, heatmaps, and filters in Streamlit. The records capture submitted complaints, so they provide a partial picture of underlying issues and service outcomes.</p>
              </details>
            </article>

            <article className="project-card">
              <div className="project-id">
                <h3>InfraViz</h3>
                <p className="tools">Python, Pandas, Streamlit, Plotly</p>
              </div>
              <p>Compare school infrastructure and teacher workloads across Indian states using UDISE+ data.</p>
              <div className="project-links">
                <ExternalLink href={p.infravizRepo}>View repository</ExternalLink>
                <ExternalLink href={p.infravizDemo}>Open dashboard</ExternalLink>
              </div>
              <details className="project-details">
                <summary>Methods and limitations</summary>
                <p>I prepared state-level indicators in Pandas and used Streamlit with Plotly to map infrastructure gaps and teacher workloads. The comparisons depend on the definitions and coverage of the underlying UDISE+ data.</p>
              </details>
            </article>

            <article className="project-card">
              <div className="project-id">
                <h3>Placement Intelligence System</h3>
                <p className="tools">Python, Pandas, scikit-learn, logistic regression, Streamlit</p>
              </div>
              <p>Model placement outcomes from 215 student records and explore the results in Streamlit.</p>
              <div className="project-links">
                <ExternalLink href={p.placementRepo}>View repository</ExternalLink>
                <ExternalLink href={p.placementDemo}>Open live app</ExternalLink>
              </div>
              <details className="project-details">
                <summary>Methods and limitations</summary>
                <p>I prepared the data with Pandas and trained a logistic regression model in scikit-learn. The model reported approximately 84% accuracy, but class imbalance can hide errors for the smaller group.</p>
              </details>
            </article>
          </div>
        </section>

        <section className="section shell" id="experience" aria-labelledby="experience-title" tabIndex={-1}>
          <h2 id="experience-title">Experience</h2>
          {experience.map(job => (
            <article className="job" key={job.role}>
              <p className="job-dates">{job.dates}</p>
              <div>
                <h3>{job.role}</h3>
                <p className="job-org">{job.org}</p>
                <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
              </div>
            </article>
          ))}
        </section>

        <section className="band" id="credentials" aria-labelledby="credentials-title" tabIndex={-1}>
          <div className="shell credentials">
            <div>
              <h2 id="credentials-title">Skills</h2>
              <dl className="skills">
                {skills.map(s => (
                  <div key={s.group}><dt>{s.group}</dt><dd>{s.items}</dd></div>
                ))}
              </dl>
            </div>
            <div>
              <h2>Education and certifications</h2>
              <ul className="plain-list">
                {education.map(e => (
                  <li key={e.name}><strong>{e.name}</strong><span>{e.where}</span><span>{e.detail}</span></li>
                ))}
              </ul>
              <ul className="plain-list">
                {certifications.map(c => (
                  <li key={c.name}>
                    <strong>{c.name}</strong>
                    <span>{c.issuer}, {c.when}</span>
                    {c.simulation && <span className="sim-note">Job simulation, not employment</span>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section shell contact" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
          <h2 id="contact-title">Contact</h2>
          <div className="contact-body">
            <p>
              I’m looking for data analyst internships and entry-level roles where careful investigation and clear
              reporting matter. Email is the fastest way to reach me.
            </p>
            <p className="email-line">
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </p>
            <div className="actions">
              <a className="button button-primary" href={`mailto:${siteConfig.email}?subject=${encodeURIComponent('Data analyst opportunity')}`}>Email me</a>
              <ResumeLink className="button button-secondary" />
            </div>
            <div className="project-links">
              <ExternalLink href={siteConfig.github}>GitHub</ExternalLink>
              <ExternalLink href={siteConfig.linkedin}>LinkedIn</ExternalLink>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <span>© {new Date().getFullYear()} {siteConfig.name}</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  )
}

export default App
