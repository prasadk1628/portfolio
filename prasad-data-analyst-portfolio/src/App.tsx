import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { siteConfig } from './config'
import { BarChart } from './Charts'
import { CloseIcon, DownloadIcon, ExternalIcon, MenuIcon } from './Icons'
import {
  certifications, education, experience, itemsPerSession,
  likesPerSession, loopRate, pipeline, skills,
} from './content'

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  if (!href) return null
  return (
    <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">
      {children} <ExternalIcon />
    </a>
  )
}

function ResumeLink({ className, label = 'Download resume (PDF)' }: { className: string; label?: string }) {
  return (
    <a className={className} href={siteConfig.resumeHref} download={siteConfig.resumeFilename}>
      <DownloadIcon /> {label}
    </a>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const closeMenu = () => setMenuOpen(false)
  const p = siteConfig.projects

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#top" onClick={closeMenu}>{siteConfig.name}</a>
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
            <a href="#doomscroll" onClick={closeMenu}>DoomScroll</a>
            <a href="#projects" onClick={closeMenu}>More projects</a>
            <a href="#experience" onClick={closeMenu}>Experience</a>
            <a href="#credentials" onClick={closeMenu}>Skills and credentials</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <ResumeLink className="nav-resume" label="Resume" />
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">Scrolling the most isn’t the same as engaging the most.</h1>
            <p className="lede">
              I’m Kavali Vara Prasad, an entry-level data analyst in Hyderabad. In my DoomScroll project,
              Deep Consumers viewed more items per session than Deep Engagers (65.28 vs 50.79), yet Deep Engagers
              liked more than twice as often (9.18 vs 4.09 likes per session). I built the SQL pipeline and the
              Power BI report behind that finding.
            </p>
            <p className="seeking">I’m looking for data analyst internships and entry-level roles.</p>
            <div className="actions">
              <a className="button button-primary" href="#doomscroll">Read the case study</a>
              <ResumeLink className="button button-secondary" />
            </div>
          </div>

          <figure className="hero-figure">
            <figcaption>
              <strong>DoomScroll Analytics Engine.</strong> Per-session averages by behavior-based segment.
              Each chart starts at zero.
            </figcaption>
            <BarChart id="hero-items" title="Items viewed per session" unit="average" data={itemsPerSession} max={70} />
            <BarChart id="hero-likes" title="Likes per session" unit="average" data={likesPerSession} max={10} />
          </figure>
        </section>

        <section className="flagship" id="doomscroll" aria-labelledby="doomscroll-title">
          <div className="shell">
            <div className="flagship-head">
              <div>
                <p className="kicker">Flagship project</p>
                <h2 id="doomscroll-title">DoomScroll Analytics Engine</h2>
              </div>
              <p className="flagship-summary">
                An end-to-end product and behavioral analytics project: from raw interaction events to session-level
                metrics, four behavior-based segments, and a four-page Power BI report.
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
              <h3>Finding 1: viewing more is not engaging more</h3>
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
              <h3>Finding 2: loop rates differ sharply by segment</h3>
              <div className="cs-body">
                <p>
                  Consumption-loop behavior appeared in 13.34% of all sessions. Among Deep Consumers the rate was 29%;
                  among Light Passive users it was 4.56%, so Deep Consumers looped at more than six times that rate.
                </p>
                <BarChart id="f2-loop" title="Sessions with consumption-loop behavior" unit="share of sessions" data={loopRate} max={30} />
              </div>
            </div>

            <div className="cs-row">
              <h3>What it means</h3>
              <div className="cs-body">
                <p>
                  In this data, a segment with higher consumption depth showed lower engagement than another
                  segment, so depth alone should not stand in for engagement. The four-page Power BI report makes
                  these descriptive patterns explorable; they do not show that viewing causes or prevents likes.
                </p>
              </div>
            </div>

            <div className="cs-row">
              <h3>Limits</h3>
              <div className="cs-body">
                <p>
                  This is observational analysis. The segment differences describe association; they do not show
                  that one behavior causes another.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section shell" id="projects" aria-labelledby="projects-title">
          <h2 id="projects-title">Projects</h2>

          <article className="project-row">
            <div className="project-id">
              <p className="kicker">Flagship project</p>
              <h3>DoomScroll Analytics Engine</h3>
              <p className="tools">Python, SQL, SQLite, Power BI</p>
            </div>
            <dl className="project-facts">
              <div><dt>Problem</dt><dd>Separate content consumption from active engagement instead of treating more viewing as more engagement.</dd></div>
              <div><dt>Context</dt><dd>855K+ behavioral events across 5,000 users and 5,000 sessions, grouped into four behavior-based segments.</dd></div>
              <div><dt>Method</dt><dd>Python → SQLite → SQL → four-page Power BI report, with session-level metrics and segment comparisons.</dd></div>
              <div><dt>Findings</dt><dd>Deep Consumers viewed 65.28 items per session versus 50.79 for Deep Engagers; Deep Engagers recorded 9.18 likes versus 4.09. Consumption-loop behavior appeared in 13.34% of sessions, including 29% of Deep Consumer sessions and 4.56% of Light Passive sessions.</dd></div>
              <div><dt>Limitations</dt><dd>Observational segment differences show association, not causation.</dd></div>
            </dl>
            <div className="project-links">
              <a className="text-link" href="#doomscroll">Read the full case study</a>
              <ExternalLink href={p.doomscrollRepo}>View repository</ExternalLink>
            </div>
          </article>

          <article className="project-row">
            <div className="project-id">
              <h3>City Complaint Intelligence System</h3>
              <p className="tools">Python, Pandas, Streamlit, geospatial visualization</p>
            </div>
            <dl className="project-facts">
              <div><dt>Problem</dt><dd>Make municipal complaint data easier to explore across agencies, complaint types, time periods, and locations.</dd></div>
              <div><dt>Context</dt><dd>16,000+ municipal complaint records.</dd></div>
              <div><dt>Method</dt><dd>Prepare and analyze records with Python and Pandas, then present them in an interactive Streamlit app with geospatial views.</dd></div>
              <div><dt>Features</dt><dd>KPI dashboards, heatmaps, and dynamic filters let users explore where and when complaints are recorded, which categories or agencies they concern, and how those views compare.</dd></div>
              <div><dt>Limitations</dt><dd>Complaint records describe submitted reports and do not by themselves establish the full rate of underlying issues or service outcomes.</dd></div>
            </dl>
            <div className="project-links">
              <ExternalLink href={p.cityComplaintRepo}>View repository</ExternalLink>
              <ExternalLink href={p.cityComplaintDemo}>Open live app</ExternalLink>
            </div>
          </article>

          <article className="project-row">
            <div className="project-id">
              <h3>InfraViz — Education Infrastructure Analytics</h3>
              <p className="tools">Python, Tableau, UDISE+</p>
            </div>
            <dl className="project-facts">
              <div><dt>Problem</dt><dd>Make differences in school infrastructure and teacher load easier to compare across states.</dd></div>
              <div><dt>Context</dt><dd>UDISE+ education data, examined at state level.</dd></div>
              <div><dt>Method</dt><dd>Use Python to prepare and compare state-level indicators, then organize the comparisons in Tableau.</dd></div>
              <div><dt>Visualization</dt><dd>Comparative dashboards and geographic views are designed to surface infrastructure gaps and teacher-overload patterns for further investigation.</dd></div>
              <div><dt>Limitations</dt><dd>The comparisons are descriptive and depend on the definitions and coverage of the source data; no causal conclusions or unprovided metrics are asserted.</dd></div>
            </dl>
            <div className="project-links">
              <ExternalLink href={p.infravizRepo}>View repository</ExternalLink>
              <ExternalLink href={p.infravizDemo}>Open dashboard</ExternalLink>
            </div>
          </article>

          <article className="project-row">
            <div className="project-id">
              <h3>Placement Intelligence System</h3>
              <p className="tools">Python, Pandas, scikit-learn, logistic regression, Streamlit</p>
            </div>
            <dl className="project-facts">
              <div><dt>Problem</dt><dd>Explore whether student-record features can help estimate placement outcomes.</dd></div>
              <div><dt>Context</dt><dd>215 student records.</dd></div>
              <div><dt>Method</dt><dd>Prepare the data with Pandas, train a logistic regression model with scikit-learn, and present the analysis in Streamlit.</dd></div>
              <div><dt>Reported result</dt><dd>Approximately 84% model accuracy.</dd></div>
              <div><dt>Limitations</dt><dd>Class imbalance can make accuracy misleading and obscure errors on the less-represented class. The model is an estimate, not a guarantee of an individual student’s placement.</dd></div>
            </dl>
            <div className="project-links">
              <ExternalLink href={p.placementRepo}>View repository</ExternalLink>
              <ExternalLink href={p.placementDemo}>Open live app</ExternalLink>
            </div>
          </article>
        </section>

        <section className="section shell" id="experience" aria-labelledby="experience-title">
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

        <section className="band" id="credentials" aria-labelledby="credentials-title">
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

        <section className="section shell contact" id="contact" aria-labelledby="contact-title">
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
