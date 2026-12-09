import { useState } from 'react'
import type { PointerEvent, ReactNode } from 'react'
import sculpture from './assets/contour-sculpture.webp'
import { BarChart } from './components/BarChart'
import { DownloadIcon, ExternalIcon } from './components/Icons'
import { siteConfig } from './config/siteConfig'
import {
  certifications, education, experience, itemsPerSession, likesPerSession, loopRate, pipeline, skills,
} from './data/portfolio'

const metrics = [
  { id: 'views', label: 'Views', title: 'Items viewed per session', unit: 'average', data: itemsPerSession, max: 70,
    finding: 'Deep Consumers viewed more items per session than Deep Engagers.' },
  { id: 'likes', label: 'Likes', title: 'Likes per session', unit: 'average', data: likesPerSession, max: 10,
    finding: 'Deep Engagers recorded more than twice as many likes per session as Deep Consumers.' },
  { id: 'loops', label: 'Loops', title: 'Sessions with consumption-loop behavior', unit: 'share of sessions', data: loopRate, max: 30,
    finding: 'Consumption-loop behavior occurred in 13.34% of all sessions and was more common among Deep Consumers.' },
]

const projects = [
  {
    id: 'civiclens', title: 'CivicLens', category: 'Municipal analytics', value: '16,000+', measure: 'complaint records',
    summary: 'Explore when and where complaints were filed, across agencies, categories, and neighborhoods.',
    tools: 'Python · Pandas · Streamlit',
    detail: 'I prepared the records with Pandas and built KPI dashboards, heatmaps, and filters in Streamlit. The records capture submitted complaints, so they provide a partial picture of service outcomes.',
    repo: siteConfig.projects.cityComplaintRepo, demo: siteConfig.projects.cityComplaintDemo,
  },
  {
    id: 'infraviz', title: 'InfraViz', category: 'Education analytics', value: 'UDISE+', measure: 'school infrastructure data',
    summary: 'Compare infrastructure gaps and teacher workloads across Indian states.',
    tools: 'Python · Pandas · Streamlit · Plotly',
    detail: 'I prepared state-level indicators in Pandas and used Streamlit with Plotly to map infrastructure gaps and teacher workloads. The comparisons depend on the definitions and coverage of the source data.',
    repo: siteConfig.projects.infravizRepo, demo: siteConfig.projects.infravizDemo,
  },
  {
    id: 'placement', title: 'Placement Intelligence', category: 'Predictive modeling', value: '215', measure: 'student records',
    summary: 'Model student placement outcomes and explore the results in an interactive app.',
    tools: 'Python · scikit-learn · Streamlit',
    detail: 'I prepared the data with Pandas and trained a logistic regression model in scikit-learn. The model reported approximately 84% accuracy, but class imbalance can hide errors for the smaller group.',
    repo: siteConfig.projects.placementRepo, demo: siteConfig.projects.placementDemo,
  },
]

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  if (!href) return null
  return <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">{children} <ExternalIcon /></a>
}

function ResumeLink({ className = 'text-link', label = 'Download résumé' }: { className?: string; label?: string }) {
  return <a className={className} href={siteConfig.resumeHref} download={siteConfig.resumeFilename}>{label} <DownloadIcon /></a>
}

function moveArtwork(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse' || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return
  const stage = event.currentTarget
  const bounds = stage.getBoundingClientRect()
  stage.style.setProperty('--art-x', `${((event.clientX - bounds.left) / bounds.width - .5) * 22}px`)
  stage.style.setProperty('--art-y', `${((event.clientY - bounds.top) / bounds.height - .5) * 16}px`)
}

function resetArtwork(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty('--art-x')
  event.currentTarget.style.removeProperty('--art-y')
}

function App() {
  const [metric, setMetric] = useState(metrics[0])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="wordmark" href="#top" aria-label="Kavali Vara Prasad, home">KVP<span>.</span></a>
          <nav aria-label="Main">
            <a href="#projects">Work</a>
            <a href="#experience">About</a>
            <a className="nav-contact" href="#contact">Contact <span aria-hidden="true">↘</span></a>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section id="top" className="hero" aria-labelledby="hero-title" onPointerMove={moveArtwork} onPointerLeave={resetArtwork}>
          <img className="hero-art" src={sculpture} width="1536" height="1024" alt="" fetchPriority="high" />
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <p className="eyebrow hero-role">Data analyst <span>·</span> Hyderabad, India</p>
              <h1 id="hero-title">Kavali Vara <em>Prasad</em></h1>
              <p className="hero-lede">I analyze how people use products and services, then build dashboards that make those patterns visible.</p>
              <div className="actions">
                <a className="button button-primary" href="#projects">Explore my work <span aria-hidden="true">↓</span></a>
                <ResumeLink className="button button-quiet" label="Résumé" />
              </div>
            </div>
            <div className="hero-footer">
              <span>SQL · Python · Power BI · Tableau</span>
              <a href="#doomscroll">Featured case: DoomScroll <span aria-hidden="true">↘</span></a>
            </div>
          </div>
        </section>

        <section id="projects" className="work" aria-labelledby="work-title">
          <div className="wrap">
            <div className="work-head">
              <h2 id="work-title">Selected <em>work.</em></h2>
              <p>Product behavior, public services, and education data.</p>
            </div>

            <article id="doomscroll" className="feature" aria-labelledby="doomscroll-title">
              <div className="feature-grid">
                <div className="feature-copy">
                  <p className="eyebrow">Product &amp; behavioral analytics</p>
                  <h3 id="doomscroll-title">DoomScroll <em>Analytics Engine</em></h3>
                  <p>Who scrolls the deepest, and who engages the most? I compared views, likes, and consumption loops across four segments in a synthetic dataset.</p>
                  <dl className="feature-stats">
                    <div><dt>Behavioral events</dt><dd>855K+</dd></div>
                    <div><dt>Sessions</dt><dd>5,000</dd></div>
                    <div><dt>Segments</dt><dd>4</dd></div>
                  </dl>
                  <div className="links">
                    <ExternalLink href={siteConfig.projects.doomscrollRepo}>View repository</ExternalLink>
                    <ExternalLink href={siteConfig.projects.doomscrollDemo}>Open live report</ExternalLink>
                  </div>
                </div>
                <div className="metric-panel">
                  <div className="metric-head">
                    <h4>Explore the findings</h4>
                    <div className="metric-controls" role="group" aria-label="Select a metric">
                      {metrics.map(item => (
                        <button key={item.id} type="button" aria-pressed={metric.id === item.id} onClick={() => setMetric(item)}>{item.label}</button>
                      ))}
                    </div>
                  </div>
                  <div className="metric-content" aria-live="polite">
                    <BarChart id={metric.id} title={metric.title} unit={metric.unit} data={metric.data} max={metric.max} />
                    <p className="metric-finding">{metric.finding}</p>
                  </div>
                </div>
              </div>
              <details className="feature-details">
                <summary>Read the methodology and limitations</summary>
                <ol className="pipeline">
                  {pipeline.map(step => <li key={step.tool}><strong>{step.tool}</strong><span>{step.text}</span></li>)}
                </ol>
                <p>The dataset represents 5,000 synthetic users and 5,000 sessions. These comparisons describe associations within that dataset and would need validation with real platform data.</p>
              </details>
            </article>

            <div className="project-grid">
              {projects.map(project => (
                <article className="project-card" key={project.id}>
                  <div className={`project-cover cover-${project.id}`}>
                    <span className="eyebrow">{project.category}</span>
                    <p><strong>{project.value}</strong><span>{project.measure}</span></p>
                  </div>
                  <div className="project-body">
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    <span className="tools">{project.tools}</span>
                    <div className="links">
                      <ExternalLink href={project.repo}>View repository</ExternalLink>
                      <ExternalLink href={project.demo}>Open live app</ExternalLink>
                    </div>
                    <details><summary>Methods and limitations</summary><p>{project.detail}</p></details>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="background" aria-labelledby="about-title">
          <div className="wrap bio-grid">
            <div>
              <h2 id="about-title">About <em>me.</em></h2>
              <p className="bio-lede">My background spans analytics and quality control. I like taking a messy dataset through validation, analysis, and reporting so someone else can check and use what I found.</p>
              <ResumeLink />
            </div>
            <div>
              <h3>Experience</h3>
              {experience.map(job => (
                <article key={job.role} className="job">
                  <span className="tools">{job.dates}</span>
                  <h4>{job.role}</h4>
                  <p>{job.org}</p>
                  <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
                </article>
              ))}
            </div>
            <div id="credentials" className="credentials">
              <details>
                <summary>Tools and skills</summary>
                <dl className="skills">{skills.map(skill => <div key={skill.group}><dt>{skill.group}</dt><dd>{skill.items}</dd></div>)}</dl>
              </details>
              <details>
                <summary>Education and certifications</summary>
                <ul className="credentials-list">
                  {education.map(item => <li key={item.name}><strong>{item.name}</strong><span>{item.where} · {item.detail}</span></li>)}
                  {certifications.map(item => <li key={item.name}><strong>{item.name}</strong><span>{item.issuer} · {item.when}</span></li>)}
                </ul>
              </details>
            </div>
          </div>
        </section>

        <footer id="contact" className="contact" aria-labelledby="contact-title">
          <div className="wrap">
            <h2 id="contact-title">Let’s <em>talk.</em></h2>
            <p>Open to data analyst internships and entry-level roles.</p>
            <a className="email" href={`mailto:${siteConfig.email}`}>{siteConfig.email} <ExternalIcon /></a>
            <div className="contact-bottom">
              <div className="links">
                <ExternalLink href={siteConfig.github}>GitHub</ExternalLink>
                <ExternalLink href={siteConfig.linkedin}>LinkedIn</ExternalLink>
              </div>
              <a className="text-link" href="#top">Back to top <span aria-hidden="true">↑</span></a>
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}

export default App
