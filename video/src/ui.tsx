import React from 'react'
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import { c, expo, fontFamily, shadow } from './theme'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const

/** 0→1 over [start, start+dur] with the signature ease. */
export const ease = (f: number, start: number, dur: number) =>
  interpolate(f, [start, start + dur], [0, 1], { ...clamp, easing: expo })

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/** Mix two hex colours. */
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const [x, y] = [p(a), p(b)]
  return `rgb(${x.map((v, i) => Math.round(lerp(v, y[i], t))).join(',')})`
}

/** Brand-blue grainy backdrop with speckled light edges (the outer "stage"). */
export const Backdrop: React.FC = () => (
  <AbsoluteFill style={{ background: c.brand }}>
    <AbsoluteFill
      style={{
        background: `radial-gradient(120% 70% at 50% -20%, rgba(255,255,255,0.55), transparent 55%),
                     radial-gradient(120% 70% at 50% 120%, rgba(255,255,255,0.55), transparent 55%)`,
      }}
    />
    <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, mixBlendMode: 'overlay', opacity: 0.9 }}>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
  </AbsoluteFill>
)

/** The large rounded frame inset from the edge (radius xl). */
export const Frame: React.FC<{ bg: string; embed?: boolean; children: React.ReactNode }> = ({ bg, embed = false, children }) => (
  <div
    style={{
      position: 'absolute',
      inset: embed ? 0 : '44px 44px',
      borderRadius: embed ? 0 : 40,
      background: bg,
      overflow: 'hidden',
      boxShadow: embed ? 'none' : shadow.lg,
      fontFamily,
      letterSpacing: '-0.02em',
    }}
  >
    {children}
  </div>
)

/** Heading with the word blur-in: blur(8px) + 0.15em down → sharp, 3-frame stagger. */
export const Heading: React.FC<{
  text: string
  from: number
  to: number
  color?: string
  top?: number
  size?: number
}> = ({ text, from, to, color = c.ink, top = 64, size = 72 }) => {
  const f = useCurrentFrame()
  const words = text.split(' ')
  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: 0,
        right: 0,
        textAlign: 'center',
        fontSize: size,
        fontWeight: 500,
        letterSpacing: '-0.05em',
        lineHeight: 0.95,
        color,
      }}
    >
      {words.map((w, i) => {
        const inT = ease(f, from + i * 3, 18)
        const outT = ease(f, to - 12 + i * 2, 12)
        const t = inT * (1 - outT)
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              marginRight: '0.24em',
              opacity: t,
              filter: `blur(${(1 - t) * 8}px)`,
              transform: `translateY(${(1 - inT) * 0.15 + outT * -0.1}em)`,
            }}
          >
            {w}
          </span>
        )
      })}
    </div>
  )
}

/** Paper-plane mark on a brand tile — stands in for the reference's mascot. */
export const PlaneTile: React.FC<{ size?: number; tilt?: number; onBrand?: boolean }> = ({
  size = 112,
  tilt = 0,
  onBrand = false,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.28,
      background: onBrand ? c.surface : c.brand,
      display: 'grid',
      placeItems: 'center',
      boxShadow: onBrand ? shadow.onBrand : shadow.md,
    }}
  >
    <Img
      src={staticFile('mark.png')}
      style={{
        width: size * 0.5,
        transform: `rotate(${tilt}deg)`,
        filter: onBrand ? 'brightness(0.15) sepia(1) hue-rotate(200deg) saturate(8)' : 'drop-shadow(0 4px 6px rgba(20,16,110,0.35))',
      }}
    />
  </div>
)

/** Dark status pill with a leading glyph. */
export const StatusPill: React.FC<{ children: React.ReactNode; glyph?: React.ReactNode; style?: React.CSSProperties }> = ({
  children,
  glyph,
  style,
}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 14,
      padding: '18px 28px',
      borderRadius: 18,
      background: c.ink,
      color: '#fff',
      fontSize: 26,
      fontWeight: 500,
      whiteSpace: 'nowrap',
      boxShadow: shadow.lg,
      ...style,
    }}
  >
    {glyph}
    {children}
  </div>
)

export const Card: React.FC<{ style?: React.CSSProperties; children?: React.ReactNode }> = ({ style, children }) => (
  <div style={{ background: c.surface, borderRadius: 32, boxShadow: shadow.lg, overflow: 'hidden', ...style }}>
    {children}
  </div>
)

export const Spinner: React.FC = () => {
  const f = useCurrentFrame()
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" style={{ transform: `rotate(${f * 14}deg)` }}>
      <circle cx="13" cy="13" r="10" stroke="rgba(255,255,255,0.25)" strokeWidth="3" fill="none" />
      <path d="M13 3a10 10 0 0 1 10 10" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  )
}
