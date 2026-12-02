import React from 'react'
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import { c, shadow } from './theme'
import { Card, ease, Heading, lerp, Spinner, StatusPill } from './ui'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const center: React.CSSProperties = { position: 'absolute', left: '50%', top: '50%' }

/* ---------------------------------------------------------------- 1. Map the workflow */

const SHEETS = ['rates_jakarta_v3.xlsx', 'surcharge_final.xlsx', 'quote_template.xlsx', 'fx_rates_nov.xlsx', 'routes_asia.xlsx']

const Sheet: React.FC<{ name: string; seed: number }> = ({ name, seed }) => (
  <Card style={{ width: 380, height: 300, borderRadius: 24 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '18px 22px', borderBottom: `1px solid ${c.line}` }}>
      <div style={{ width: 22, height: 22, borderRadius: 6, background: c.success, display: 'grid', placeItems: 'center', color: '#fff', fontSize: 13, fontWeight: 600 }}>
        X
      </div>
      <div style={{ fontSize: 19, fontWeight: 500, color: c.ink }}>{name}</div>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr', padding: '6px 22px' }}>
      {Array.from({ length: 21 }).map((_, i) => {
        const head = i < 3
        const v = ((seed * 37 + i * 53) % 900) + 100
        return (
          <div
            key={i}
            style={{
              fontSize: 15,
              padding: '7px 0',
              borderBottom: `1px solid ${c.line}`,
              color: head ? c.subtle : i % 3 === 0 ? c.ink : c.muted,
              fontWeight: head ? 500 : 400,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {head ? ['Route', 'Rate', 'Fee'][i] : i % 3 === 0 ? ['JKT–SHA', 'SUB–SIN', 'JKT–HKG', 'BTM–SIN', 'JKT–TPE', 'SRG–SHA'][(i / 3 - 1) % 6] : v.toLocaleString('en')}
          </div>
        )
      })}
    </div>
  </Card>
)

export const MapScene: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame()
  const gather = ease(f, dur - 34, 26)
  const count = Math.round(interpolate(f, [16, dur - 30], [1, 47], { ...clamp }))
  return (
    <>
      <Heading text="Map the workflow" from={0} to={dur} />
      {SHEETS.map((s, i) => {
        const t = ease(f, 6 + i * 5, 26)
        const x = (i - 2) * 300
        const rot = (i - 2) * 4
        const y = Math.abs(i - 2) * 26
        return (
          <div
            key={s}
            style={{
              ...center,
              transform: `translate(calc(-50% + ${lerp(x, (i - 2) * 14, gather)}px), calc(-38% + ${lerp(y + (1 - t) * 180, (i - 2) * -10, gather)}px)) rotate(${lerp(rot, (i - 2) * 2, gather)}deg) scale(${lerp(1, 0.9, gather)})`,
              opacity: t * (1 - ease(f, dur - 10, 10)),
              filter: `blur(${(1 - t) * 10}px)`,
              zIndex: 5 - Math.abs(i - 2),
            }}
          >
            <Sheet name={s} seed={i + 1} />
          </div>
        )
      })}
      <StatusPillSlot f={f} start={14} end={dur - 6}>
        <StatusPill glyph={<Spinner />}>
          Reading spreadsheets… <span style={{ fontVariantNumeric: 'tabular-nums', opacity: 0.7 }}>{count}/47</span>
        </StatusPill>
      </StatusPillSlot>
    </>
  )
}

/** Places a pill to the left of the corner tile, popping in/out. */
const StatusPillSlot: React.FC<{ f: number; start: number; end: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  f,
  start,
  end,
  children,
  style,
}) => {
  const t = ease(f, start, 18) * (1 - ease(f, end - 8, 8))
  return (
    <div
      style={{
        position: 'absolute',
        right: 196,
        bottom: 76,
        opacity: t,
        transform: `translateX(${(1 - t) * 40}px) scale(${lerp(0.92, 1, t)})`,
        transformOrigin: 'right center',
        filter: `blur(${(1 - t) * 6}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  )
}

/* ---------------------------------------------------------------- 2. Spot the bottleneck */

// Quote turnaround (hours) by week — creeping up as spreadsheets multiply.
const SERIES = [8, 10, 9, 14, 12, 18, 16, 24, 22, 30, 27, 36, 33, 41, 46, 43, 52, 58, 55, 64, 61, 70, 72]

export const SpotScene: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame()
  const cardIn = ease(f, 4, 24)
  const draw = interpolate(f, [10, 70], [0, 1], { ...clamp })
  const hours = Math.round(interpolate(f, [40, 78], [8, 72], { ...clamp }))
  const pillT = ease(f, 40, 16) * (1 - ease(f, dur - 14, 10))
  const w = 1000
  const h = 360
  const max = 80
  const pts = SERIES.map((v, i) => [40 + (i / (SERIES.length - 1)) * (w - 80), 20 + (1 - v / max) * (h - 60)] as const)
  const path = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ')
  const visibleW = 40 + draw * (w - 80)
  return (
    <>
      <Heading text="Spot the bottleneck" from={0} to={dur} color="#fff" />
      <div
        style={{
          ...center,
          transform: `translate(-50%, calc(-42% + ${(1 - cardIn) * 120}px)) scale(${lerp(0.94, 1, cardIn)})`,
          opacity: cardIn * (1 - ease(f, dur - 8, 8)),
        }}
      >
        <Card style={{ width: w + 80, padding: 40, boxShadow: shadow.onBrand }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
            <div style={{ fontSize: 24, fontWeight: 500, color: c.ink }}>Quote turnaround</div>
            <div style={{ fontSize: 18, color: c.subtle }}>hours, last 6 months</div>
          </div>
          <svg width={w} height={h}>
            <defs>
              <linearGradient id="fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor={c.brand} stopOpacity="0.28" />
                <stop offset="1" stopColor={c.brand} stopOpacity="0" />
              </linearGradient>
              <clipPath id="reveal">
                <rect x="0" y="0" width={visibleW} height={h} />
              </clipPath>
            </defs>
            {[0, 20, 40, 60, 80].map((v) => {
              const y = 20 + (1 - v / max) * (h - 60)
              return (
                <g key={v}>
                  <line x1="40" x2={w - 40} y1={y} y2={y} stroke={c.line} />
                  <text x="0" y={y + 5} fontSize="14" fill={c.subtle}>
                    {v}
                  </text>
                </g>
              )
            })}
            {['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'].map((m, i) => (
              <text key={m} x={40 + (i / 5) * (w - 80)} y={h - 8} fontSize="14" fill={c.subtle} textAnchor="middle">
                {m}
              </text>
            ))}
            <g clipPath="url(#reveal)">
              <path d={`${path} L${w - 40},${h - 40} L40,${h - 40} Z`} fill="url(#fill)" />
              <path d={path} fill="none" stroke={c.brand} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
            </g>
          </svg>
        </Card>
        <div
          style={{
            position: 'absolute',
            left: 70,
            top: 120,
            opacity: pillT,
            transform: `translateY(${(1 - pillT) * 16}px) scale(${lerp(0.9, 1, pillT)})`,
            filter: `blur(${(1 - pillT) * 6}px)`,
          }}
        >
          <StatusPill glyph={<span style={{ color: '#FF8A80', fontSize: 18 }}>▲</span>} style={{ fontSize: 30, padding: '20px 32px' }}>
            Quotes now take <span style={{ fontVariantNumeric: 'tabular-nums' }}>{hours}</span> hours
          </StatusPill>
        </div>
      </div>
    </>
  )
}

/* ---------------------------------------------------------------- 3. Design the system */

const Glyph: React.FC<{ kind: string }> = ({ kind }) => {
  const s = { width: 26, height: 26, flex: 'none' as const }
  const stroke = { stroke: c.muted, strokeWidth: 2, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  switch (kind) {
    case 'person':
      return (
        <svg {...s} viewBox="0 0 24 24">
          <circle cx="12" cy="8" r="4" {...stroke} />
          <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" {...stroke} />
        </svg>
      )
    case 'web':
      return (
        <svg {...s} viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="16" rx="3" {...stroke} />
          <path d="M3 9h18" {...stroke} />
        </svg>
      )
    case 'phone':
      return (
        <svg {...s} viewBox="0 0 24 24">
          <rect x="6" y="2.5" width="12" height="19" rx="3" {...stroke} />
          <path d="M10.5 18h3" {...stroke} />
        </svg>
      )
    case 'cms':
      return (
        <svg {...s} viewBox="0 0 24 24">
          <rect x="3" y="3" width="7" height="7" rx="2" {...stroke} />
          <rect x="14" y="3" width="7" height="7" rx="2" {...stroke} />
          <rect x="3" y="14" width="7" height="7" rx="2" {...stroke} />
          <rect x="14" y="14" width="7" height="7" rx="2" {...stroke} />
        </svg>
      )
    default:
      return (
        <svg {...s} viewBox="0 0 24 24">
          <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" {...stroke} />
          <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" {...stroke} />
        </svg>
      )
  }
}

const COLS = [
  { title: 'Team', rows: [['person', 'Sales'], ['person', 'Operations'], ['person', 'Finance']], pick: 0, path: [2, 1, 0] },
  { title: 'Platform', rows: [['web', 'Web app'], ['phone', 'Mobile'], ['cms', 'Admin CMS']], pick: 0, path: [1, 2, 0] },
  { title: 'Module', rows: [['link', '/pricing'], ['link', '/tracking'], ['link', '/invoices']], pick: 0, path: [2, 1, 0] },
] as const

export const DesignScene: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame()
  const collapse = ease(f, 92, 26) // rows other than the pick fold away
  const merge = ease(f, 120, 22) // the three picks slide into one bar
  const out = ease(f, dur - 12, 12)
  const colW = 360
  const gap = 24
  return (
    <>
      <Heading text="Design the system" from={0} to={dur} />
      <div style={{ ...center, transform: 'translate(-50%, -40%) scale(1.3)', display: 'flex', gap: lerp(gap, -2, merge), opacity: 1 - out }}>
        {COLS.map((col, ci) => {
          const t = ease(f, 6 + ci * 5, 24)
          // Highlight sweeps through col.path then rests on pick.
          const step = Math.floor(interpolate(f, [30 + ci * 6, 84 + ci * 4], [0, col.path.length], { ...clamp }))
          const active = step >= col.path.length ? col.pick : col.path[step]
          const rowH = 64
          return (
            <div
              key={col.title}
              style={{
                width: colW,
                opacity: t,
                filter: `blur(${(1 - t) * 8}px)`,
                transform: `translateY(${(1 - t) * 140 + lerp(0, ci === 1 ? -10 : ci === 0 ? 0 : 10, 0)}px)`,
              }}
            >
              <Card
                style={{
                  borderRadius: lerp(28, merge ? 0 : 28, 0),
                  borderTopLeftRadius: ci === 0 ? 28 : lerp(28, 0, merge),
                  borderBottomLeftRadius: ci === 0 ? 28 : lerp(28, 0, merge),
                  borderTopRightRadius: ci === 2 ? 28 : lerp(28, 0, merge),
                  borderBottomRightRadius: ci === 2 ? 28 : lerp(28, 0, merge),
                  boxShadow: shadow.md,
                }}
              >
                <div
                  style={{
                    height: lerp(64, 0, collapse),
                    opacity: 1 - collapse,
                    overflow: 'hidden',
                    textAlign: 'center',
                    fontSize: 24,
                    fontWeight: 500,
                    color: c.ink,
                    lineHeight: '64px',
                  }}
                >
                  {col.title}
                </div>
                {col.rows.map(([g, label], ri) => {
                  const isPick = ri === col.pick
                  const on = ri === active
                  const keep = isPick ? 1 : 1 - collapse
                  return (
                    <div
                      key={label}
                      style={{
                        height: rowH * (isPick ? lerp(1, 1.4, collapse) : keep),
                        opacity: keep,
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: isPick && collapse > 0.5 ? 'center' : 'flex-start',
                        gap: 16,
                        padding: '0 28px',
                        fontSize: lerp(22, 28, isPick ? collapse : 0),
                        fontWeight: isPick && collapse > 0.5 ? 500 : 400,
                        color: on ? c.ink : c.muted,
                        background: on && collapse < 1 ? `linear-gradient(180deg, ${c.surface}, ${c.brandTint})` : 'transparent',
                        boxShadow: on ? `inset 0 ${lerp(-3, 0, collapse)}px 0 ${c.brand}` : 'none',
                      }}
                    >
                      <Glyph kind={g} />
                      {label}
                    </div>
                  )
                })}
              </Card>
            </div>
          )
        })}
      </div>
      <StatusPillSlot f={f} start={128} end={dur - 4}>
        <StatusPill glyph={<span style={{ color: '#9AE6B4' }}>✓</span>}>Scope locked</StatusPill>
      </StatusPillSlot>
    </>
  )
}

/* ---------------------------------------------------------------- 4. Ship it */

export const ShipScene: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame()
  const rise = ease(f, 4, 34)
  const content = (d: number) => ease(f, 26 + d, 18)
  const press = interpolate(f, [70, 74, 80], [1, 0.97, 1], { ...clamp })
  const sent = f > 76
  return (
    <>
      <Heading text="Ship it" from={0} to={dur + 20} />
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 210,
          width: 470,
          height: 900,
          transform: `translate(-50%, ${(1 - rise) * 520}px)`,
          borderRadius: 72,
          background: c.ink,
          padding: 14,
          boxShadow: shadow.lg,
        }}
      >
        <div style={{ position: 'relative', height: '100%', borderRadius: 60, background: c.surface, overflow: 'hidden', padding: '26px 34px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 19, fontWeight: 500, color: c.ink }}>
            <span>9:41</span>
            <span style={{ letterSpacing: 2 }}>●●● ▮</span>
          </div>
          <div style={{ position: 'absolute', left: '50%', top: 18, width: 130, height: 36, borderRadius: 20, background: c.ink, transform: 'translateX(-50%)' }} />
          <div style={{ marginTop: 52, opacity: content(0), transform: `translateY(${(1 - content(0)) * 20}px)` }}>
            <div style={{ display: 'inline-block', padding: '6px 14px', borderRadius: 6, background: c.brandTint, color: c.brand, fontSize: 15, fontWeight: 500 }}>Pricing</div>
            <div style={{ marginTop: 18, fontSize: 44, fontWeight: 500, letterSpacing: '-0.05em', lineHeight: 1, color: c.ink }}>
              New quote
            </div>
          </div>
          {[
            ['Route', 'Jakarta → Shanghai'],
            ['Cargo', '1,250 kg · LCL'],
            ['Incoterm', 'FOB'],
          ].map(([k, v], i) => (
            <div
              key={k}
              style={{
                marginTop: i ? 12 : 30,
                padding: '16px 20px',
                borderRadius: 12,
                background: c.sunken,
                opacity: content(6 + i * 4),
                transform: `translateY(${(1 - content(6 + i * 4)) * 20}px)`,
              }}
            >
              <div style={{ fontSize: 14, color: c.subtle }}>{k}</div>
              <div style={{ fontSize: 21, color: c.ink, fontWeight: 500 }}>{v}</div>
            </div>
          ))}
          <div style={{ marginTop: 24, opacity: content(20), display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontSize: 18, color: c.muted }}>Total</span>
            <span style={{ fontSize: 40, fontWeight: 600, letterSpacing: '-0.04em', color: c.ink }}>$2,480</span>
          </div>
          <div
            style={{
              marginTop: 18,
              height: 64,
              borderRadius: 999,
              background: sent ? c.success : c.ink,
              color: '#fff',
              display: 'grid',
              placeItems: 'center',
              fontSize: 21,
              fontWeight: 500,
              opacity: content(24),
              transform: `scale(${press})`,
            }}
          >
            {sent ? '✓ Quote sent' : 'Send quote'}
          </div>
        </div>
      </div>
      <StatusPillSlot f={f} start={78} end={dur + 20}>
        <StatusPill glyph={<span style={{ color: '#9AE6B4' }}>●</span>}>
          47 spreadsheets → 1 pricing engine
        </StatusPill>
      </StatusPillSlot>
    </>
  )
}

/* ---------------------------------------------------------------- 5. End card */

export const EndScene: React.FC = () => {
  const f = useCurrentFrame()
  // The plane mark flies in along a dotted arc, then the wordmark resolves.
  const fly = ease(f, 0, 40)
  const word = ease(f, 30, 26)
  const tag = ease(f, 44, 26)
  const url = ease(f, 56, 24)
  const px = lerp(-760, 0, fly)
  const py = Math.sin((1 - fly) * Math.PI) * -120 + (1 - fly) * 260
  const trail = Array.from({ length: 22 })
  return (
    <>
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: (1 - word) * 0.9 + 0.1 }}>
        {trail.map((_, i) => {
          const tt = i / trail.length
          if (tt > fly - 0.04) return null
          const x = 916 + lerp(-760, 0, tt)
          const y = 496 + Math.sin((1 - tt) * Math.PI) * -120 + (1 - tt) * 260
          return <circle key={i} cx={x - 60} cy={y + 30} r={4} fill={c.brandSoft} opacity={0.4 + tt * 0.5} />
        })}
      </svg>
      <div style={{ ...center, transform: 'translate(-50%, -78%)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ position: 'relative', width: 820, height: 144 }}>
          <Img
            src={staticFile('logo.png')}
            style={{
              position: 'absolute',
              inset: 0,
              width: 820,
              opacity: word,
              filter: `blur(${(1 - word) * 10}px)`,
              clipPath: `inset(0 0 0 ${lerp(16, 0, word)}%)`,
            }}
          />
          <Img
            src={staticFile('mark.png')}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              height: 144,
              opacity: (1 - word) * Math.min(1, fly * 3),
              transform: `translate(${px}px, ${py}px) rotate(${lerp(60, 0, fly)}deg) scale(${lerp(0.6, 1, fly)})`,
            }}
          />
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 620,
          textAlign: 'center',
          fontSize: 44,
          fontWeight: 500,
          letterSpacing: '-0.04em',
          color: 'rgba(255,255,255,0.86)',
          opacity: tag,
          filter: `blur(${(1 - tag) * 8}px)`,
          transform: `translateY(${(1 - tag) * 14}px)`,
        }}
      >
        Delivering technologies to your fingertips
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 720, display: 'flex', justifyContent: 'center', opacity: url, transform: `translateY(${(1 - url) * 14}px)` }}>
        <div style={{ padding: '16px 34px', borderRadius: 999, background: '#fff', color: c.ink, fontSize: 26, fontWeight: 500, boxShadow: shadow.onBrand }}>
          antartech.co
        </div>
      </div>
    </>
  )
}
