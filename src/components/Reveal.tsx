import type { ReactNode } from 'react'
import { useInView } from './useInView'

type Part = string | { accent: string }

/** Heading that reveals word by word (blur → sharp). Accent parts render in brand color. */
export function RevealHeading({
  parts,
  as: Tag = 'h2',
  id,
  className = '',
  accentClass = 't-accent',
}: {
  parts: Part[]
  as?: 'h1' | 'h2' | 'h3'
  id?: string
  className?: string
  accentClass?: string
}) {
  const [ref, inView] = useInView<HTMLHeadingElement>(0.5)
  const words = parts
    .flatMap((p) => {
      const accent = typeof p !== 'string'
      const text = accent ? p.accent : p
      return text
        .split(' ')
        .filter(Boolean)
        .map((w) => ({ w, accent }))
    })
    .map((x, key) => ({ ...x, key }))
  return (
    <Tag ref={ref} id={id} className={`${className} ${inView ? 'is-revealed' : ''}`} aria-label={words.map((x) => x.w).join(' ')}>
      {words.map(({ w, accent, key }) => (
        <span
          key={key}
          aria-hidden
          className={`reveal-word ${accent ? accentClass : ''}`}
          style={{ transitionDelay: `${key * 70}ms` }}
        >
          {w}&nbsp;
        </span>
      ))}
    </Tag>
  )
}

/** Fades + lifts children in when scrolled into view. */
export function FadeIn({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.15)
  return (
    <div ref={ref} className={`fade-in ${inView ? 'is-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}
