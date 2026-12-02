/**
 * Site copy. Facts (services, projects, testimonials, articles, contact) come from antartech.co —
 * see docs/brand-facts.md. Process copy is new.
 */
import iconWeb from '../assets/icon-web.webp'
import iconBranding from '../assets/icon-branding.webp'
import iconOutsourcing from '../assets/icon-outsourcing.webp'
import iconDesign from '../assets/icon-design.webp'
import iconMobile from '../assets/icon-mobile.webp'
import iconBackend from '../assets/icon-backend.webp'
import iconCloud from '../assets/icon-cloud.webp'
import iconAi from '../assets/icon-ai.webp'
import mgwMis from '../assets/work/mgw-mis.webp'
import sparknickel from '../assets/work/sparknickel.webp'
import anugrah from '../assets/work/anugrah.webp'
import bumn from '../assets/work/bumn.webp'
import scanner from '../assets/work/scanner.webp'
import mgwCompro from '../assets/work/mgw-compro.webp'
import agi from '../assets/work/agi.webp'

export const CONTACT_EMAIL = 'hello@antartech.co'
export const PARENT_COMPANY = 'PT. Sparknickel Karya Indonesia'
export const PARENT_NOTE = `Antartech is a brand of ${PARENT_COMPANY}.`
export const LEGACY_SITE = 'https://www.antartech.co'

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Clients', href: '#testimonials' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
]

/** External clients only: the parent company is disclosed separately, and "BUMN" is a sector, not a name. */
export const clients = ['MGW Logistics', 'Mai Gei Wo Express', 'Agi Perkasa Konstruksi', 'Anugrah Java Indonesia', 'neupsi.id']

export type ServiceKind = 'Web & App Development' | 'Compro & Branding'

export const services: {
  icon: string
  title: string
  tagline: string
  body: string
  points: string[]
  theme: 'brand' | 'light' | 'night'
}[] = [
  {
    icon: iconWeb,
    title: 'Web & App Development',
    tagline: 'Helpful and built for growth.',
    body: 'We create web and mobile apps that make life easier for your users — dashboards, internal systems and customer-facing products.',
    points: ['Dashboards and internal systems', 'Customer-facing web and mobile apps', 'Shipment tracking, scanning and procurement in production'],
    theme: 'brand',
  },
  {
    icon: iconBranding,
    title: 'Compro & Branding',
    tagline: 'Make your brand stand out.',
    body: 'Company profiles, websites and visual identities that leave a strong impression in your market.',
    points: ['Company profile websites', 'Your own CMS for news and projects', 'Rebranding and visual identity'],
    theme: 'light',
  },
  {
    icon: iconOutsourcing,
    title: 'IT Outsourcing',
    tagline: 'Skip the hiring stress.',
    body: 'Our developers and designers work as part of your team, reliably, for as long as you need them.',
    points: ['Developers and designers', 'Working inside your team and tools', 'For as long as you need them'],
    theme: 'night',
  },
]

export const capabilities = [
  { icon: iconDesign, label: 'UI/UX design' },
  { icon: iconMobile, label: 'Mobile apps' },
  { icon: iconBackend, label: 'Backend & APIs' },
  { icon: iconCloud, label: 'Cloud & deployment' },
  { icon: iconAi, label: 'Automation & AI' },
]

export const projects: {
  title: string
  /** The technical name, shown under the plain-language title. */
  label: string
  client: string
  kind: ServiceKind
  image: string
  points: string[]
  featured?: boolean
  note?: string
}[] = [
  {
    title: 'Shipment tracking for an export forwarder',
    label: 'B2B export forwarder management system',
    client: 'Mai Gei Wo Express',
    featured: true,
    kind: 'Web & App Development',
    image: mgwMis,
    points: ['Tracking-number generation', 'Real-time package location', 'Master dashboard for oversight'],
  },
  {
    title: 'Procurement from quote to invoice',
    label: 'Procurement management system',
    client: 'PT. Sparknickel Karya Indonesia',
    note: 'In-house: Antartech is a brand of PT. Sparknickel Karya Indonesia.',
    kind: 'Web & App Development',
    image: sparknickel,
    points: ['Quotations and purchase orders', 'Client-ready invoices', 'Customer tracking page'],
  },
  {
    title: 'Company site and inquiry system for a logistics firm',
    label: 'MGW Logistics company profile',
    client: 'MGW Logistics',
    kind: 'Compro & Branding',
    image: mgwCompro,
    points: ['Sea, air and project cargo showcase', 'Custom CMS for ops data and blog', 'Inquiry system for lead conversion'],
  },
  {
    title: 'Rebrand and investor site for a construction firm',
    label: 'Agi Perkasa Konstruksi rebranding',
    client: 'PT. Agi Perkasa Konstruksi',
    kind: 'Compro & Branding',
    image: agi,
    points: ['Portfolio of industrial (EPC) projects', 'Multilingual content for global investors', 'Custom CMS for project updates'],
  },
  {
    title: 'Phone-based scanning for export shipments',
    label: 'Web-based mobile logistics scanner',
    client: 'Mai Gei Wo Express',
    featured: true,
    kind: 'Web & App Development',
    image: scanner,
    points: ['Barcode/QR inbound, outbound and customs', 'Streamlined export bagging', 'Live sync with the main dashboard'],
  },
  {
    title: 'Website for an agricultural commodity business',
    label: 'Agricultural commodity company website',
    client: 'PT Anugrah Java Indonesia',
    kind: 'Compro & Branding',
    image: anugrah,
    points: ['Professional company website', 'Cohesive branding strategy', 'Stronger online presence'],
  },
  {
    title: 'Company profile for a state-owned assessment center',
    label: 'Assessment center company profile',
    client: 'BUMN (state-owned enterprise)',
    kind: 'Compro & Branding',
    image: bumn,
    points: ['Refined content', 'Layout and visual style', 'Reusable template for future use'],
  },
]

export const process = [
  {
    step: '01',
    title: 'Discover',
    body: 'We learn how your business runs today and where the friction is — then agree on scope, timeline and what “done” looks like.',
  },
  {
    step: '02',
    title: 'Design & build',
    body: 'Designers and engineers work in short cycles with regular demos, so you see real progress and give feedback early.',
  },
  {
    step: '03',
    title: 'Deliver',
    body: 'We launch, hand over, and stay on for fixes and improvements as your team starts using it every day.',
  },
]

export const testimonials: { quote: string; name: string; role: string; note?: string; disclosure?: string }[] = [
  {
    quote:
      'They listened attentively to our needs, and created a spot-on and seamless website interface. Antartech even took a step further by adding some details and features that we did not know we need them before.',
    name: 'Kenny Valentino',
    role: 'CEO, neupsi.id',
  },
  {
    quote:
      'Thank you so much for the service ✨ Really great — it matched the design we requested, and the work was fast too. Five stars, very recommended!',
    name: 'Vania',
    role: 'Staff, BUMN company',
    note: 'Translated from Indonesian',
  },
  {
    quote:
      'Thank you to the Antartech team for building the purchase system at PT Sparknickel Karya Indonesia. The system runs effectively and we still use it today. Our work has become more efficient and much easier with it. The team always responds quickly, with real solutions, and professionally to every request and fix we raise.',
    name: 'Siti Amalia',
    role: 'Finance, PT Sparknickel Karya Indonesia',
    disclosure: 'Our parent company',
    note: 'Translated from Indonesian',
  },
]

export const articles = [
  {
    tag: 'Logistics',
    title: 'How We Replaced 47 Excel Spreadsheets with One Smart Pricing Engine',
    href: `${LEGACY_SITE}/blog/2nqQNDvDVPhKWY9ZT5uXiO`,
  },
  {
    tag: 'UI/UX Design',
    title: 'Creating a Single Website for Four Languages Including Arabic',
    href: `${LEGACY_SITE}/blog/5f9Mpax9Vyo0qXOUVZNfxr`,
  },
  {
    tag: 'UI/UX Design',
    title: 'Bento Grids: Why Every App Looks Like a Japanese Lunchbox',
    href: `${LEGACY_SITE}/blog/2wWTuKlR8pJUV4vmnSnltS`,
  },
]
