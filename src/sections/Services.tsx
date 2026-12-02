import { FadeIn } from '../components/Reveal'
import { capabilities, services } from '../data/content'

export function Services() {
  return (
    <section id="services" className="section container services">
      <div className="section-head center">
        <span className="eyebrow">What we do</span>
        <h2 className="t-h1">
          Three ways we <span className="t-accent">deliver</span>
        </h2>
        <p className="t-body">
          From the first sketch to the system your team uses every day — or developers who simply
          join your team.
        </p>
      </div>

      <div className="services-grid">
        {services.map((s, i) => (
          <FadeIn key={s.title} delay={i * 100}>
            <article className="service">
              <div className="icon-tile">
                <img src={s.icon} alt="" width={640} height={640} loading="lazy" />
              </div>
              <h3 className="t-h3">{s.title}</h3>
              <p className="service-tagline">{s.tagline}</p>
              <p className="t-body">{s.body}</p>
            </article>
          </FadeIn>
        ))}
      </div>

      <ul className="capabilities" aria-label="Capabilities">
        {capabilities.map((c) => (
          <li key={c.label}>
            <img src={c.icon} alt="" width={40} height={40} loading="lazy" />
            {c.label}
          </li>
        ))}
      </ul>
    </section>
  )
}
