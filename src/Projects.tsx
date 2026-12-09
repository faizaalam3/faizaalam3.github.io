import { useEffect, useRef, useState } from 'react'
import { projects, type Project } from './project-data'
import appStoreBadge from './assets/app-store.svg'
import googlePlayBadge from './assets/google-play.png'

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-links" role="group" aria-label={`${project.name} external links`}>
      {project.website && <a className="project-website" href={project.website} target="_blank" rel="noreferrer">Visit website</a>}
      {project.appStore && (
        <a className="store-badge" href={project.appStore} target="_blank" rel="noreferrer">
          <img src={appStoreBadge} alt={`Download ${project.name} on the App Store`} width={120} height={40} />
        </a>
      )}
      {project.playStore && (
        <a className="store-badge store-badge--google" href={project.playStore} target="_blank" rel="noreferrer">
          <img src={googlePlayBadge} alt={`Get ${project.name} on Google Play`} width={155} height={60} />
        </a>
      )}
    </div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const featured = projects.find(project => project.caseStudy)

  useEffect(() => {
    if (!selected) return
    const modal = dialog.current
    if (!modal) return
    modal.showModal()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      modal.close()
      document.body.style.overflow = previousOverflow
    }
  }, [selected])

  if (projects.length === 0) return null

  return (
    <section className="projects shell" id="projects" aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title">Selected work</h2>
        <p>See what I contributed to each app and try the products for yourself.</p>
      </div>
      {featured?.caseStudy && (
        <article className="featured-project" aria-labelledby="featured-title">
          <div className="featured-copy">
            <img className="project-icon" src={featured.logo} alt="" width={48} height={48} loading="lazy" />
            <p className="eyebrow">{featured.category}</p>
            <h3 id="featured-title">{featured.name}</h3>
            <p>{featured.summary}</p>
            <button className="button button-dark" onClick={() => setSelected(featured)} aria-label={`Read the ${featured.name} case study`} aria-haspopup="dialog">Read the case study</button>
            <ProjectLinks project={featured} />
          </div>
          <div className="project-art featured-art">
            {[featured.screenshots[1], featured.screenshots[0]].map(screenshot => (
              <img key={screenshot.src} src={screenshot.src} alt={screenshot.alt} loading="lazy" decoding="async" />
            ))}
          </div>
        </article>
      )}
      <div className="project-grid">
        {projects.filter(project => project !== featured).map(project => (
          <article className="project-card" key={project.id} data-project={project.id}>
            <div className="project-art">
              {project.screenshots.slice(0, 2).map(screenshot => (
                <img key={screenshot.src} src={screenshot.src} alt={screenshot.alt} loading="lazy" decoding="async" />
              ))}
            </div>
            <div className="project-card-body">
              <div className="project-card-heading">
                <img className="project-icon" src={project.logo} alt="" width={44} height={44} loading="lazy" />
                <div>
                  <p className="eyebrow">{project.category}</p>
                  <h3>{project.name}</h3>
                </div>
              </div>
              <p>{project.summary}</p>
              <button className="text-button" onClick={() => setSelected(project)} aria-label={`View ${project.name} project details`} aria-haspopup="dialog">View project</button>
              <ProjectLinks project={project} />
            </div>
          </article>
        ))}
      </div>
      <dialog ref={dialog} className="project-dialog" aria-labelledby="project-dialog-title" aria-describedby="project-dialog-description" onClose={() => setSelected(null)} onClick={event => {
        if (event.target !== event.currentTarget) return
        const bounds = event.currentTarget.getBoundingClientRect()
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) event.currentTarget.close()
      }}>
        {selected && (
          <div className="project-detail">
            <button className="project-close" aria-label="Close project details" onClick={() => dialog.current?.close()} autoFocus>×</button>
            <div className="project-detail-heading">
              <img className="project-icon" src={selected.logo} alt="" width={56} height={56} />
              <div>
                <p className="eyebrow">{selected.category}</p>
                <h3 id="project-dialog-title">{selected.name}</h3>
              </div>
            </div>
            <p className="project-description" id="project-dialog-description">{selected.description}</p>
            <dl className="project-contributions">
              <div>
                <dt>My role</dt>
                <dd>{selected.role}</dd>
              </div>
              <div>
                <dt>What I built</dt>
                <dd>{selected.contribution}</dd>
              </div>
            </dl>
            {selected.caseStudy && (
              <div className="case-study">
                <section>
                  <h4>The challenge</h4>
                  <p>{selected.caseStudy.challenge}</p>
                </section>
                <section>
                  <h4>What changed</h4>
                  <p>{selected.caseStudy.result}</p>
                </section>
              </div>
            )}
            <ProjectLinks project={selected} />
            <ul className="project-gallery" aria-label={`${selected.name} screenshots`}>
              {selected.screenshots.map(screenshot => (
                <li key={screenshot.src}>
                  <img src={screenshot.src} alt={screenshot.alt} loading="lazy" decoding="async" />
                </li>
              ))}
            </ul>
          </div>
        )}
      </dialog>
    </section>
  )
}
