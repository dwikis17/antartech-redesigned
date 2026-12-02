import heroPlane from '../assets/hero-plane.webp'
import { clients } from '../data/content'

export function Hero() {
  return (
    <section id="top" className="hero container">
      <div className="hero-copy">
        <h1 className="t-display hero-title">
          <span className="t-accent">Delivering</span> technologies to your fingertips.
        </h1>
        <p className="t-lead hero-lead">
          Antartech is a software house that helps businesses run smoother, faster and smarter — web
          and mobile apps, company profiles and dedicated developers, delivered.
        </p>
        <div className="hero-actions">
          <a href="#contact" className="btn btn-primary btn-lg">
            Let’s build together
          </a>
          <a href="#work" className="btn btn-ghost btn-lg">
            See our work
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <span className="speech-bubble hero-bubble">Your next product is ready for take-off.</span>
        <div className="image-panel hero-panel">
          <img src={heroPlane} alt="" width={1200} height={1200} fetchPriority="high" />
        </div>
      </div>

      <div className="hero-clients">
        <p className="t-caption">Trusted by teams at</p>
        <ul>
          {clients.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
