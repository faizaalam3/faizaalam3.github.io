import {resources} from './resources'
import {ResourcePage} from './ResourcePage'
import Showcase from './Showcase'
import { Profile } from './Experience'
import { useEffect, useState } from 'react'
import Projects, { ProjectLinks } from './Projects'
import { projects, type Project } from './project-data'

const EMAIL = 'fi.faizaalam@gmail.com'
const PROJECT_EMAIL = `mailto:${EMAIL}?subject=Project%20inquiry`
const LINKEDIN = 'https://www.linkedin.com/in/faiz3/'
const WHATSAPP = 'https://wa.me/923057778957'
const CALENDLY = 'https://calendly.com/faizaalam/30min'
const UPWORK = 'https://www.upwork.com/freelancers/~01d6b44b564552d6da'

function Identity() {
  return (
    <a className="identity" href="/#top" aria-label="Faiz Aalam, home">
      <span className="logo" aria-hidden="true">F<span>.</span></span>
      <strong>Faiz Aalam</strong>
    </a>
  )
}

function Preview({ app }: { app?: Project }) {
  const [index, choose] = useState(0)
  const [screen, show] = useState(0)
  const current = app ?? projects[index]
  const shot = current.screenshots[screen]
  const move = (step: number) => show((screen + step + current.screenshots.length) % current.screenshots.length)
  return <figure className={`studio ${current.id}`}>
    {!app && <div className="switcher">{projects.map((item,i) =>
      <button key={item.id} aria-pressed={index === i} onClick={() => {choose(i); show(0)}}>{item.name}</button>)}</div>}
    <div className="stage">
      <button aria-label="Previous screen" onClick={() => move(-1)}>←</button>
      <button className="device iphone" onClick={() => move(1)} aria-label="Show next app screen">
        <img key={shot.src} src={shot.src} alt={shot.alt} fetchPriority="high" />
      </button>
      <button aria-label="Next screen" onClick={() => move(1)}>→</button>
    </div>
    <figcaption aria-live="polite">0{screen+1} / 03　{current.name} · {shot.src.split('/').pop()?.split('.')[0]}</figcaption>
  </figure>
}

function Study({app}: {app: Project}) {
  const service=resources.find(r=>r.kind==='service'&&r.project===app.id) ?? resources[0]
  return <article className="shell"><div className="hero study">
    <div>
      <a className="eyebrow" href="/#projects">← Selected work</a>
      <h1>{app.name}</h1>
      <p>{app.summary}</p>
      <h2>Mobile experience</h2><p>{app.description}</p>
      <h2>Behind the scenes</h2><p>{app.portal}</p>
      <ProjectLinks project={app}/>
      <div className="actions"><a className="button button-dark" href="#contact">Discuss a similar project</a></div>
    </div>
    <Preview app={app}/>
    </div>
    <section className="decision">
      <h2>{app.decision[0]}</h2>
      <p>{app.decision[1]}</p>
      <a className="say" href={service.path}>{service.label} →</a>
    </section>
  </article>
}

function Hero() {
  return (
    <div className="mast"><section className="folio shell" aria-labelledby="hero-title">
      <div>
        <p className="location">iOS　 /　 Android　 /　 Web</p>
        <h1 id="hero-title">Faiz <em>Aalam</em></h1>
        <p className="bio">I’m a Flutter developer based in Pakistan. I work with teams worldwide on iOS and Android apps and the web portals behind them.</p>
        <a className="say" href={PROJECT_EMAIL}>Get in touch ↗</a>
      </div>
      <Showcase/>
    </section></div>
  )
}

export default function App({ path }: { path: string }) {
  const resource=resources.find(item=>item.path===path)
  const app = projects.find(item => path === `/work/${item.id}/`)
  useEffect(() => {
    const sectionId = window.location.hash.slice(1)
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="header shell" id="top">
        <Identity />
        <nav aria-label="Primary">
          <a href="/#projects">Work</a>
          <a href="#contact">Contact</a>
          <a href="/hire/">Hire me</a>
        </nav>
        <a className="button button-dark header-contact" href={CALENDLY} target="_blank" rel="noreferrer">Book a call</a>
      </header>

      <main id="content">
        {resource ? <ResourcePage item={resource} email={EMAIL}/> : path === '/hire/' ? <Profile/> : app ? <Study app={app}/> : <>
        <Hero />
        <Projects />
        </>}
        <section className="contact shell" id="contact" aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title">Let’s talk.</h2>
            <p>I’m open to freelance projects and remote roles. Send me your idea, an app link or a job description.</p>
          </div>
          <div className="contact-actions">
            <a className="button button-white" href={CALENDLY} target="_blank" rel="noreferrer">Book a 30-minute call</a>
            <a className="button button-outline" href={PROJECT_EMAIL}>{EMAIL}</a>
            <a className="button button-outline" href={UPWORK} target="_blank" rel="noreferrer">Contact me on Upwork</a>
          </div>
        </section>
      </main>

      <footer className="footer shell">
        <div className="footer-brand">
          <Identity />
          <p>Mobile apps and web platforms</p>
          <a className="footer-top" href="#top">Back to top</a>
        </div>
        <nav className="footer-links" aria-labelledby="footer-explore">
          <h2 id="footer-explore">Explore</h2>
          <a href="/#projects">Selected work</a>
          <a href="#contact">Contact</a>
          <a href="/hire/">Services &amp; guides</a>
        </nav>
        <nav className="footer-links" aria-labelledby="footer-contact">
          <h2 id="footer-contact">Contact</h2>
          <a href={PROJECT_EMAIL}>Email</a>
          <a href="https://github.com/faizaalam3">GitHub</a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={UPWORK} target="_blank" rel="noreferrer">Upwork</a>
          <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a>
        </nav>
      </footer>
    </>
  )
}
