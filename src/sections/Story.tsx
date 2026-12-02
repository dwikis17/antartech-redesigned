import flight from '../assets/band-flight.webp'
import { ArrowUpRight } from '../components/ArrowUpRight'
import { RevealHeading } from '../components/Reveal'
import { articles } from '../data/content'

/** Proof band: one real before/after from the logistics work, told in the brand colour. */
export function Story() {
  const caseStudy = articles[0]
  return (
    <section className="band-brand story" aria-labelledby="story-title">
      <div className="container story-inner">
        <div className="story-copy">
          <RevealHeading
            as="h2"
            className="t-h1"
            id="story-title"
            parts={['From 47 spreadsheets to', { accent: 'one pricing engine.' }]}
            accentClass="story-accent"
          />
          <p className="t-lead story-lead">
            Most of our work starts where the busywork is. For a logistics client, we replaced 47
            Excel spreadsheets with a single pricing engine.
          </p>
          <a className="btn btn-on-dark btn-lg" href={caseStudy.href} target="_blank" rel="noreferrer">
            Read how we did it <ArrowUpRight />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <div className="image-panel story-panel">
          <img src={flight} alt="" loading="lazy" width={1920} height={1072} />
        </div>
      </div>
    </section>
  )
}
