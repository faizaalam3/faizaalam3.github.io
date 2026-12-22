
import { projects, type Project } from './project-data'
import appStoreBadge from './assets/app-store.svg'
import googlePlayBadge from './assets/google-play.png'

export function ProjectLinks({ project }: { project: Project }) {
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
  const featured = projects[0]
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
            <a className="button button-dark" href={`/work/${featured.id}/`}>Explore the app ↗</a>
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
              <a className="text-button" href={`/work/${project.id}/`}>Explore the app ↗</a>
              <ProjectLinks project={project} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
