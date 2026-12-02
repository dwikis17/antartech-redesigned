import steps from '../assets/process-steps.webp'
import { FadeIn } from '../components/Reveal'
import { process } from '../data/content'

export function Process() {
  return (
    <section id="process" className="section container process">
      <div className="section-head center">
        <span className="eyebrow">How it works</span>
        <h2 className="t-h1">
          From idea to <span className="t-accent">take-off</span>
        </h2>
      </div>
      <div className="image-panel process-panel">
        <img src={steps} alt="" loading="lazy" width={1920} height={1072} />
      </div>
      <ol className="process-steps">
        {process.map((s, i) => (
          <li key={s.step}>
            <FadeIn delay={i * 120}>
              <span className="process-num">{s.step}</span>
              <h3 className="t-h3">{s.title}</h3>
              <p className="t-body">{s.body}</p>
            </FadeIn>
          </li>
        ))}
      </ol>
    </section>
  )
}
