import { Brief, Dispatch, Profile } from './Experience'
import { useEffect, useState } from 'react'
import Projects, { ProjectLinks } from './Projects'
import { projects, type Project } from './project-data'

const EMAIL = 'fi.faizaalam@gmail.com'
const PROJECT_EMAIL = `mailto:${EMAIL}?subject=Project%20inquiry`
const LINKEDIN = 'https://www.linkedin.com/in/faiz3/'
const WHATSAPP = 'https://wa.me/923057778957'
const CALENDLY = 'https://calendly.com/faizaalam/30min'
const UPWORK = 'https://www.upwork.com/freelancers/~01d6b44b564552d6da'

const services = [
  { title: 'Launch a mobile app', description: 'Build the first version of your iOS and Android app with Flutter. I can help with onboarding, in-app purchases, and store submission.' },
  { title: 'Improve an existing app', description: 'Add a feature, simplify a confusing screen, or fix a recurring bug in the app your customers already use.' },
  { title: 'Build a web app', description: 'Give customers a place to sign up, manage bookings or accounts, and pay for a subscription.' },
  { title: 'Simplify an internal workflow', description: 'Replace spreadsheet handoffs with a dashboard, approvals, or tools like document search and summaries with a review step.' },
]

const process = [
  { title: 'Agree on the scope', description: 'We decide what to build first and agree on scope, timing, and cost before work starts.' },
  { title: 'Try working builds', description: 'I share builds for you to test. If feedback changes the scope or timeline, we review the options before moving ahead.' },
  { title: 'Launch and hand over', description: 'I help release the product and hand over the code, setup notes, and release steps your team needs for the next update.' },
]

const questions = [
  { question: 'Can you join our startup remotely?', answer: 'Yes. I’m based in Pakistan and open to remote startup roles. Send me your product link, the role you’re hiring for, and the hours you need us to overlap.' },
  { question: 'Can we start with a small project?', answer: 'Yes. We can start with one feature, a specific fix, or the smallest useful version of a new product.' },
  { question: 'How much will my project cost?', answer: 'Cost depends on the features, integrations, and the state of any existing code. We’ll discuss your budget and agree on what the work includes before you commit.' },
  { question: 'What happens on the first call?', answer: 'We’ll spend 30 minutes talking through what you want to build or improve, where the project stands, and what a first step could look like. A short description or a link to the existing app is enough to start.' },
]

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
      <button className="device" onClick={() => move(1)} aria-label="Show next app screen">
        <img key={shot.src} src={shot.src} alt={shot.alt} fetchPriority="high" />
      </button>
      <button aria-label="Next screen" onClick={() => move(1)}>→</button>
    </div>
    <figcaption aria-live="polite">0{screen+1} / 03　{current.name} · {shot.src.split('/').pop()?.split('.')[0]}</figcaption>
  </figure>
}

function Study({app}: {app: Project}) {
  return <article className="hero shell study">
    <div>
      <a className="eyebrow" href="/#projects">← All projects</a>
      <h1>{app.name}</h1>
      <p>{app.description}</p>
      <h2>My Flutter work</h2><p>{app.contribution}</p>
      {app.caseStudy && <><h2>Designing the flow</h2><p>{app.caseStudy.result}</p></>}
      <h2>Engineering detail</h2>
      <p>{app.id === 'snapbudd' ? 'An order update can arrive while someone is browsing shops. Preserving the scroll position during a refresh keeps the same shop in view.' : app.id === 'fomo' ? 'A concert just after midnight can land on the wrong calendar day when a phone changes time zones. I worked on date handling so visitors could plan around the local event date.' : 'A member can finish a workout on a TV and check their progress on a phone. My work spanned Android casting, workout streaks and the leaderboard.'}</p>
      <ProjectLinks project={app}/>
      <div className="actions"><a className="button button-dark" href="#contact">Discuss a similar project</a></div>
    </div>
    <Preview app={app}/>
  </article>
}

function Hero() {
  return (
    <section className="intro" aria-labelledby="hero-title"><div className="shell hero">
      <div className="hero-copy">
        <p className="eyebrow">Faiz Aalam　/　Flutter developer</p>
        <h1 id="hero-title">I build both sides <span>of the app.</span></h1>
        <p className="hero-intro">The checkout your customer taps. The dashboard your team runs. The payments and tracking that connect them.</p>
        <p className="credentials">iOS and Android apps · Based in Pakistan · Available worldwide</p>
        <div className="actions">
          <a className="button button-white" href="#brief">Plan a project ↓</a>
          <a className="button button-outline" href="/hire/">Hiring? Meet me ↗</a>
        </div>
        <p className="direct"><a href={PROJECT_EMAIL}>{EMAIL}</a>　<a href={WHATSAPP}>WhatsApp ↗</a></p>
      </div>
      <Dispatch />
    </div>
    </section>
  )
}

export default function App({ path }: { path: string }) {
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
          <a href="/#brief">Start a project</a>
          <a href="/hire/">Hire me</a>
        </nav>
        <a className="button button-dark header-contact" href={CALENDLY} target="_blank" rel="noreferrer">Book a call</a>
      </header>

      <main id="content">
        {path === '/hire/' ? <Profile/> : app ? <Study app={app}/> : <>
        <Hero />
        <Projects />
        <Brief email={EMAIL} phone={WHATSAPP}/>

        <section className="services shell" id="services" aria-labelledby="services-title">
          <div className="section-heading">
            <h2 id="services-title">How I can help</h2>
          </div>
          <div className="service-list">
            {services.map(service => (
              <article key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about shell" id="about" aria-labelledby="about-title">
          <div className="about-copy">
            <h2 id="about-title">How a project works</h2>
            <p>You’ll know what’s ready to try, what comes next, and where I need your input.</p>
          </div>
          <ol className="process-list" id="process" role="list">
            {process.map(step => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="faq shell" aria-labelledby="faq-title">
          <h2 id="faq-title">Before you start</h2>
          <div className="faq-list">
            {questions.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        </>}
        <section className="contact shell" id="contact" aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title">Tell me about<br />your project</h2>
            <p>Send a short note about what you want to build, where things stand, and when you’d like to launch.</p>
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
          <a className="footer-top" href="/#top">Back to top</a>
        </div>
        <nav className="footer-links" aria-labelledby="footer-explore">
          <h2 id="footer-explore">Explore</h2>
          <a href="/#projects">Selected work</a>
          <a href="/#brief">Start a project</a>
          <a href="/#about">How I work</a>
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
