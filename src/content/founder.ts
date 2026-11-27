import type { FounderProfile } from '@/types/content';

export const FOUNDER_PROFILE: FounderProfile = {
  name: 'Titus Mbanu',
  initials: 'TM',
  role: 'Founder & Principal Software Engineer',
  companyRole: 'Founder of Obimiz',
  headline:
    'Building structured SaaS products and business software engineered for real operations.',
  shortBio:
    'Titus Mbanu is the founder of Obimiz, leading software architecture, full-stack product engineering, and client technology delivery across business management SaaS, e-commerce, and commercial web platforms.',
  fullBio: [
    'Titus Mbanu founded Obimiz to deliver practical, well-engineered software for businesses navigating complex day-to-day operations. Working closely with commercial teams, he bridges business workflow analysis with hands-on full-stack software engineering.',
    'His work spans multi-branch SaaS architecture, relational database design, commercial web and e-commerce platforms, API integrations, and production deployment — demonstrated through Kibroo, Zeller Resources, and Image Grant Technology.',
    'While Obimiz operates as the primary commercial software company and delivery brand, Titus provides direct technical leadership and architectural oversight across client projects and flagship product development.',
  ],
  photoPath: undefined,
  photoAlt: 'Titus Mbanu, Founder of Obimiz',
  resumePath: undefined,
  portfolioPath: '/titus-mbanu/',
  links: {
    githubUrl: undefined,
    linkedinUrl: undefined,
    email: undefined,
  },
  coreCapabilities: [
    'SaaS Architecture',
    'Full-Stack Development',
    'Database Design',
    'API & Workflow Integrations',
    'Production Deployment',
    'Business Systems Engineering',
  ],
  skillGroups: [
    {
      category: 'SaaS Architecture',
      description:
        'Structuring multi-tenant and multi-branch business software with clear domain boundaries, role-based access, and operational controls.',
      skills: [
        'Multi-branch & warehouse domain modelling',
        'Role-based access & staff permission design',
        'Trading-day & operational audit controls',
        'Modular product architecture',
      ],
      iconName: 'layers',
    },
    {
      category: 'Full-Stack Development',
      description:
        'End-to-end engineering of responsive user interfaces, structured application logic, and maintainable frontend/backend codebases.',
      skills: [
        'TypeScript, React & Next.js App Router',
        'Responsive UI engineering & design systems',
        'Structured server & business logic layers',
        'E-commerce & quotation platform workflows',
      ],
      iconName: 'code-2',
    },
    {
      category: 'Database Design',
      description:
        'Designing dependable schemas for inventory movements, accounting records, price levels, stock taking, and job costing.',
      skills: [
        'Relational schema & data integrity design',
        'Inventory, supplier & stock-taking records',
        'Multi-tier pricing & costing structures',
        'Query clarity & reporting readiness',
      ],
      iconName: 'database',
    },
    {
      category: 'Integrations & Workflows',
      description:
        'Planning and implementing external service integrations, asset-acquisition workflows, and connected business automation.',
      skills: [
        'REST API integration architecture',
        'E-commerce & asset-acquisition flows',
        'Storefront-to-inventory synchronisation',
        'Quotation & enquiry workflow design',
      ],
      iconName: 'plug',
    },
    {
      category: 'Deployment & Reliability',
      description:
        'Shipping dependable production builds with clean configuration, validation pipelines, and long-term maintainability.',
      skills: [
        'Static & cloud web deployment workflows',
        'Build validation, linting & strict type-checking',
        'Performance & cross-device responsiveness',
        'Structured handover & ongoing maintenance',
      ],
      iconName: 'server',
    },
  ],
  experienceTracks: [
    {
      title: 'Founder & Lead Software Architect — Obimiz',
      context: 'Commercial Software Studio & Product Leadership',
      summary:
        'Directing product architecture, software engineering standards, and client solution delivery across Obimiz engagements.',
      focusPoints: [
        'Architected and led development of Kibroo, Obimiz’s integrated multi-branch business management SaaS.',
        'Delivered completed client web and e-commerce platforms for Zeller Resources and Image Grant Technology.',
        'Oversees technical discovery, system design, engineering quality, and deployment across customer projects.',
      ],
    },
    {
      title: 'Multi-Branch Business Systems Implementation',
      context: 'Operational Deployment Across Lagos, Abuja & Onitsha',
      summary:
        'Translating complex retail, inventory, accounting, and branch-control requirements into usable production software.',
      focusPoints: [
        'Supported onboarding of five businesses through Kibroo spanning at least nine documented branches and one confirmed warehouse.',
        'Designed workflows supporting 40+ reported staff and users across customer businesses (distinct from verified active individual software accounts).',
        'Focused on practical controls including stock taking, supplier records, price levels, job costing, and trading-day discipline.',
      ],
    },
  ],
  selectedProjects: [
    {
      slug: 'kibroo',
      name: 'Kibroo',
      category: 'Flagship Multi-Branch Business Management SaaS',
      status: 'Active Deployment',
      statusTone: 'success',
      engineeringFocus:
        'Product architecture, core system design, and ongoing full-stack engineering of an integrated business management SaaS.',
      technicalScope: [
        'Retail operations, inventory, stock taking & supplier management',
        'Integrated accounting, project & job costing, and multi-tier price levels',
        'Connected online storefront, trading-day controls & staff access permissions',
      ],
      note: 'Five businesses onboarded across Lagos, Abuja, and Onitsha (9+ documented branches, 1 confirmed warehouse).',
    },
    {
      slug: 'zeller-resources',
      name: 'Zeller Resources',
      category: 'Electronics E-Commerce Platform',
      status: 'Completed · API Pending',
      statusTone: 'warning',
      engineeringFocus:
        'Full-stack architecture and implementation of an electronics e-commerce platform incorporating a FirstBank-related asset acquisition workflow.',
      technicalScope: [
        'Electronics product catalogue, browsing & storefront experience',
        'FirstBank-related asset acquisition application and checkout workflow',
        'Structured architecture prepared for external banking API integration',
      ],
      note: 'Platform development is completed; FirstBank API integration remains pending.',
    },
    {
      slug: 'image-grant-technology',
      name: 'Image Grant Technology',
      category: 'LED Screen & Digital Bell Solutions Platform',
      status: 'Completed',
      statusTone: 'default',
      engineeringFocus:
        'Design and engineering of a commercial technology showcase platform tailored for LED screen and digital bell buyers.',
      technicalScope: [
        'Structured LED screen and digital bell product displays',
        'Completed project installation showcase layouts',
        'Quotation request workflow supporting commercial buyer enquiries',
      ],
      note: 'Completed platform supporting product presentation and client quotation requests.',
    },
  ],
};
