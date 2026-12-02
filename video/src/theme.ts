import { Easing } from 'remotion'
import { loadFont } from '@remotion/google-fonts/DMSans'

/** Values mirror ../../src/styles/tokens.css — see DESIGN.md. */
export const { fontFamily } = loadFont('normal', { weights: ['400', '500', '600'], subsets: ['latin'] })

export const c = {
  paper: '#FAFAFC',
  surface: '#FFFFFF',
  sunken: '#F1F1F5',
  line: '#EFF0F4',
  lineStrong: '#D7D7DF',
  ink: '#111111',
  muted: '#5B5B74',
  subtle: '#6B6D77',
  faint: '#B7B9C2',
  brand: '#4B4EFC',
  brandDeep: '#3628EF',
  brandSoft: '#7B75FF',
  brandTint: '#ECECFF',
  night: '#1E1F25',
  success: '#167647',
  successBg: '#E6FAEF',
  danger: '#B63B32',
}

export const shadow = {
  sm: '0 8px 20px rgba(41,39,91,0.06), 0 24px 40px rgba(41,39,91,0.04)',
  md: '0 4px 10px rgba(170,169,193,0.1), 0 18px 18px rgba(170,169,193,0.09), 0 40px 24px rgba(170,169,193,0.05), 0 71px 28px rgba(170,169,193,0.01)',
  lg: '0 4.7px 10.6px rgba(20,35,92,0.1), 0 20px 20px rgba(20,35,92,0.09), 0 44.6px 27px rgba(20,35,92,0.05), 0 80px 31.7px rgba(20,35,92,0.01)',
  onBrand: '0 10px 24px rgba(20,16,110,0.22), 0 30px 50px rgba(20,16,110,0.18)',
}

/** Signature ease: cubic-bezier(0.16, 1, 0.3, 1). */
export const expo = Easing.bezier(0.16, 1, 0.3, 1)

export const FPS = 30
export const W = 1920
export const H = 1080

/** Scene boundaries (frames). */
export const T = {
  map: [0, 120],
  spot: [120, 240],
  design: [240, 400],
  ship: [400, 520],
  end: [520, 640],
} as const
export const DURATION = T.end[1]
