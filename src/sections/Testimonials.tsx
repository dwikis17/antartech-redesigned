import { ArrowUpRight } from '../components/ArrowUpRight'
import { FadeIn } from '../components/Reveal'
import { articles, testimonials } from '../data/content'

export function Testimonials() {
  return (
    <section id="testimonials" className="section container testimonials">
      <div className="section-head center">
        <h2 className="t-h1">
          Words from our <span className="t-accent">clients</span>
        </h2>
      </div>
      <div className="quotes">
        {testimonials.map((t, i) => (
          <FadeIn key={t.name} delay={i * 100}>
            <figure className="quote">
              <blockquote>“{t.quote}”</blockquote>
              <figcaption>
                <span className="quote-avatar" aria-hidden>
                  {t.name.charAt(0)}
                </span>
                <span>
                  <strong>{t.name}</strong>
                  <span className="t-caption">{t.role}</span>
                  {t.note && <span className="t-caption quote-note">{t.note}</span>}
                </span>
              </figcaption>
            </figure>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

export function Articles() {
  return (
    <section className="section container articles" aria-labelledby="articles-title">
      <div className="section-head">
        <h2 id="articles-title" className="t-h2">
          Notes from the <span className="t-accent">workshop</span>
        </h2>
      </div>
      <div className="article-list">
        {articles.map((a) => (
          <a key={a.href} className="article" href={a.href} target="_blank" rel="noreferrer">
            <span className="chip">{a.tag}</span>
            <h3 className="t-h4">{a.title}</h3>
            <span className="article-link t-small">Read on antartech.co <ArrowUpRight /><span className="sr-only"> (opens in a new tab)</span></span>
          </a>
        ))}
      </div>
    </section>
  )
}
