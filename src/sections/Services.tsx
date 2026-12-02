import type { CSSProperties } from 'react'
import { capabilities, services } from '../data/content'

/**
 * Stacking cards: each service card sticks below the nav and the next one slides up over it,
 * leaving a strip of the previous card showing. Pure CSS (position: sticky); the slight
 * shrink-and-dim of covered cards is a scroll-driven animation where the browser supports it.
 */
export function Services() {
  return (
    <section id="services" className="band-night section services">
      <div className="container">
        <div className="section-head services-head">
          <h2 className="t-h1">Three ways we work with you</h2>
          <p className="t-lead">
            From the first sketch to the system your team uses every day, or developers who simply
            join your team.
          </p>
        </div>

        <ol className="stack" aria-label="Services">
          {services.map((s, i) => (
            <li
              key={s.title}
              className={`stack-card stack-${s.theme}`}
              style={{ '--i': i } as CSSProperties}
            >
              <div className="stack-copy">
                <h3 className="t-h2">{s.title}</h3>
                <p className="stack-tagline">{s.tagline}</p>
                <p className="stack-body">{s.body}</p>
                <ul className="stack-points">
                  {s.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
              <div className="stack-visual">
                <img src={s.icon} alt="" width={640} height={640} loading="lazy" />
              </div>
            </li>
          ))}
        </ol>

        <ul className="capabilities" aria-label="Capabilities">
          {capabilities.map((c) => (
            <li key={c.label}>
              <img src={c.icon} alt="" width={40} height={40} loading="lazy" />
              {c.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
