import { useEffect, useRef, useState } from 'react'
import '../styleguide.css'
import logoMark from '../assets/logo-mark.webp'
import heroPlane from '../assets/hero-plane.webp'
import iconDesign from '../assets/icon-design.webp'
import iconWeb from '../assets/icon-web.webp'
import iconMobile from '../assets/icon-mobile.webp'
import iconBackend from '../assets/icon-backend.webp'
import iconCloud from '../assets/icon-cloud.webp'
import iconAi from '../assets/icon-ai.webp'
import iconBranding from '../assets/icon-branding.webp'
import iconOutsourcing from '../assets/icon-outsourcing.webp'
import flight from '../assets/band-flight.webp'
import steps from '../assets/process-steps.webp'

/** The three services from antartech.co */
const services: [string, string, string][] = [
  [iconWeb, 'Web & App Development', 'Helpful and built for growth.'],
  [iconBranding, 'Compro & Branding', 'Make your brand stand out.'],
  [iconOutsourcing, 'IT Outsourcing', 'Skip the hiring stress.'],
]
/** Supporting capability icons */
const icons: [string, string][] = [
  [iconDesign, 'Product design'], [iconMobile, 'Mobile apps'], [iconBackend, 'Backend & APIs'],
  [iconCloud, 'Cloud & DevOps'], [iconAi, 'AI features'],
]

/** Living style guide. Replace with the real site once guidelines are approved. */

const swatches: { group: string; items: { name: string; token: string; hex: string; dark?: boolean }[] }[] = [
  {
    group: 'Neutrals',
    items: [
      { name: 'Paper', token: '--color-paper', hex: '#FAFAFC' },
      { name: 'Surface', token: '--color-surface', hex: '#FFFFFF' },
      { name: 'Sunken', token: '--color-surface-sunken', hex: '#F1F1F5' },
      { name: 'Line', token: '--color-line', hex: '#EFF0F4' },
      { name: 'Subtle', token: '--color-subtle', hex: '#6B6D77', dark: true },
      { name: 'Muted', token: '--color-muted', hex: '#5B5B74', dark: true },
      { name: 'Ink', token: '--color-ink', hex: '#111111', dark: true },
    ],
  },
  {
    group: 'Brand',
    items: [
      { name: 'Brand', token: '--color-brand', hex: '#4B4EFC', dark: true },
      { name: 'Brand Deep', token: '--color-brand-deep', hex: '#3628EF', dark: true },
      { name: 'Brand Soft', token: '--color-brand-soft', hex: '#7B75FF', dark: true },
      { name: 'Brand Tint', token: '--color-brand-tint', hex: '#ECECFF' },
      { name: 'Night', token: '--color-night', hex: '#1E1F25', dark: true },
    ],
  },
  {
    group: 'Semantic',
    items: [
      { name: 'Success', token: '--color-success', hex: '#167647', dark: true },
      { name: 'Success BG', token: '--color-success-bg', hex: '#E6FAEF' },
      { name: 'Danger', token: '--color-danger', hex: '#B63B32', dark: true },
      { name: 'Warning', token: '--color-warning', hex: '#FFAC1C' },
      { name: 'Highlight', token: '--color-highlight', hex: '#FFE11C' },
    ],
  },
]

const typeScale = [
  { cls: 't-display', label: 'Display', spec: '48→96 / 500 / 0.95 / −5%', sample: 'Build what’s next.' },
  { cls: 't-h1', label: 'H1', spec: '42→72 / 500 / 0.95 / −5%', sample: 'Software that ships' },
  { cls: 't-h2', label: 'H2', spec: '32→52 / 500 / 1.0 / −5%', sample: 'Everything in one team' },
  { cls: 't-h3', label: 'H3', spec: '26→36 / 500 / 1.1 / −5%', sample: 'Product design' },
  { cls: 't-h4', label: 'H4', spec: '20→24 / 500 / 1.2 / −5%', sample: 'Discovery call' },
  { cls: 't-lead', label: 'Lead', spec: '16→22 / 400 / 1.4 / −2%', sample: 'We design and build web and mobile products for ambitious teams.' },
  { cls: 't-body', label: 'Body', spec: '16 / 400 / 1.45 / −2%', sample: 'Simple numbers in plain words. You always know what they mean and whether it’s good news.' },
  { cls: 't-small', label: 'Small', spec: '14 / 400–500 / −2%', sample: 'Navigation, buttons, meta' },
  { cls: 't-caption', label: 'Caption', spec: '12 / 400 / 0%', sample: 'LABELS · AXES · FOOTNOTES' },
]

const radii = [
  ['xs', '6px'], ['sm', '12px'], ['md', '20px'], ['lg', '32px'], ['xl', '40px'], ['pill', '999px'],
]

function RevealHeading({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setShown(e.isIntersecting), { threshold: 0.6 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <h2 ref={ref} className={`t-h1 ${shown ? 'is-revealed' : ''}`}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="reveal-word" style={{ transitionDelay: `${i * 90}ms` }}>
          {w}&nbsp;
        </span>
      ))}
    </h2>
  )
}

export default function StyleGuide() {
  return (
    <>
      <header className="sg-nav-wrap">
        <nav className="sg-nav" aria-label="Primary">
          <a href="#" className="sg-logo">
            <span className="sg-logo-mark" aria-hidden><img src={logoMark} alt="" /></span> Antartech
          </a>
          <div className="sg-nav-links">
            <a href="#color">Color</a>
            <a href="#type">Type</a>
            <a href="#components">Components</a>
            <a href="#imagery">Imagery</a>
            <a href="#motion">Motion</a>
          </div>
          <a href="#components" className="btn btn-primary">Start a project</a>
        </nav>
      </header>

      <main>
        {/* Hero pattern */}
        <section className="container sg-hero">
          <div>
            <span className="speech-bubble sg-bubble">Got an idea? Let’s build it together.</span>
            <h1 className="t-display">
              <span className="t-accent">Delivering</span> technologies
              <br />
              to your fingertips.
            </h1>
            <p className="t-lead sg-hero-lead">
              Design guidelines v0.2 — the living reference for every color, type size, radius,
              shadow, image and motion used on the Antartech site.
            </p>
          </div>
          <div className="sg-hero-side">
            <img className="sg-hero-plane" src={heroPlane} alt="Paper airplane flying over soft clouds" />
            <form className="input-group sg-hero-form" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="email" className="sr-only">Email</label>
              <input id="email" type="email" placeholder="Enter your work email" />
              <button className="btn btn-primary btn-lg" type="submit">Let’s build together</button>
            </form>
          </div>
        </section>

        {/* Color */}
        <section id="color" className="section container">
          <span className="eyebrow">01 · Color</span>
          <h2 className="t-h1 sg-title">
            Quiet canvas, <span className="t-accent">one loud accent</span>
          </h2>
          <p className="t-body sg-intro">
            ~90% neutrals, ~8% ink, ≤2% brand. The accent is reserved for one emphasised phrase per
            heading, brand bands, and links — never body text.
          </p>
          {swatches.map((g) => (
            <div key={g.group} className="sg-swatch-group">
              <h3 className="t-h4">{g.group}</h3>
              <div className="sg-swatches">
                {g.items.map((s) => (
                  <div key={s.token} className="sg-swatch">
                    <div className="sg-chip" style={{ background: `var(${s.token})` }} />
                    <div className="t-small"><strong>{s.name}</strong></div>
                    <div className="t-caption">{s.hex}</div>
                    <code className="t-caption">{s.token}</code>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Type */}
        <section id="type" className="section container">
          <span className="eyebrow">02 · Typography</span>
          <h2 className="t-h1 sg-title">
            DM Sans, <span className="t-accent">set tight</span>
          </h2>
          <p className="t-body sg-intro">
            One family. Medium (500) for every heading and button, Regular (400) for text. Headings
            track at −5% and sit at ~0.95 line-height so lines nearly touch.
          </p>
          <div className="sg-type">
            {typeScale.map((t) => (
              <div key={t.label} className="sg-type-row">
                <div className="sg-type-meta">
                  <div className="t-small"><strong>{t.label}</strong></div>
                  <div className="t-caption">{t.spec}</div>
                </div>
                <div className={t.cls}>{t.sample}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Brand band with framed card */}
        <section className="band-brand sg-band">
          <div className="container">
            <div className="sg-frame">
              <span className="eyebrow">Framed band</span>
              <h2 className="t-h2">Brand bands hold a big rounded frame (40px) inset from the edge.</h2>
              <p className="t-body">Grain texture fades the band into the paper above and below.</p>
            </div>
          </div>
        </section>

        {/* Components */}
        <section id="components" className="section container">
          <span className="eyebrow">03 · Components</span>
          <h2 className="t-h1 sg-title">Pills, cards, <span className="t-accent">soft depth</span></h2>

          <h3 className="t-h4 sg-sub">Buttons</h3>
          <div className="sg-row">
            <button className="btn btn-primary">Primary</button>
            <button className="btn btn-brand">Brand</button>
            <button className="btn btn-ghost">Ghost</button>
            <button className="btn btn-primary btn-lg">Large primary</button>
            <span className="chip">Chip</span>
          </div>

          <h3 className="t-h4 sg-sub">Radius</h3>
          <div className="sg-row">
            {radii.map(([n, v]) => (
              <div key={n} className="sg-radius" style={{ borderRadius: `var(--radius-${n})` }}>
                <span className="t-small"><strong>{n}</strong></span>
                <span className="t-caption">{v}</span>
              </div>
            ))}
          </div>

          <h3 className="t-h4 sg-sub">Elevation</h3>
          <div className="sg-grid-3">
            {['sm', 'md', 'lg'].map((s) => (
              <div key={s} className="sg-shadow" style={{ boxShadow: `var(--shadow-${s})` }}>
                <span className="t-small"><strong>shadow-{s}</strong></span>
                <span className="t-caption">Layered, cool-tinted</span>
              </div>
            ))}
          </div>

          <h3 className="t-h4 sg-sub">Feature cards</h3>
          <div className="sg-grid-3">
            {[
              ['No guesswork', 'Clear scope and weekly demos, so you always know where the project stands.'],
              ['No handoff gaps', 'Designers and engineers in one team, from first sketch to launch.'],
              ['No vendor juggling', 'Web, mobile, backend and cloud — one partner, one invoice.'],
            ].map(([title, body]) => (
              <article key={title} className="sg-feature">
                <div className="sg-feature-art" aria-hidden />
                <h3 className="t-h3">{title}</h3>
                <p className="t-body">{body}</p>
              </article>
            ))}
          </div>

          <h3 className="t-h4 sg-sub">Data tile</h3>
          <div className="sg-row">
            <div className="sg-stat"><strong>A: 42.6%</strong><span className="t-caption">189 views</span></div>
            <div className="sg-stat sg-stat-win"><strong>B: 63.4%</strong><span>100% conf.</span></div>
          </div>
        </section>

        {/* Imagery */}
        <section id="imagery" className="section container">
          <span className="eyebrow">04 · Imagery</span>
          <h2 className="t-h1 sg-title">Paper planes, <span className="t-accent">soft clouds</span></h2>
          <p className="t-body sg-intro">
            “Antar” means deliver. The hero motif is the paper-plane logo mark rendered in soft 3D,
            flying over clouds. Generated with Nano Banana; prompts in docs/asset-prompts.md.
          </p>
          <h3 className="t-h4 sg-sub">Services</h3>
          <div className="sg-grid-3">
            {services.map(([src, title, line]) => (
              <article key={title} className="sg-feature">
                <img className="sg-service-img" src={src} alt="" />
                <h3 className="t-h3">{title}</h3>
                <p className="t-body">{line}</p>
              </article>
            ))}
          </div>
          <h3 className="t-h4 sg-sub">Supporting icons</h3>
          <div className="sg-icons">
            {icons.map(([src, label]) => (
              <figure key={label}>
                <img src={src} alt="" />
                <figcaption className="t-small">{label}</figcaption>
              </figure>
            ))}
          </div>
          <img className="sg-wide" src={flight} alt="Paper airplane trailing a dotted path over clouds past a dashboard, phone and delivered parcel" />
          <img className="sg-wide" src={steps} alt="Idea, build and launch platforms connected by a path" />
        </section>

        {/* Dark */}
        <section className="band-night section">
          <div className="container">
            <span className="eyebrow sg-eyebrow-dark">Night section</span>
            <h2 className="t-h1 sg-title">Dark sections for <span style={{ color: 'var(--color-brand-soft)' }}>feature showcases</span></h2>
            <p className="sg-intro" style={{ color: 'var(--color-on-dark-muted)' }}>
              On night, swap the accent to Brand Soft for contrast. Cards become Night Raised.
            </p>
            <button className="btn btn-on-dark">On-dark button</button>
          </div>
        </section>

        {/* Motion */}
        <section id="motion" className="section container sg-motion">
          <span className="eyebrow">05 · Motion</span>
          <RevealHeading text="Everything is under control, word by word." />
          <p className="t-body sg-intro">
            Signature ease <code>cubic-bezier(0.16, 1, 0.3, 1)</code>. Headings reveal word-by-word
            with blur → sharp, 90ms stagger. Hovers 180ms. Respect reduced-motion.
          </p>
        </section>
      </main>
    </>
  )
}
