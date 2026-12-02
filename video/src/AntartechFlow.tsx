import React from 'react'
import { AbsoluteFill, Img, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion'
import { c, shadow, T } from './theme'
import { DesignScene, EndScene, MapScene, ShipScene, SpotScene } from './scenes'
import { Backdrop, ease, Frame, mix } from './ui'

const len = (s: readonly [number, number]) => s[1] - s[0]

/** Frame fill: paper → night (bottleneck) → paper → brand deep (end card). */
const frameColor = (f: number) => {
  const toBrand = ease(f, T.spot[0] - 6, 14)
  const backPaper = ease(f, T.design[0] - 6, 14)
  const toDeep = ease(f, T.end[0] - 8, 18)
  let col = mix(c.paper, c.night, toBrand * (1 - backPaper))
  if (toDeep > 0) col = mix(c.paper, c.brandDeep, toDeep)
  return { col, onBrand: toBrand * (1 - backPaper) }
}

/** Plane-mark tile pinned bottom-right; the narrator of each step. */
const CornerTile: React.FC<{ onBrand: number }> = ({ onBrand }) => {
  const f = useCurrentFrame()
  const enter = ease(f, 8, 24)
  const exit = ease(f, T.end[0] - 14, 14)
  const bob = Math.sin(f / 14) * 4
  // A small "nod" whenever a new step starts.
  const nod = [T.spot[0], T.design[0], T.ship[0]].reduce(
    (a, s) => a + interpolate(f, [s, s + 6, s + 18], [0, -8, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
    0,
  )
  return (
    <div
      style={{
        position: 'absolute',
        right: 76,
        bottom: 64,
        width: 112,
        height: 112,
        borderRadius: 30,
        background: c.brand,
        display: 'grid',
        placeItems: 'center',
        boxShadow: onBrand > 0.5 ? shadow.onBrand : shadow.md,
        opacity: enter * (1 - exit),
        transform: `translateY(${bob + (1 - enter) * 40}px) scale(${0.8 + enter * 0.2 - exit * 0.2})`,
      }}
    >
      <Img
        src={staticFile('mark.png')}
        style={{ width: 54, transform: `rotate(${nod + Math.sin(f / 20) * 3}deg)`, filter: 'drop-shadow(0 4px 6px rgba(20,16,110,0.35))' }}
      />
    </div>
  )
}

export const AntartechFlow: React.FC<{ embed?: boolean }> = ({ embed = false }) => {
  const f = useCurrentFrame()
  const { col, onBrand } = frameColor(f)
  return (
    <AbsoluteFill>
      {!embed && <Backdrop />}
      <Frame bg={col} embed={embed}>
        <Sequence from={T.map[0]} durationInFrames={len(T.map)} layout="none">
          <MapScene dur={len(T.map)} />
        </Sequence>
        <Sequence from={T.spot[0]} durationInFrames={len(T.spot)} layout="none">
          <SpotScene dur={len(T.spot)} />
        </Sequence>
        <Sequence from={T.design[0]} durationInFrames={len(T.design)} layout="none">
          <DesignScene dur={len(T.design)} />
        </Sequence>
        <Sequence from={T.ship[0]} durationInFrames={len(T.ship)} layout="none">
          <ShipScene dur={len(T.ship)} />
        </Sequence>
        <Sequence from={T.end[0]} durationInFrames={len(T.end)} layout="none">
          <EndScene />
        </Sequence>
        <CornerTile onBrand={onBrand} />
      </Frame>
    </AbsoluteFill>
  )
}
