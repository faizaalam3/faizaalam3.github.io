import { useEffect, useRef, useState } from 'react'
import { projects, type Project } from './project-data'

function StoreLink({ store, href }: { store: 'apple' | 'google'; href: string }) {
  return (
    <a className="store-link" href={href} target="_blank" rel="noreferrer">
      {store === 'apple' ? (
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.1 12.5c0-2.1 1.7-3.2 1.8-3.3-1-1.5-2.5-1.7-3-1.7-1.3-.1-2.5.8-3.2.8-.6 0-1.6-.8-2.6-.8-1.4 0-2.8.9-3.5 2.1-1.5 2.6-.4 6.5 1 8.6.7 1 1.5 2.1 2.6 2.1 1.1-.1 1.5-.7 2.8-.7 1.3 0 1.7.7 2.9.7 1.2 0 1.9-1 2.6-2 .8-1.2 1.2-2.4 1.2-2.4-.1 0-2.6-1-2.6-3.4ZM15 6.1c.6-.8 1.1-1.8 1-2.9-.9 0-2 .6-2.7 1.4-.6.7-1.2 1.8-1 2.9 1 .1 2-.5 2.7-1.4Z" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#55c2ff" d="M4 3 14 12 4 21Z"/><path fill="#6ee69b" d="m4 3 13 7-3 2Z"/><path fill="#ffcf54" d="m17 10 4 2-4 2-3-2Z"/><path fill="#ff7777" d="M4 21 14 12l3 2Z"/></svg>
      )}
      <span><small>{store === 'apple' ? 'Download on the' : 'GET IT ON'}</small><strong>{store === 'apple' ? 'App Store' : 'Google Play'}</strong></span>
    </a>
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
    <section className="projects" id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Selected work.</h2>
      {featured?.caseStudy && (
        <article className="featured-project" aria-labelledby="featured-title">
          <div className="featured-copy">
            <p className="label">{featured.category}</p>
            <h3 id="featured-title">{featured.name}</h3>
            <p>{featured.caseStudy.challenge}</p>
            <p>{featured.caseStudy.result}</p>
            <button className="button button-dark" onClick={() => setSelected(featured)} aria-label={`View ${featured.name} project details`} aria-haspopup="dialog">View project</button>
          </div>
          <div className="featured-previews">
            {featured.screenshots.slice(0, 2).map(screenshot => (
              <img key={screenshot.src} src={screenshot.src} alt={screenshot.alt} loading="lazy" decoding="async" />
            ))}
          </div>
        </article>
      )}
      <div className="project-grid">
        {projects.filter(project => project !== featured).map(project => (
          <button key={project.id} className="project-card" data-project={project.id} onClick={() => setSelected(project)} aria-label={`View ${project.name} project details`} aria-haspopup="dialog">
            <span className="project-previews">
              {project.screenshots.slice(0, 2).map(screenshot => (
                <img key={screenshot.src} src={screenshot.src} alt="" loading="lazy" decoding="async" />
              ))}
            </span>
            <span className="project-card-footer">
              <img className="project-icon" src={project.logo} alt="" width={44} height={44} loading="lazy" />
              <span><strong>{project.name}</strong><small>{project.category}</small></span>
              <span className="project-open" aria-hidden="true">View</span>
            </span>
          </button>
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
                <p className="label">{selected.category}</p>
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
            <div className="project-links">
              {selected.website ? <a className="button button-dark" href={selected.website} target="_blank" rel="noreferrer">Visit website</a> : <>
                {selected.appStore && <StoreLink store="apple" href={selected.appStore} />}
                {selected.playStore && <StoreLink store="google" href={selected.playStore} />}
              </>}
            </div>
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
