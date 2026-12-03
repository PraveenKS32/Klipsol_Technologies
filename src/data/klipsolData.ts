export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  iconName: 'layout' | 'globe' | 'smartphone' | 'monitor' | 'cloud' | 'sparkles';
}

export interface PackageTier {
  id: string;
  name: string;
  subtitle: string;
  priceLabel: string;
  turnaround: string;
  serviceOption: string;
  popular?: boolean;
  features: string[];
  ctaText: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface PortfolioProject {
  id: string;
  category: string;
  title: string;
  clientType: string;
  description: string;
  metrics: string;
  stack: string[];
  mockupType: 'saas' | 'mobile' | 'desktop';
}

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Packages', href: '#packages' },
  { label: 'About Us', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'single-page',
    title: 'Single-Page & Landing Websites',
    description:
      'High-converting, lightning-fast one-page sites for product launches, startup pitches, portfolios, and local businesses.',
    highlights: ['Sub-second load speed', 'Conversion-focused layout', 'Mobile-first responsive'],
    iconName: 'layout',
  },
  {
    id: 'responsive-web',
    title: 'Responsive Business Websites',
    description:
      'Multi-page, SEO-ready, mobile-first websites and modern CMS platforms tailored to your brand identity and growth goals.',
    highlights: ['Technical SEO & schema', 'Easy CMS content editing', 'WCAG-ready accessibility'],
    iconName: 'globe',
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Applications',
    description:
      'Cross-platform iOS & Android applications engineered for fluid 60fps performance, offline resilience, and intuitive UX.',
    highlights: ['iOS & Android single codebase', 'Push notifications & auth', 'App Store launch support'],
    iconName: 'smartphone',
  },
  {
    id: 'desktop-apps',
    title: 'Desktop Applications',
    description:
      'Custom cross-platform software for Windows and macOS built for billing, inventory management, live dashboards, and internal tools.',
    highlights: ['Native-feel performance', 'Local + cloud sync', 'Role-based access control'],
    iconName: 'monitor',
  },
  {
    id: 'cloud-it',
    title: 'Custom IT & Cloud Solutions',
    description:
      'Robust API integrations, database architecture, workflow automation, and scalable cloud deployments engineered for uptime.',
    highlights: ['REST & GraphQL APIs', 'Automated CI/CD pipelines', 'Cloud cost optimization'],
    iconName: 'cloud',
  },
  {
    id: 'ui-ux-care',
    title: 'UI/UX Design & Maintenance',
    description:
      'Modern Figma design systems, Core Web Vitals speed tuning, proactive security patches, and dependable ongoing technical care.',
    highlights: ['Interactive Figma prototypes', '24/7 uptime monitoring', 'Monthly feature retainers'],
    iconName: 'sparkles',
  },
];

export const PACKAGES: PackageTier[] = [
  {
    id: 'launchpad',
    name: 'Launchpad',
    subtitle: 'Single-Page Website',
    priceLabel: 'Starting From · Custom Quote',
    turnaround: '5–7 Days Turnaround',
    serviceOption: 'Single-Page Website',
    features: [
      'Custom responsive single-page layout',
      'Lead capture / inquiry form integration',
      'On-page SEO & social preview setup',
      'Fast CDN hosting & SSL configuration',
      '2 rounds of design revisions included',
    ],
    ctaText: 'Start with Launchpad',
  },
  {
    id: 'business-growth',
    name: 'Business Growth',
    subtitle: 'Multi-Page Responsive Website & CMS',
    priceLabel: 'Starting From · Custom Quote',
    turnaround: '2–3 Weeks Turnaround',
    serviceOption: 'Responsive Website',
    popular: true,
    features: [
      '5–10 custom-designed responsive pages',
      'Headless CMS for effortless content updates',
      'Analytics, speed optimization & technical SEO',
      'Interactive components & CRM form routing',
      '30 days of post-launch priority support',
    ],
    ctaText: 'Choose Business Growth',
  },
  {
    id: 'app-studio',
    name: 'App & Custom Studio',
    subtitle: 'Mobile Apps, Desktop Software & Bespoke IT',
    priceLabel: 'Custom Quote · Milestone Based',
    turnaround: 'Tailored Sprint Roadmap',
    serviceOption: 'Mobile Application',
    features: [
      'iOS / Android mobile or Windows / macOS desktop app',
      'Custom backend APIs, database & cloud setup',
      'Full UI/UX Figma design system & prototypes',
      'Automated QA testing & deployment pipelines',
      'Dedicated SLA & long-term maintenance options',
    ],
    ctaText: 'Discuss Your Build',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery',
    description:
      'We map your business goals, target users, technical scope, and timeline into a clear execution blueprint.',
  },
  {
    step: '02',
    title: 'UI/UX Design',
    description:
      'Interactive wireframes and polished visual prototypes ensure every screen feels intuitive before code begins.',
  },
  {
    step: '03',
    title: 'Agile Development',
    description:
      'Clean, modular TypeScript, React, mobile, and cloud engineering delivered in transparent weekly demos.',
  },
  {
    step: '04',
    title: 'Launch & Support',
    description:
      'Rigorous QA, zero-downtime deployment, performance monitoring, and reliable ongoing feature care.',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'finpulse-saas',
    category: 'SaaS Landing Page',
    title: 'FinPulse Analytics',
    clientType: 'B2B FinTech Startup',
    description:
      'High-speed product launch site with interactive ROI preview, conversion-tested hero flow, and 99 Lighthouse performance.',
    metrics: '+44% demo signups in 30 days',
    stack: ['React', 'Tailwind CSS', 'TypeScript'],
    mockupType: 'saas',
  },
  {
    id: 'careswift-mobile',
    category: 'Mobile Booking App',
    title: 'CareSwift Telehealth',
    clientType: 'Healthcare Network',
    description:
      'Cross-platform iOS & Android appointment scheduler featuring live slot availability, instant reminders, and encrypted records.',
    metrics: '4.9★ pilot rating · <1.2s load',
    stack: ['React Native', 'Node API', 'Cloud Push'],
    mockupType: 'mobile',
  },
  {
    id: 'stockflow-desktop',
    category: 'Desktop Inventory System',
    title: 'StockFlow Pro ERP',
    clientType: 'Multi-Warehouse Wholesale',
    description:
      'Cross-platform Windows & macOS desktop suite for barcode billing, multi-location stock tracking, and offline-first sync.',
    metrics: '3x faster daily invoicing',
    stack: ['Electron', 'TypeScript', 'PostgreSQL'],
    mockupType: 'desktop',
  },
];

export const SERVICE_DROPDOWN_OPTIONS = [
  'Single-Page Website',
  'Responsive Website',
  'Mobile Application',
  'Desktop Application',
  'Custom IT Solution',
];
