import flight from '../assets/band-flight.webp'
import { RevealHeading } from '../components/Reveal'

/** Brand band with a big framed scene — the "Everything is under control" moment. */
export function Story() {
  return (
    <section className="band-brand story" aria-label="Who we are">
      <div className="container-wide">
        <div className="story-frame">
          <img className="story-bg" src={flight} alt="" loading="lazy" width={1920} height={1072} />
          <div className="story-copy">
            <span className="eyebrow">Who we are</span>
            <RevealHeading
              as="h2"
              className="t-h1"
              parts={['Your routines,', { accent: 'made easier' }, 'through technology.']}
            />
            <p className="t-lead story-lead">
              We build the systems that take the busywork off your plate, so you can focus on what
              matters most.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
