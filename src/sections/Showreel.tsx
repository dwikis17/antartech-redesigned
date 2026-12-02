import { useEffect, useRef, useState } from 'react'
import poster from '../assets/showreel-poster.webp'
import './showreel.css'

const SRC = '/video/antartech-flow.mp4'

/**
 * Brand band with the Remotion walkthrough (video/ → AntartechFlowEmbed) in a framed panel.
 * Plays muted while on screen, pauses off screen; reduced-motion visitors get the poster + controls.
 */
export function Showreel() {
  const ref = useRef<HTMLVideoElement>(null)
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const v = ref.current
    if (!v || reduced) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.35 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [reduced])

  return (
    <section className="band-brand showreel" aria-label="How we work: from 47 spreadsheets to one pricing engine">
      <div className="container-wide">
        <div className="showreel-frame">
          <video
            ref={ref}
            src={SRC}
            poster={poster}
            muted
            loop
            playsInline
            preload="metadata"
            controls={reduced}
            width={1832}
            height={992}
            aria-describedby="showreel-desc"
          />
        </div>
        <p id="showreel-desc" className="sr-only">
          A short animation of how Antartech works: map the workflow by reading 47 spreadsheets, spot the
          bottleneck where quotes took 72 hours, design the system, and ship a web app that sends a quote in
          minutes.
        </p>
      </div>
    </section>
  )
}
