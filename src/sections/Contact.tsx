import { useState, type FormEvent } from 'react'
import { ArrowUpRight } from '../components/ArrowUpRight'
import { Logo } from '../components/Logo'
import { CONTACT_EMAIL, LEGACY_SITE, PARENT_NOTE, services } from '../data/content'

const NEEDS = ['Web or mobile app', 'Company profile & branding', 'Developers for my team', 'Not sure yet']
/** mailto links beyond roughly this length get cut off by some mail apps and browsers. */
const MAILTO_LIMIT = 1800

type Status = 'idle' | 'checking' | 'opened' | 'fallback'

/**
 * No backend yet: the form opens the visitor's email app with the message pre-filled. If no
 * app takes it (webmail-only desktops) or the message is too long for a mailto link, the visitor
 * gets the message to copy plus a Gmail compose link. Swap `onSubmit` for a real endpoint later.
 */
export function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [tooLong, setTooLong] = useState(false)
  const [copied, setCopied] = useState(false)
  const [draft, setDraft] = useState({ subject: '', body: '' })

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = String(f.get('name') ?? '').trim()
    const company = String(f.get('company') ?? '').trim()
    const need = String(f.get('need') ?? '')
    const subject = `${need && need !== 'Not sure yet' ? `${need}: ` : ''}project inquiry from ${name}${company ? ` (${company})` : ''}`
    const body = `${String(f.get('message') ?? '').trim()}\n\n—\n${name}\n${f.get('email') ?? ''}${company ? `\n${company}` : ''}`
    setDraft({ subject, body })
    setCopied(false)

    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    if (href.length > MAILTO_LIMIT) {
      setTooLong(true)
      setStatus('fallback')
      return
    }
    setTooLong(false)
    setStatus('checking')
    // If an email app takes over, the page loses focus. No blur within 1.5s means nothing opened.
    let left = false
    const onLeave = () => (left = true)
    window.addEventListener('blur', onLeave, { once: true })
    document.addEventListener('visibilitychange', onLeave, { once: true })
    window.location.href = href
    window.setTimeout(() => {
      window.removeEventListener('blur', onLeave)
      document.removeEventListener('visibilitychange', onLeave)
      setStatus(left ? 'opened' : 'fallback')
    }, 1500)
  }

  async function copyMessage() {
    const { subject, body } = draft
    try {
      await navigator.clipboard.writeText(`To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${body}`)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const gmail = `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`

  return (
    <section id="contact" className="band-brand contact">
      <div className="container contact-inner">
        <div className="contact-copy">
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
            <span>
              Company <span className="field-optional">(optional)</span>
            </span>
            <input name="company" autoComplete="organization" />
          </label>
          <fieldset className="field need-group">
            <legend>What do you need?</legend>
            <div className="need-options">
              {NEEDS.map((n, i) => (
                <label key={n} className="need-option">
                  <input type="radio" name="need" value={n} defaultChecked={i === NEEDS.length - 1} />
                  <span>{n}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className="field">
            <span>Message</span>
            <textarea
              name="message"
              rows={4}
              required
              placeholder="e.g. We track shipments across several spreadsheets and want one dashboard for the whole team."
            />
          </label>
          <button className="btn btn-primary btn-lg" type="submit" disabled={status === 'checking'}>
            {status === 'checking' ? 'Opening your email app…' : 'Send message'}
          </button>

          <div className="form-status" role="status" aria-live="polite">
            {status === 'idle' && <p className="t-caption">Opens your email app with the message ready to send.</p>}
            {status === 'opened' && (
              <p className="t-caption">
                Your email app should now have the message ready. Send it from there and we’ll reply soon.
              </p>
            )}
            {(status === 'opened' || status === 'fallback') && (
              <div className={`form-fallback ${status === 'fallback' ? 'is-prominent' : ''}`}>
                <p className="t-small">
                  {status === 'fallback'
                    ? tooLong
                      ? 'Your message is longer than an email link can carry. Send it one of these ways instead:'
                      : 'No email app opened. Send your message one of these ways instead:'
                    : 'Nothing opened? Send it another way:'}
                </p>
                <div className="form-fallback-actions">
                  <button type="button" className="btn btn-ghost" onClick={copyMessage}>
                    {copied ? 'Copied' : 'Copy message'}
                  </button>
                  <a className="btn btn-ghost" href={gmail} target="_blank" rel="noreferrer">
                    Open in Gmail <ArrowUpRight />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
                <p className="t-caption">
                  Or write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
                </p>
              </div>
            )}
          </div>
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
          <a href={`${LEGACY_SITE}/about-us`} target="_blank" rel="noreferrer">
            About us <ArrowUpRight />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={`${LEGACY_SITE}/portfolio`} target="_blank" rel="noreferrer">
            Portfolio <ArrowUpRight />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={`${LEGACY_SITE}/blog`} target="_blank" rel="noreferrer">
            Blog <ArrowUpRight />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={`${LEGACY_SITE}/pricing`} target="_blank" rel="noreferrer">
            Pricing <ArrowUpRight />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
      <div className="container footer-legal">
        <span>{PARENT_NOTE}</span>
        <span>Copyright © 2026 PT. Sparknickel Karya Indonesia. All rights reserved.</span>
      </div>
    </footer>
  )
}
