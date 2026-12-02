import { useState, type CSSProperties } from 'react'
import { ArrowUpRight } from '../components/ArrowUpRight'
import { LEGACY_SITE, projects, type ServiceKind } from '../data/content'

const filters: ('All' | ServiceKind)[] = ['All', 'Web & App Development', 'Compro & Branding']

/**
 * Column spans on the 6-column desktop grid, chosen so no row is left half empty:
 * featured cards take half a row; the rest run three to a row, and a short last row
 * is rebalanced into halves.
 */
function spans(featured: number, rest: number): number[] {
  const out: number[] = Array(featured).fill(3)
  const r = Array(rest).fill(2)
  if (rest === 1) r[0] = 6
  else if (rest % 3 === 2) r.splice(-2, 2, 3, 3)
  else if (rest % 3 === 1) r.splice(-4, 4, 3, 3, 3, 3)
  return out.concat(r)
}

export function Work() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const list = filter === 'All' ? projects : projects.filter((p) => p.kind === filter)
  const featured = filter === 'All' ? list.filter((p) => p.featured) : []
  const shown = [...featured, ...list.filter((p) => !featured.includes(p))]
  const cols = spans(featured.length, shown.length - featured.length)

  return (
    <section id="work" className="band-night section work">
      <div className="container">
        <div className="section-head work-head">
          <div>
            <h2 className="t-h1">
              Work we’ve <span className="accent-on-dark">shipped</span>
            </h2>
            <p className="t-body work-intro">
              Real systems in daily use, led by logistics and export operations.
            </p>
          </div>
          <div className="tabs" role="group" aria-label="Filter projects by service">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                className={`tab ${filter === f ? 'is-active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f === 'Web & App Development' ? 'Web & apps' : f === 'Compro & Branding' ? 'Profiles & branding' : f}
              </button>
            ))}
          </div>
        </div>

        <p className="sr-only" role="status">
          Showing {shown.length} projects
        </p>
        <div className="work-grid">
          {shown.map((p, i) => (
            <article
              key={p.title}
              className={`project ${featured.includes(p) ? 'is-featured' : ''}`}
              style={{ '--span': cols[i] } as CSSProperties}
            >
              <div className="project-media">
                <img src={p.image} alt={`${p.label} for ${p.client}`} loading="lazy" />
              </div>
              <div className="project-body">
                <div className="project-meta">
                  <span className="t-caption">{p.client}</span>
                  <span className="chip chip-on-dark">{p.kind === 'Web & App Development' ? 'Web & apps' : 'Profile & branding'}</span>
                </div>
                <h3 className="t-h4">{p.title}</h3>
                <p className="project-label">{p.label}</p>
                <ul className="project-points">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                {p.note && <p className="project-note">{p.note}</p>}
              </div>
            </article>
          ))}
        </div>

        <div className="work-more">
          <a className="btn btn-brand btn-lg" href="#contact">
            Start a project like these
          </a>
          <a className="btn btn-on-dark btn-lg" href={`${LEGACY_SITE}/portfolio`} target="_blank" rel="noreferrer">
            Full case studies <ArrowUpRight />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
