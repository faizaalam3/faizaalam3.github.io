import { useEffect } from 'react'
import Projects from './Projects'
import { projects } from './project-data'

const EMAIL = 'fi.faizaalam@gmail.com'
const PROJECT_EMAIL = `mailto:${EMAIL}?subject=Project%20inquiry`
const LINKEDIN = 'https://www.linkedin.com/in/faiz3/'
const WHATSAPP = 'https://wa.me/923057778957'
const CALENDLY = 'https://calendly.com/faizaalam/30min'
const UPWORK = 'https://www.upwork.com/freelancers/~01d6b44b564552d6da'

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
            <h1>I build mobile apps and web platforms.</h1>
          </div>
          <div className="hero-detail">
            <p className="intro">I help teams launch new products and improve the ones they already run. You’ll work directly with me from scoping through launch.</p>
            <div className="hero-actions">
              <a className="button hero-button" href="#contact">Discuss your project</a>
              {projects.length > 0 && <a className="button hero-projects" href="#projects">View projects</a>}
            </div>
          </div>
        </section>

        <section className="about" id="about" aria-labelledby="about-title">
          <h2 className="label" id="about-title">Working with me</h2>
          <div>
            <p className="statement">Know what’s ready and what needs your input.</p>
            <p className="about-detail">I’ll keep you up to date on what’s done, what’s next, and where I need a decision. If something changes the scope or timeline, we’ll look at the options together before moving ahead.</p>
          </div>
        </section>

        <section className="services" id="services" aria-labelledby="services-title">
          <h2 className="section-title" id="services-title">What I can build for you.</h2>
          <div className="service-list">
            <article>
              <h3>Mobile apps</h3>
              <p>Build a new iOS and Android app with Flutter or improve an existing one. I can help with onboarding, in-app purchases, and app store releases.</p>
            </article>
            <article>
              <h3>Web &amp; SaaS</h3>
              <p>Give customers a place to sign up, use your product, and manage their subscription. I build web apps and portals with accounts, payments, and billing.</p>
            </article>
            <article>
              <h3>Internal tools</h3>
              <p>Replace spreadsheet handoffs with an admin portal, approval workflow, or dashboard that gives your team the information it needs in one place.</p>
            </article>
            <article>
              <h3>AI integration</h3>
              <p>Add AI to a specific workflow, such as searching a knowledge base or summarizing documents, with a review step where accuracy matters.</p>
            </article>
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

        <section className="cta" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">Let’s discuss your project.</h2>
          <p className="contact-intro">Tell me what you’re building, where things stand, and when you’d like to launch.</p>
          <div className="contact-actions">
            <a className="button button-white" href={CALENDLY} target="_blank" rel="noreferrer">Book a consultation</a>
            <a className="button contact-secondary" href={PROJECT_EMAIL}>Email me about your project</a>
            <a className="button contact-secondary" href={UPWORK} target="_blank" rel="noreferrer">Hire me on Upwork</a>
          </div>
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
              <a href={UPWORK} target="_blank" rel="noreferrer">Upwork</a>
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
