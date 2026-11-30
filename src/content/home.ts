import type {
  DifferentiatorItem,
  IndustryItem,
  ProcessStep,
  Testimonial,
  TractionStat,
} from '@/types/content';

export const HERO_CONTENT = {
  positioningLabel: 'Software Engineering & Business Technology',
  headline: 'Software Built for Business Growth.',
  supportingText:
    'Obimiz designs and builds custom business software, SaaS platforms, websites, mobile applications, e-commerce systems, and automation that simplify operations and support lasting growth.',
  primaryCta: {
    label: 'Start a Project',
    href: '/contact/',
  },
  secondaryCta: {
    label: 'Explore Our Work',
    href: '/projects/',
  },
  credibilityIndicators: [
    {
      value: '4 Years',
      label: 'Founder Engineering Experience',
      detail: 'Titus Obinna Mbanu',
    },
    {
      value: '5 Businesses',
      label: 'Onboarded Through Kibroo',
      detail: 'Active commercial onboarding',
    },
    {
      value: '9+ Branches',
      label: 'Documented Business Branches',
      detail: 'Multi-branch retail operations',
    },
    {
      value: '3 Cities',
      label: 'Customer Operations Reach',
      detail: 'Lagos, Abuja & Onitsha',
    },
  ],
  credibilityNote:
    'Founder engineering experience reflects Titus Obinna Mbanu’s career and is distinct from Obimiz’s company operating history.',
} as const;

export const PRE_FOOTER_CTA = {
  heading: 'Have a project in mind?',
  supportingText: "Let's build something that moves your business forward.",
  ctaLabel: 'Discuss Your Project',
  ctaHref: '/contact/',
} as const;

export const TRACTION_STATS: readonly TractionStat[] = [
  {
    id: 'businesses-onboarded',
    value: '5',
    label: 'Businesses Onboarded',
    detail: 'Active businesses onboarded through our flagship Kibroo platform.',
    badge: 'Kibroo SaaS',
  },
  {
    id: 'staff-represented',
    value: '40+',
    label: 'Reported Staff & Users',
    detail: 'Staff and users represented across customer businesses.',
    badge: 'Reported Headcount',
  },
  {
    id: 'documented-branches',
    value: '9+',
    label: 'Documented Branches',
    detail: 'At least nine documented retail and commercial operating branches.',
    badge: 'Multi-Branch',
  },
  {
    id: 'confirmed-warehouse',
    value: '1',
    label: 'Confirmed Warehouse',
    detail: 'Confirmed warehouse operation integrated into customer workflows.',
    badge: 'Inventory Hub',
  },
  {
    id: 'cities-served',
    value: '3 Cities',
    label: 'Lagos · Abuja · Onitsha',
    detail: 'Customer business operations spanning three major Nigerian commercial hubs.',
    badge: 'Footprint',
  },
];

export const TRACTION_DISCLOSURE_NOTE =
  'Transparency note: The 40+ figure reflects reported staff and users represented across customer businesses onboarded on Kibroo, and is not represented as verified active individual software accounts.';

export const OBIMIZ_INTRO = {
  eyebrow: 'About Obimiz',
  title: 'Practical software engineering rooted in real commercial operations.',
  description:
    'We partner with ambitious companies to replace fragmented spreadsheets and rigid tools with dependable software systems designed around how their teams actually operate.',
  body: 'From building our own multi-branch business management platform (Kibroo) to delivering completed e-commerce and commercial web platforms for specialist enterprises, Obimiz focuses on clarity, operational reliability, and software architecture built to last.',
  principles: [
    {
      title: 'Business-First Engineering',
      description:
        'Every interface, data model, and control starts with the operational problem it must solve.',
    },
    {
      title: 'Structured for Scale',
      description:
        'Clean TypeScript architecture and disciplined system design that grow cleanly with new branches, catalogues, and teams.',
    },
    {
      title: 'Honest Technical Delivery',
      description:
        'Clear project milestones, transparent status communication, and realistic dependency management from kickoff to launch.',
    },
  ],
} as const;

export const INDUSTRIES_SERVED: readonly IndustryItem[] = [
  {
    title: 'Retail & Multi-Branch Commerce',
    description:
      'Unified sales, stock taking, price tiers, and daily branch controls for multi-location retailers.',
    iconName: 'building-2',
  },
  {
    title: 'Electronics & Asset-Backed Retail',
    description:
      'High-trust e-commerce storefronts supporting structured catalogues and financing or asset-acquisition flows.',
    iconName: 'cpu',
  },
  {
    title: 'Wholesale, Distribution & Warehousing',
    description:
      'Inventory coordination, supplier management, and warehouse-to-branch stock visibility.',
    iconName: 'warehouse',
  },
  {
    title: 'Commercial Tech & AV Solutions',
    description:
      'Product showcases, technical project portfolios, and quotation systems for specialist B2B providers.',
    iconName: 'monitor',
  },
  {
    title: 'Project & Service Contracting',
    description:
      'Job costing, material tracking, and operational accountability for delivery-driven businesses.',
    iconName: 'hard-hat',
  },
  {
    title: 'Growing SMEs & Enterprises',
    description:
      'Custom software and automation replacing manual bottlenecks across accounting, sales, and administration.',
    iconName: 'briefcase',
  },
];

export const WHY_CHOOSE_OBIMIZ: readonly DifferentiatorItem[] = [
  {
    title: 'Proven Multi-Branch Product Experience',
    description:
      'We do not only advise on business software — we design, build, and operate Kibroo across multi-branch businesses in Lagos, Abuja, and Onitsha.',
    iconName: 'layers',
  },
  {
    title: 'Deep Operational Workflow Fluency',
    description:
      'From trading-day controls and stock taking to asset-acquisition flows and B2B quotations, we understand real commercial mechanics.',
    iconName: 'compass',
  },
  {
    title: 'Disciplined Engineering & UI Craft',
    description:
      'Modern architecture, responsive interfaces, strong accessibility, and clean codebases that remain dependable long after launch.',
    iconName: 'shield-check',
  },
  {
    title: 'Direct, Transparent Collaboration',
    description:
      'Clear scopes, documented progress, and straightforward communication on timelines, integrations, and technical trade-offs.',
    iconName: 'message-square',
  },
];

export const DEVELOPMENT_PROCESS: readonly ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Workflow Mapping',
    description:
      'We study your business model, branches, user roles, and operational bottlenecks to define clear product goals.',
  },
  {
    step: '02',
    title: 'Architecture & UX Design',
    description:
      'We structure intuitive user journeys, visual systems, and resilient technical foundations before writing production code.',
  },
  {
    step: '03',
    title: 'Iterative Software Engineering',
    description:
      'Features are built in clean, verifiable modules with continuous visibility into progress and real functionality.',
  },
  {
    step: '04',
    title: 'Testing & Launch Readiness',
    description:
      'We validate responsiveness, edge cases, performance, and operational workflows across desktop and mobile devices.',
  },
  {
    step: '05',
    title: 'Deployment & Long-Term Support',
    description:
      'Smooth production rollout paired with clear documentation and structured support as your business evolves.',
  },
];

/**
 * Intentionally empty until genuine, client-approved testimonials are provided.
 * TestimonialsSection will automatically render once approved entries are added here.
 */
export const APPROVED_TESTIMONIALS: readonly Testimonial[] = [];

export const FINAL_CTA_CONTENT = {
  eyebrow: 'Start a Project',
  title: 'Ready to build software that moves your business forward?',
  description:
    'Whether you need custom business software, a high-trust e-commerce platform, a modern company website, or a Kibroo deployment, let us discuss your goals.',
  primaryAction: {
    label: 'Start a Project Enquiry',
    href: '/contact/',
  },
  secondaryAction: {
    label: 'Explore Our Work',
    href: '/projects/',
  },
} as const;
