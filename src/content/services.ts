import type { DetailedService, EngagementModel, SectorExperienceItem } from '@/types/content';

export const SERVICES_HERO = {
  eyebrow: 'Services & Industry Solutions',
  title: 'End-to-end software development engineered for commercial clarity.',
  description:
    'From multi-branch business management systems and SaaS products to e-commerce storefronts, API integrations, and advisory, Obimiz builds dependable technology aligned to real business operations.',
} as const;

export const DETAILED_SERVICES: readonly DetailedService[] = [
  {
    number: '01',
    slug: 'business-management-systems',
    title: 'Business Management Systems',
    tagline: 'Unify branches, inventory, accounting, and daily operational controls.',
    summary:
      'Purpose-built operational platforms that bring retail sales, inventory tracking, supplier coordination, accounting, and staff oversight into one structured environment.',
    challenges: [
      'Fragmented spreadsheets and manual books across multiple branches and warehouses',
      'Stock discrepancies, unverified physical counts, and unclear pricing rules',
      'Limited visibility into daily branch closings, staff permissions, and job margins',
    ],
    solutions: [
      'Centralised operational dashboards covering branches, stock holdings, and daily activity',
      'Structured stock taking, price levels, trading-day controls, and role-based staff access',
      'Connected accounting, supplier tracking, and project or job costing workflows',
    ],
    deliverables: [
      'Operational workflow blueprint & data model',
      'Role-based web application tailored to business controls',
      'Branch, inventory, pricing & reporting modules',
      'Onboarding documentation & deployment setup',
    ],
    relevantExperience:
      'Demonstrated directly through Kibroo (kibroo.com / app.kibroo.com) — Obimiz’s live integrated business management and operations platform with expanding ERP-style capabilities, onboarded across five businesses, at least nine documented branches, and one confirmed warehouse spanning Lagos, Abuja, and Onitsha.',
    iconName: 'building-2',
  },
  {
    number: '02',
    slug: 'saas-product-development',
    title: 'SaaS Product Development',
    tagline: 'Architect and ship scalable subscription software built for real users.',
    summary:
      'End-to-end engineering for commercial SaaS products — from multi-tenant architecture and user permissions to clean interfaces and reliable deployment.',
    challenges: [
      'Turning complex domain workflows into an intuitive product multiple businesses can adopt',
      'Maintaining clean separation of customer data, configurations, and access controls',
      'Avoiding technical debt that slows down feature iteration after initial launch',
    ],
    solutions: [
      'Modular SaaS architecture built for multi-business onboarding and ongoing releases',
      'Clean TypeScript/React interfaces designed for clarity across desktop and mobile',
      'Disciplined database schemas and structured release pipelines',
    ],
    deliverables: [
      'Product architecture & technical specification',
      'Design system & responsive web application',
      'Multi-business data structure & access controls',
      'Production deployment & maintainability documentation',
    ],
    relevantExperience:
      'Proven firsthand through building and operating Kibroo across five commercial businesses, alongside active multi-tenant healthcare SaaS development (Clinic Management System and Eye Clinic Management System — proprietary products currently in development, with no existing healthcare customers claimed).',
    iconName: 'layers',
  },
  {
    number: '03',
    slug: 'e-commerce-solutions',
    title: 'E-commerce Solutions',
    tagline: 'High-trust online storefronts and specialised purchasing workflows.',
    summary:
      'Structured e-commerce platforms engineered for clear product discovery, inventory alignment, and custom commercial flows such as financing or asset acquisition.',
    challenges: [
      'Generic store templates that fail to handle technical catalogues or specialised buying rules',
      'Disconnected online storefronts that fall out of sync with physical branch stock',
      'Low buyer confidence caused by slow, cluttered, or poorly structured checkout experiences',
    ],
    solutions: [
      'Fast, well-organised storefronts with clear specification displays and category filtering',
      'Custom purchasing workflows including asset-acquisition and quotation pathways',
      'Optional alignment with backend inventory, pricing tiers, and fulfilment records',
    ],
    deliverables: [
      'Responsive e-commerce storefront & catalogue UX',
      'Custom checkout, enquiry, or asset-acquisition workflow',
      'Product management structure & SEO-ready pages',
      'Cross-device testing & production launch',
    ],
    relevantExperience:
      'Demonstrated through Zeller Resources (completed electronics e-commerce platform featuring a FirstBank-related asset acquisition workflow; FirstBank API integration remains pending) and Kibroo’s integrated storefront capability.',
    iconName: 'shopping-bag',
  },
  {
    number: '04',
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    tagline: 'Tailored software engineered around your exact operational requirements.',
    summary:
      'When off-the-shelf software forces teams into awkward workarounds, Obimiz engineers bespoke applications shaped around your business processes, approvals, and reporting needs.',
    challenges: [
      'Paying for bloated software that still misses critical business-specific rules',
      'Manual handoffs between departments causing delays and data entry errors',
      'Legacy internal processes that limit expansion into new branches or service lines',
    ],
    solutions: [
      'Discovery-led engineering tailored strictly to verified operational requirements',
      'Clean full-stack applications with strong data validation and role clarity',
      'Modular design that supports phased feature expansion without rewrites',
    ],
    deliverables: [
      'Requirements & workflow mapping specification',
      'Custom web application & structured database schema',
      'Automated validation, QA checks & user guides',
      'Production deployment & handover support',
    ],
    relevantExperience:
      'Reflected across Obimiz’s custom operational engineering for Kibroo modules (including newly implemented payroll and staff wallet management), Zeller Resources Enterprises’ specialised acquisition workflow, Image Grant Technology’s quotation platform, and active healthcare software engineering.',
    iconName: 'code-2',
  },
  {
    number: '05',
    slug: 'web-mobile-application-development',
    title: 'Web & Mobile Application Development',
    tagline: 'Fast, responsive digital platforms built for modern desktop and mobile use.',
    summary:
      'Corporate websites, commercial product showcases, web portals, and mobile applications designed for speed, accessibility, and dependable everyday usage.',
    challenges: [
      'Outdated or slow company websites that undermine credibility with B2B buyers',
      'Interfaces that break on mobile screens or make requesting quotations difficult',
      'Poor technical foundations that hurt accessibility and search engine discoverability',
    ],
    solutions: [
      'Modern responsive web and mobile interfaces built on structured component systems',
      'Clear product showcases, case study layouts, and high-clarity enquiry paths',
      'Performance-optimised static and dynamic builds engineered for WCAG-aligned usability',
    ],
    deliverables: [
      'Responsive UI/UX design & reusable component library',
      'SEO-friendly, accessible web or mobile application',
      'Product display, portfolio & enquiry workflows',
      'Cross-browser & cross-device QA verification',
    ],
    relevantExperience:
      'Demonstrated through Image Grant Technology (completed LED screen and digital bell solutions platform with product displays, project showcases, and quotation requests) and Obimiz’s responsive web platforms.',
    iconName: 'smartphone',
  },
  {
    number: '06',
    slug: 'business-automation-api-integration',
    title: 'Business Automation & API Integration',
    tagline: 'Connect tools, eliminate manual re-entry, and streamline workflows.',
    summary:
      'Automation systems and third-party API integrations that connect storefronts, inventory records, financial partners, and operational processes cleanly.',
    challenges: [
      'Staff re-entering the same order, inventory, or customer information across disconnected tools',
      'Delays and inconsistencies when connecting commercial apps with external partner APIs',
      'Lack of clean boundaries when external integrations are staged or pending partner approval',
    ],
    solutions: [
      'Structured workflow automation reducing repetitive manual reconciliation',
      'Clean API integration layers with clear error handling and contract boundaries',
      'Decoupled workflow design allowing platforms to launch cleanly while external API credentials are finalised',
    ],
    deliverables: [
      'Integration architecture & API contract specification',
      'Automated data sync or partner workflow implementation',
      'Validation, fallback states & operational logging',
      'Technical integration documentation',
    ],
    relevantExperience:
      'Applied in Kibroo’s interconnected operational modules and Zeller Resources’ FirstBank-related asset acquisition workflow architecture (engineered ready for pending FirstBank API integration).',
    iconName: 'workflow',
  },
  {
    number: '07',
    slug: 'software-maintenance-support',
    title: 'Software Maintenance & Support',
    tagline: 'Keep critical business software dependable, secure, and up to date.',
    summary:
      'Structured post-launch maintenance covering dependency updates, bug resolution, UI refinements, performance checks, and incremental feature enhancements.',
    challenges: [
      'Software platforms degrading after launch due to neglected updates or unresolved issues',
      'Operational interruptions when small workflow changes have no engineering owner',
      'Accumulating technical debt as business operations expand',
    ],
    solutions: [
      'Disciplined codebase maintenance, dependency hygiene, and security patch tracking',
      'Structured issue triage, bug fixes, and incremental workflow improvements',
      'Ongoing performance, responsiveness, and deployment health reviews',
    ],
    deliverables: [
      'Scheduled maintenance & dependency updates',
      'Bug resolution & stability enhancements',
      'Incremental feature iterations aligned to business growth',
      'Clear release notes & status reporting',
    ],
    relevantExperience:
      'Grounded in ongoing engineering stewardship of Kibroo across active customer businesses and structured post-delivery readiness for completed client platforms.',
    iconName: 'wrench',
  },
  {
    number: '08',
    slug: 'technology-consulting',
    title: 'Technology Consulting',
    tagline: 'Clear architectural guidance before committing engineering budgets.',
    summary:
      'Practical technical advisory helping founders and business leaders scope software initiatives, choose sustainable architectures, and plan realistic phased delivery.',
    challenges: [
      'Uncertainty over whether to adopt existing SaaS, extend current tools, or build custom software',
      'Unclear project scopes leading to budget overruns and missed business priorities',
      'Architectural bottlenecks blocking multi-branch scale or external integrations',
    ],
    solutions: [
      'Objective workflow audits and build-vs-adopt assessments',
      'Phased product roadmaps prioritising high-impact commercial capabilities first',
      'Architecture, database, and integration planning grounded in production experience',
    ],
    deliverables: [
      'Technical discovery & system assessment report',
      'Phased implementation roadmap & scope definition',
      'Architecture & integration recommendations',
      'Practical handover plan for engineering execution',
    ],
    relevantExperience:
      'Informed by real-world commercial software delivery across multi-branch business systems, e-commerce workflows, and technical product platforms.',
    iconName: 'compass',
  },
];

export const SECTOR_EXPERIENCE: readonly SectorExperienceItem[] = [
  {
    slug: 'retail',
    name: 'Retail',
    focus: 'Multi-branch sales, daily trading controls, staff permissions, and customer pricing.',
    workflows: ['Point-of-sale & counter sales', 'Trading-day controls', 'Multi-branch reporting'],
    iconName: 'store',
  },
  {
    slug: 'supermarkets',
    name: 'Supermarkets',
    focus: 'High-SKU stock movement, regular stock taking, supplier restocking, and fast checkout.',
    workflows: ['High-volume SKU tracking', 'Scheduled stock taking', 'Supplier replenishment'],
    iconName: 'shopping-cart',
  },
  {
    slug: 'cosmetics',
    name: 'Cosmetics',
    focus:
      'Variant-rich catalogues, tiered retail/wholesale pricing, and connected online storefronts.',
    workflows: ['Product variants & pricing tiers', 'Inventory visibility', 'Storefront commerce'],
    iconName: 'sparkles',
  },
  {
    slug: 'security-surveillance',
    name: 'Security & Surveillance',
    focus: 'Equipment sales, technical quotations, installation job costing, and hardware stock.',
    workflows: ['Project & job costing', 'Technical product displays', 'Quotation requests'],
    iconName: 'shield-check',
  },
  {
    slug: 'electronics',
    name: 'Electronics',
    focus:
      'Specification-driven catalogues, e-commerce storefronts, and asset-acquisition workflows.',
    workflows: [
      'Electronics e-commerce',
      'Asset-acquisition flows',
      'Serial & stock accountability',
    ],
    iconName: 'cpu',
  },
  {
    slug: 'hospitality',
    name: 'Hospitality',
    focus:
      'Structured inventory control, supplier procurement, daily reconciliation, and staff access.',
    workflows: ['Daily trading controls', 'Stock & supplier oversight', 'Role-based staff access'],
    iconName: 'concierge-bell',
  },
  {
    slug: 'wholesale',
    name: 'Wholesale',
    focus:
      'Bulk order pricing levels, credit/account visibility, supplier records, and margin tracking.',
    workflows: ['Multi-tier price levels', 'Bulk inventory management', 'Integrated accounting'],
    iconName: 'boxes',
  },
  {
    slug: 'distribution',
    name: 'Distribution',
    focus:
      'Warehouse-to-branch stock coordination, replenishment control, and multi-location visibility.',
    workflows: ['Warehouse stock control', 'Multi-branch transfers', 'Operational audit trails'],
    iconName: 'truck',
  },
];

export const ENGAGEMENT_APPROACH: readonly EngagementModel[] = [
  {
    title: 'Discovery & Scope Clarity',
    description:
      'Every project begins with a focused review of your operational workflows, priorities, and external dependencies before development starts.',
    bestFor: 'Aligning business goals, deliverables, and realistic timelines upfront.',
  },
  {
    title: 'Phased, Verifiable Delivery',
    description:
      'Work is organised into structured modules so you can inspect working interfaces, validate real workflows, and approve milestones progressively.',
    bestFor: 'Custom software, SaaS products, and multi-module commercial platforms.',
  },
  {
    title: 'Direct Founder-Led Oversight',
    description:
      'Clients work directly with experienced engineering leadership — avoiding layers of miscommunication between business requirements and implementation.',
    bestFor: 'Organisations seeking accountable technical execution and clear decisions.',
  },
  {
    title: 'Honest Launch & Continuity',
    description:
      'We communicate completed scope and pending external dependencies candidly, and remain available for structured post-launch maintenance.',
    bestFor: 'Long-term operational software and evolving digital platforms.',
  },
];

export const SERVICES_CTA = {
  eyebrow: 'Start a Project',
  title: 'Have a software or business technology initiative in mind?',
  description:
    'Share your operational goals, required platform, or Kibroo interest and let us outline a practical path forward.',
  primaryAction: {
    label: 'Start a Project Enquiry',
    href: '/contact/',
  },
  secondaryAction: {
    label: 'View Featured Work',
    href: '/projects/',
  },
} as const;
