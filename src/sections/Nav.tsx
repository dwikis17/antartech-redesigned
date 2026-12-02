import { useEffect, useState } from 'react'
import { Logo } from '../components/Logo'
import { nav } from '../data/content'

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="nav-wrap">
      <nav className={`nav ${scrolled || open ? 'is-raised' : ''}`} aria-label="Primary">
        <a href="#top" className="nav-logo" aria-label="Antartech home">
          <Logo />
        </a>
        <div className="nav-links">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </div>
        <a href="#contact" className="btn btn-primary nav-cta">
          Let’s build together
        </a>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </nav>
      <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} hidden={!open}>
        {nav.map((n) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
        <a href="#contact" className="btn btn-primary btn-lg" onClick={() => setOpen(false)}>
          Let’s build together
        </a>
      </div>
    </header>
  )
}
