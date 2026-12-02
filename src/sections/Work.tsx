import { ArrowUpRight } from '../components/ArrowUpRight'
import { useState } from 'react'
import { LEGACY_SITE, projects, type ServiceKind } from '../data/content'

const filters: ('All' | ServiceKind)[] = ['All', 'Web & App Development', 'Compro & Branding']

export function Work() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const shown = filter === 'All' ? projects : projects.filter((p) => p.kind === filter)

  return (
    <section id="work" className="band-night section work">
      <div className="container">
        <div className="section-head work-head">
          <div>
            <h2 className="t-h1">
              Work we’ve <span className="accent-on-dark">delivered</span>
            </h2>
          </div>
          <div className="tabs" role="tablist" aria-label="Filter projects">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                className={`tab ${filter === f ? 'is-active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f === 'Web & App Development' ? 'Web & App' : f}
              </button>
            ))}
          </div>
        </div>

        <div className="work-grid">
          {shown.map((p) => (
            <article key={p.title} className="project">
              <div className="project-media">
                <img src={p.image} alt={`${p.title} for ${p.client}`} loading="lazy" />
              </div>
              <div className="project-body">
                <div className="project-meta">
                  <span className="t-caption">{p.client}</span>
                  <span className="chip chip-on-dark">{p.kind === 'Web & App Development' ? 'Web & App' : 'Compro'}</span>
                </div>
                <h3 className="t-h4">{p.title}</h3>
                <ul className="project-points">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="work-more">
          <a className="btn btn-on-dark" href={`${LEGACY_SITE}/portfolio`} target="_blank" rel="noreferrer">
            Full case studies <ArrowUpRight /><span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
