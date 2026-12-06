import { useEffect } from 'react'
import Projects from './Projects'
import { projects } from './project-data'

const EMAIL = 'fi.faizaalam@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/faiz3/'
const WHATSAPP = 'https://wa.me/923057778957'
const CALENDLY = 'https://calendly.com/faizaalam/30min'

function Logo() {
  return <span className="logo" aria-hidden="true">F</span>
}

export default function App() {
  useEffect(() => {
    const sectionId = window.location.hash.slice(1)
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <header className="header">
        <a className="identity" href="#top" aria-label="Faiz Aalam, home">
          <Logo />
          <strong>Faiz Aalam</strong>
        </a>
        <nav aria-label="Primary">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          {projects.length > 0 && <a href="#projects">Projects</a>}
        </nav>
        <a className="button button-dark button-small" href={CALENDLY} target="_blank" rel="noreferrer">Book consultation</a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-title">
            <p className="label">Software engineer</p>
            <h1>I build mobile, web, and AI products.</h1>
          </div>
          <div className="hero-detail">
            <p className="intro">From first scope to production, I help teams ship reliable software.</p>
            <div className="hero-actions">
              <a className="button hero-button" href={CALENDLY} target="_blank" rel="noreferrer">Book a consultation</a>
              {projects.length > 0 && <a className="button hero-projects" href="#projects">View projects</a>}
            </div>
          </div>
        </section>

        <section className="about" id="about">
          <p className="label">Working with me</p>
          <p className="statement">Direct communication, sound engineering, and ownership from first decision to production.</p>
        </section>

        <section className="services" id="services">
          <p className="label">Services</p>
          <h2 className="section-title">What I build.</h2>
          <div className="service-list">
            <article><span>01</span><div><h3>Mobile apps</h3><p>Cross-platform products for iOS and Android.</p></div></article>
            <article><span>02</span><div><h3>Web & SaaS</h3><p>Customer-facing platforms built to grow.</p></div></article>
            <article><span>03</span><div><h3>Internal systems</h3><p>Better workflows, visibility, and control.</p></div></article>
            <article><span>04</span><div><h3>AI integration</h3><p>Useful automation inside real products.</p></div></article>
          </div>
        </section>

        <Projects />

        <section className="process" id="process" aria-labelledby="process-title">
          <h2 className="section-title" id="process-title">How I work.</h2>
          <ol className="process-list" role="list">
            <li>
              <h3>Define the scope</h3>
              <p>We agree on who the product is for, what the first release needs to do, and how we’ll know it’s ready.</p>
            </li>
            <li>
              <h3>Build and review</h3>
              <p>I share working builds along the way so you can try the main flows and give feedback before launch.</p>
            </li>
            <li>
              <h3>Launch and hand over</h3>
              <p>I help ship the product and hand over the code, setup notes, and release steps your team needs to maintain it.</p>
            </li>
          </ol>
        </section>

        <section className="cta">
          <p className="label">Start a project</p>
          <h2>Ready to build?</h2>
          <a className="button button-white" href={CALENDLY} target="_blank" rel="noreferrer">Book a consultation</a>
        </section>
      </main>

      <footer>
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="identity footer-identity" href="#top" aria-label="Faiz Aalam, home"><Logo /><strong>Faiz Aalam</strong></a>
            <p>Custom software for teams building or improving a product.</p>
          </div>
          <section className="footer-contact" aria-labelledby="footer-contact-title">
            <h2 id="footer-contact-title">Contact</h2>
            <div className="footer-links">
              <a href={`mailto:${EMAIL}`}>Email</a>
              <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </section>
          <nav className="footer-nav" aria-labelledby="footer-nav-title">
            <h2 id="footer-nav-title">Explore</h2>
            <div className="footer-links">
              {projects.length > 0 && <a href="#projects">Projects</a>}
              <a href="#services">Services</a>
              <a href="#about">About</a>
              <a href="#process">How I work</a>
            </div>
          </nav>
        </div>
      </footer>
    </>
  )
}
