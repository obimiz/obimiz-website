import type { CompanyValue, ExpertiseDomain } from '@/types/content';

export const ABOUT_HERO = {
  eyebrow: 'About Obimiz',
  title: 'A software engineering company built around real business operations.',
  description:
    'Building Software. Transforming Businesses. Obimiz designs and engineers custom software, SaaS platforms, e-commerce systems, and business technology solutions that help organisations work with greater structure and control.',
} as const;

export const COMPANY_STORY = {
  eyebrow: 'Company Background',
  title: 'Closing the gap between commercial realities and modern software',
  paragraphs: [
    'Many growing businesses outgrow disconnected spreadsheets, manual stock books, and rigid off-the-shelf tools long before they adopt purpose-built software. Daily operations across branches, warehouses, suppliers, pricing tiers, and customer orders quickly become difficult to track accurately.',
    'Obimiz was established to solve these operational bottlenecks directly through disciplined software engineering. Rather than shipping generic templates, we study how businesses trade, manage stock, process orders, and serve customers — then build reliable software structured around those realities.',
    'That practical focus shaped Kibroo, our flagship integrated business management SaaS, alongside completed client platforms including Zeller Resources and Image Grant Technology.',
  ],
} as const;

export const MISSION_VISION = {
  mission: {
    label: 'Our Mission',
    statement:
      'To build dependable, well-structured software and business technology solutions that simplify daily operations, improve visibility, and move businesses forward.',
  },
  vision: {
    label: 'Our Vision',
    statement:
      'To be a trusted long-term engineering partner for commercial enterprises — recognised for practical software products, clear execution, and systems that stand up to everyday business use.',
  },
} as const;

export const CORE_VALUES: readonly CompanyValue[] = [
  {
    title: 'Operational Clarity',
    description:
      'Software should reduce friction, not add complexity. We design interfaces and workflows that teams can adopt with confidence.',
  },
  {
    title: 'Engineering Rigour',
    description:
      'Clean architecture, structured data models, strict type safety, and disciplined testing underpin every platform we build.',
  },
  {
    title: 'Honest Communication',
    description:
      'We report project progress, technical trade-offs, and external integration dependencies transparently — without inflated claims.',
  },
  {
    title: 'Built for Continuity',
    description:
      'From multi-branch controls to maintainable documentation, we build systems engineered to support businesses over the long term.',
  },
];

export const ENGINEERING_EXPERTISE: readonly ExpertiseDomain[] = [
  {
    title: 'Business Management & SaaS Architecture',
    description:
      'Designing multi-branch business platforms that unify sales, inventory, accounting, access permissions, and daily operational controls.',
    capabilities: [
      'Multi-branch & warehouse data modelling',
      'Role-based staff permissions & trading-day controls',
      'Scalable modular SaaS product architecture',
    ],
  },
  {
    title: 'E-Commerce & Commercial Workflows',
    description:
      'Engineering structured online storefronts, product catalogues, asset-acquisition flows, and quotation-driven B2B platforms.',
    capabilities: [
      'Product catalogue & pricing tier structures',
      'Specialised checkout & financing workflows',
      'Technical showcases & quotation capture',
    ],
  },
  {
    title: 'Full-Stack Web & Mobile Applications',
    description:
      'Building fast, responsive, accessible interfaces backed by dependable application architecture across desktop, tablet, and mobile.',
    capabilities: [
      'Modern TypeScript & React frontends',
      'Structured backend APIs & relational databases',
      'Performance-focused static & web deployments',
    ],
  },
  {
    title: 'Business Automation & System Integrations',
    description:
      'Connecting internal processes and third-party services so teams spend less time on repetitive reconciliation and manual data entry.',
    capabilities: [
      'Workflow automation across commercial departments',
      'Structured third-party API integration readiness',
      'Operational reporting & audit visibility',
    ],
  },
];

export const DEVELOPMENT_PHILOSOPHY = {
  eyebrow: 'How We Build',
  title: 'Practical engineering philosophy grounded in real deployment',
  description:
    'Our approach combines careful operational discovery with disciplined software architecture so delivered systems match how teams work on day one and beyond.',
  pillars: [
    {
      step: '01',
      title: 'Start With the Real Workflow',
      description:
        'Before designing screens or schemas, we map how inventory moves, how staff are authorised, how quotations are requested, and where bottlenecks occur.',
    },
    {
      step: '02',
      title: 'Architect for Maintainability',
      description:
        'We favour clean, modular codebases and well-normalised data structures over shortcuts that create fragile systems later.',
    },
    {
      step: '03',
      title: 'Deliver Incrementally & Transparently',
      description:
        'Stakeholders review real working software throughout delivery, with clear visibility into completed work and any external dependencies.',
    },
    {
      step: '04',
      title: 'Support Real-World Adoption',
      description:
        'Software succeeds when teams actually rely on it. We design for clarity, reliability, and practical day-to-day usability across devices.',
    },
  ],
} as const;

export const ABOUT_CTA = {
  eyebrow: 'Work With Obimiz',
  title: 'Looking for a dependable software engineering partner?',
  description:
    'Discuss your custom software, SaaS platform, e-commerce system, corporate website, or Kibroo deployment with our team.',
  primaryAction: {
    label: 'Start a Project Enquiry',
    href: '/contact/',
  },
  secondaryAction: {
    label: 'Explore Our Services',
    href: '/services/',
  },
} as const;
