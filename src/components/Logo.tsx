import logoMark from '../assets/logo-mark.webp'

/** Paper-plane mark (white, from antartech.co) on a brand tile + wordmark text. */
export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className={`logo ${onDark ? 'logo-on-dark' : ''}`}>
      <span className="logo-mark" aria-hidden>
        <img src={logoMark} alt="" width={16} height={17} />
      </span>
      <span className="logo-word">Antartech</span>
    </span>
  )
}
