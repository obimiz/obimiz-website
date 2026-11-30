import type { CompanyValue, ExpertiseDomain } from '@/types/content';

export const ABOUT_HERO = {
  eyebrow: 'About Obimiz',
  title: 'Software built around real business operations.',
  description:
    'Obimiz is a software development company helping growing organisations replace manual bottlenecks with clear, dependable digital systems.',
} as const;

export const COMPANY_STORY = {
  eyebrow: 'Who We Are',
  title: 'Practical engineering for everyday commercial work',
  paragraphs: [
    'Growing businesses frequently outgrow spreadsheets, manual stock books, and rigid off-the-shelf software. Managing multiple branches, inventory, pricing, customer orders, and staff permissions requires tools shaped around how teams actually operate.',
    'Obimiz builds structured software to solve those operational challenges directly — demonstrated through Kibroo, our proprietary business management platform, and completed client platforms including Zeller Resources Enterprises and Image Grant Technology.',
  ],
} as const;

export const MISSION_VISION = {
  mission: {
    label: 'Our Mission',
    statement:
      'Build reliable, easy-to-use software that simplifies daily operations, improves visibility, and helps businesses grow with structure.',
  },
  vision: {
    label: 'Business Approach',
    statement:
      'Start with the real workflow, design clean architecture that stays maintainable, and communicate progress, trade-offs, and external dependencies honestly.',
  },
} as const;

export const CORE_VALUES: readonly CompanyValue[] = [
  {
    title: 'Operational Clarity',
    description:
      'Software should remove friction, not create it. We design straightforward workflows teams can rely on every day.',
  },
  {
    title: 'Engineering Rigour',
    description:
      'Clean architecture, dependable data models, and disciplined quality checks underpin every product we deliver.',
  },
  {
    title: 'Honest Communication',
    description:
      'We report timelines, completed scope, and external integration dependencies transparently — without inflated claims.',
  },
];

export const ENGINEERING_EXPERTISE: readonly ExpertiseDomain[] = [
  {
    title: 'Business Management & SaaS Architecture',
    description:
      'Designing multi-tenant business and healthcare platforms that unify daily operations, inventory, accounting, access permissions, and expanding ERP-style controls.',
    capabilities: [
      'Multi-tenant, multi-branch & warehouse data modelling',
      'Roles, permissions, trading-day, payroll & staff wallet controls',
      'Healthcare software development (active internal R&D)',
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
