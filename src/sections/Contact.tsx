import { useState, type FormEvent } from 'react'
import { Logo } from '../components/Logo'
import { CONTACT_EMAIL, LEGACY_SITE, services } from '../data/content'

/**
 * No backend yet: the form opens the visitor's email app with the message pre-filled,
 * addressed to CONTACT_EMAIL. Swap `onSubmit` for a real endpoint later.
 */
export function Contact() {
  const [opened, setOpened] = useState(false)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = String(f.get('name') ?? '')
    const company = String(f.get('company') ?? '')
    const subject = `Project inquiry from ${name}${company ? ` (${company})` : ''}`
    const body = `${f.get('message') ?? ''}\n\n—\n${name}\n${f.get('email') ?? ''}\n${company}`
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  return (
    <section id="contact" className="band-brand contact">
      <div className="container contact-inner">
        <div className="contact-copy">
          <span className="eyebrow eyebrow-on-dark">Get in touch</span>
          <h2 className="t-h1">Let’s build together.</h2>
          <p className="t-lead">
            Tell us what slows your team down. We’ll reply with how we’d approach it — no strings
            attached.
          </p>
          <a className="contact-email" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </div>

        <form className="contact-form" onSubmit={onSubmit}>
          <div className="field-row">
            <label className="field">
              <span>Name</span>
              <input name="name" required autoComplete="name" />
            </label>
            <label className="field">
              <span>Email</span>
              <input name="email" type="email" required autoComplete="email" />
            </label>
          </div>
          <label className="field">
            <span>Company</span>
            <input name="company" autoComplete="organization" />
          </label>
          <label className="field">
            <span>Message</span>
            <textarea name="message" rows={4} required />
          </label>
          <button className="btn btn-primary btn-lg" type="submit">
            Send message
          </button>
          <p className="t-caption form-note" role="status">
            {opened
              ? `Your email app should open with the message ready. If not, write to ${CONTACT_EMAIL}.`
              : 'Opens your email app with the message ready to send.'}
          </p>
        </form>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Logo onDark />
          <p>Delivering technologies to your fingertips.</p>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
        <div className="footer-col">
          <h3>Services</h3>
          {services.map((s) => (
            <a key={s.title} href="#services">
              {s.title}
            </a>
          ))}
        </div>
        <div className="footer-col">
          <h3>Company</h3>
          <a href={`${LEGACY_SITE}/about-us`}>About us</a>
          <a href={`${LEGACY_SITE}/portfolio`}>Portfolio</a>
          <a href={`${LEGACY_SITE}/blog`}>Blog</a>
          <a href={`${LEGACY_SITE}/pricing`}>Pricing</a>
        </div>
      </div>
      <div className="container footer-legal">
        <span>Copyright © 2026 PT. Sparknickel Karya Indonesia. All rights reserved.</span>
      </div>
    </footer>
  )
}
