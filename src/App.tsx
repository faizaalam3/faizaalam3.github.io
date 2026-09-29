const EMAIL = 'fi.faizaalam@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/faiz3/'
const WHATSAPP = 'https://wa.me/923057778957'
const CALENDLY = 'https://calendly.com/faizaalam/30min'

function Logo() {
  return <span className="logo" aria-hidden="true">F</span>
}

export default function App() {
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
        </nav>
        <a className="button button-dark button-small" href={CALENDLY} target="_blank" rel="noreferrer">Book consultation</a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-title">
            <p className="label">Independent software engineer</p>
            <h1>I build mobile, web, and AI products.</h1>
          </div>
          <div className="hero-detail">
            <p className="intro">From first scope to production, I help teams ship reliable software.</p>
            <a className="button hero-button" href={CALENDLY} target="_blank" rel="noreferrer">Book a consultation</a>
          </div>
        </section>

        <section className="about" id="about">
          <p className="label">Working with me</p>
          <p className="statement">Direct communication, sound engineering, and ownership from first decision to production.</p>
        </section>

        <section className="services" id="services">
          <p className="label">Services</p>
          <h2 className="services-title">What I build.</h2>
          <div className="service-list">
            <article><span>01</span><div><h3>Mobile apps</h3><p>Cross-platform products for iOS and Android.</p></div></article>
            <article><span>02</span><div><h3>Web & SaaS</h3><p>Customer-facing platforms built to grow.</p></div></article>
            <article><span>03</span><div><h3>Internal systems</h3><p>Better workflows, visibility, and control.</p></div></article>
            <article><span>04</span><div><h3>AI integration</h3><p>Useful automation inside real products.</p></div></article>
          </div>
        </section>

        <section className="cta">
          <p className="label">Start a project</p>
          <h2>Ready to build?</h2>
          <a className="button button-white" href={CALENDLY} target="_blank" rel="noreferrer">Book a consultation</a>
        </section>
      </main>

      <footer>
        <div className="footer-top">
          <div className="identity footer-identity"><Logo /><strong>Faiz Aalam</strong></div>
          <div className="footer-links">
            <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`mailto:${EMAIL}`}>Email</a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a>
            <a href={CALENDLY} target="_blank" rel="noreferrer">Schedule meeting</a>
          </div>
        </div>
        <p>Mobile, web, SaaS and AI.</p>
      </footer>
    </>
  )
}
