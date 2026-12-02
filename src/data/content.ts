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
export const LEGACY_SITE = 'https://www.antartech.co'

export const nav = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Testimonials', href: '#testimonials' },
]

export const clients = [
  'MGW Logistics',
  'Mai Gei Wo Express',
  'Sparknickel Karya Indonesia',
  'Agi Perkasa Konstruksi',
  'Anugrah Java Indonesia',
  'neupsi.id',
  'BUMN',
]

export type ServiceKind = 'Web & App Development' | 'Compro & Branding'

export const services = [
  {
    icon: iconWeb,
    title: 'Web & App Development',
    tagline: 'Helpful and built for growth.',
    body: 'We create web and mobile apps that make life easier for your users — dashboards, internal systems and customer-facing products.',
  },
  {
    icon: iconBranding,
    title: 'Compro & Branding',
    tagline: 'Make your brand stand out.',
    body: 'Company profiles, websites and visual identities that leave a strong impression in your market.',
  },
  {
    icon: iconOutsourcing,
    title: 'IT Outsourcing',
    tagline: 'Skip the hiring stress.',
    body: 'Our developers and designers work as part of your team, reliably, for as long as you need them.',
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
  client: string
  kind: ServiceKind
  image: string
  points: string[]
}[] = [
  {
    title: 'B2B Export Forwarder MIS',
    client: 'Mai Gei Wo Express',
    kind: 'Web & App Development',
    image: mgwMis,
    points: ['Tracking-number generation', 'Real-time package location', 'Master dashboard for oversight'],
  },
  {
    title: 'Procurement Management System',
    client: 'Sparknickel Karya Indonesia',
    kind: 'Web & App Development',
    image: sparknickel,
    points: ['Quotations and purchase orders', 'Client-ready invoices', 'Customer tracking page'],
  },
  {
    title: 'MGW Logistics Company Profile',
    client: 'MGW Logistics',
    kind: 'Compro & Branding',
    image: mgwCompro,
    points: ['Sea, air and project cargo showcase', 'Custom CMS for ops data and blog', 'Inquiry system for lead conversion'],
  },
  {
    title: 'Agi Perkasa Konstruksi Rebranding',
    client: 'PT. Agi Perkasa Konstruksi',
    kind: 'Compro & Branding',
    image: agi,
    points: ['Industrial EPC portfolio platform', 'Multilingual content for global investors', 'Custom CMS for project updates'],
  },
  {
    title: 'Web-Based Mobile Logistics Scanner',
    client: 'Mai Gei Wo Express',
    kind: 'Web & App Development',
    image: scanner,
    points: ['Barcode/QR inbound, outbound and customs', 'Streamlined export bagging', 'Live sync with the main dashboard'],
  },
  {
    title: 'Agricultural Commodity Website',
    client: 'PT Anugrah Java Indonesia',
    kind: 'Compro & Branding',
    image: anugrah,
    points: ['Professional company website', 'Cohesive branding strategy', 'Stronger online presence'],
  },
  {
    title: 'Assessment Center Company Profile',
    client: 'BUMN',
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

export const testimonials = [
  {
    quote:
      'Thank you to the Antartech team for building the purchase system at PT Sparknickel Karya Indonesia. The system runs effectively and we still use it today. Our work has become more efficient and much easier with it. The team always responds quickly, with real solutions, and professionally to every request and fix we raise.',
    name: 'Siti Amalia',
    role: 'Finance, PT Sparknickel Karya Indonesia',
    note: 'Translated from Indonesian',
  },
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
