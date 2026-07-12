const phoneDisplay = "(630) 555-0147";
const phoneHref = "tel:+16305550147";

const services = [
  {
    number: "01",
    title: "Lawn mowing",
    text: "A clean, consistent cut that keeps your property looking sharp week after week.",
  },
  {
    number: "02",
    title: "Hedge trimming",
    text: "Careful shaping and cleanup for shrubs, hedges, and the edges around your home.",
  },
  {
    number: "03",
    title: "Property cleanup",
    text: "Seasonal and one-time help to get an overgrown yard back under control.",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="ABC Landscaping home">
          <span className="brand-mark">ABC</span>
          <span className="brand-words"><strong>Landscaping</strong><small>Outdoor care, done right.</small></span>
        </a>
        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#work">Our work</a>
          <a className="nav-call" href={phoneHref}>Call for an estimate</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-image" role="img" aria-label="Freshly mowed lawn surrounded by mature trees" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">Reliable lawn care · Locally owned</p>
          <h1>Your weekends<br />belong <em>outside.</em></h1>
          <p className="hero-copy">
            Straightforward lawn care for a yard you can enjoy—without spending your free time maintaining it.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href={phoneHref}>Call {phoneDisplay}</a>
            <a className="button button-link" href="#work">See our work <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="hero-note">
          <span>Serving local homes<br />and small businesses</span>
        </div>
      </section>

      <section className="intro section-pad">
        <p className="section-kicker">The ABC standard</p>
        <div className="intro-grid">
          <h2>Outdoor care,<br /><em>done right.</em></h2>
          <div>
            <p className="lead">Good lawn care should feel simple.</p>
            <p>Tell us what your property needs, get a straightforward estimate, and let us handle the work. We focus on the details that make a yard feel finished.</p>
          </div>
        </div>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-heading">
          <div>
            <p className="section-kicker">What we can help with</p>
            <h2>Care for the yard<br />you come home to.</h2>
          </div>
          <p className="services-note">Have something else in mind? Call and tell us about your property.</p>
        </div>
        <div className="service-list">
          {services.map((service) => (
            <article className="service" key={service.title}>
              <span>{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <a href={phoneHref} aria-label={`Call about ${service.title}`}>Get an estimate <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
      </section>

      <section className="work section-pad" id="work">
        <div className="work-copy">
          <p className="section-kicker light">Recent work</p>
          <h2>Clean lines.<br />Well-kept spaces.</h2>
          <p>From open lawns to the details around your home, we take pride in leaving outdoor spaces looking cared for.</p>
          <a className="button button-cream" href={phoneHref}>Talk about your yard</a>
        </div>
        <div className="work-gallery">
          <figure className="work-wide">
            <img src="/abc-landscape.png" alt="Freshly maintained lawn and garden beds" />
            <figcaption>Lawn &amp; landscape care</figcaption>
          </figure>
          <figure className="work-tall">
            <img src="/abc-landscape.png" alt="Maintained planting beds with seasonal flowers" />
            <figcaption>Garden bed maintenance</figcaption>
          </figure>
        </div>
      </section>

      <section className="process section-pad">
        <p className="section-kicker">Simple from the start</p>
        <div className="process-grid">
          <h2>One call.<br />A better yard.</h2>
          <ol>
            <li><span>1</span><div><strong>Tell us what you need</strong><p>Call with a quick description of your property and the work you have in mind.</p></div></li>
            <li><span>2</span><div><strong>Get an estimate</strong><p>We’ll talk through the job and next steps.</p></div></li>
            <li><span>3</span><div><strong>Enjoy the result</strong><p>We handle the yard work so you can spend your time elsewhere.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="cta section-pad">
        <div className="cta-monogram" aria-hidden="true">ABC</div>
        <div>
          <p className="section-kicker">Ready when you are</p>
          <h2>Let’s get your yard<br />looking its best.</h2>
        </div>
        <div className="cta-action">
          <a className="button button-dark" href={phoneHref}>Call {phoneDisplay}</a>
          <p>Free estimates<br />Residential &amp; commercial</p>
        </div>
      </section>

      <footer>
        <p>© 2026 ABC Landscaping</p>
        <p>Fictional website concept</p>
        <a href={phoneHref}>Call for an estimate ↗</a>
      </footer>
    </main>
  );
}
