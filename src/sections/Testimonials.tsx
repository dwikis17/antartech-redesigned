import { ArrowUpRight } from '../components/ArrowUpRight'
import { FadeIn } from '../components/Reveal'
import { articles, testimonials } from '../data/content'

export function Testimonials() {
  return (
    <section id="testimonials" className="section container testimonials">
      <div className="section-head center">
        <h2 className="t-h1">
          What clients say about <span className="t-accent">working with us</span>
        </h2>
      </div>
      <div className="quotes">
        {testimonials.map((t, i) => (
          <FadeIn key={t.name} delay={i * 100} className="quote-cell">
            <figure className="quote">
              <blockquote>“{t.quote}”</blockquote>
              <figcaption>
                <span className="quote-avatar" aria-hidden>
                  {t.name.charAt(0)}
                </span>
                <span>
                  <strong>{t.name}</strong>
                  <span className="t-caption">{t.role}</span>
                  {t.disclosure && <span className="t-caption quote-disclosure">{t.disclosure}</span>}
                  {t.note && <span className="t-caption quote-note">{t.note}</span>}
                </span>
              </figcaption>
            </figure>
          </FadeIn>
        ))}
      </div>
      <div className="inline-cta">
        <p className="t-lead">Want this kind of partner on your next project?</p>
        <a className="btn btn-primary btn-lg" href="#contact">
          Tell us what you need
        </a>
      </div>
    </section>
  )
}

export function Articles() {
  return (
    <section className="section container articles" aria-labelledby="articles-title">
      <div className="section-head">
        <h2 id="articles-title" className="t-h2">
          Notes from the workshop
        </h2>
      </div>
      <div className="article-list">
        {articles.map((a) => (
          <a key={a.href} className="article" href={a.href} target="_blank" rel="noreferrer">
            <span className="chip">{a.tag}</span>
            <h3 className="t-h4">{a.title}</h3>
            <span className="article-link t-small">
              Read on antartech.co <ArrowUpRight />
              <span className="sr-only"> (opens in a new tab)</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
