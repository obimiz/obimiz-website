import type { FounderProfile } from '@/types/content';
import { CONTACT_CONFIG } from './contact';

export const FOUNDER_PROFILE: FounderProfile = {
  name: 'Titus Obinna Mbanu',
  initials: 'TOM',
  role: 'Founder & Software Engineer, Obimiz',
  companyRole: 'Founder of Obimiz',
  experienceSummary: '4 years in software development and engineering',
  education: {
    degree: 'B.Sc. in Communication Technology',
    institution: 'National Open University of Nigeria',
  },
  certification: {
    title: 'Certificate in Software Engineering',
    issuer: 'ALX Africa',
  },
  headline:
    'Building structured SaaS products and business software engineered for real operations.',
  shortBio:
    'Titus Obinna Mbanu is the Founder & Software Engineer at Obimiz with 4 years of experience in software development and engineering — leading software architecture, full-stack product engineering, and client technology delivery across business management SaaS, e-commerce, commercial web platforms, and emerging healthcare software.',
  fullBio: [
    'Titus Obinna Mbanu brings 4 years of hands-on experience in software development and engineering. He holds a B.Sc. in Communication Technology from the National Open University of Nigeria and a Certificate in Software Engineering from ALX Africa.',
    'He founded Obimiz to deliver practical, well-engineered software for businesses navigating complex day-to-day operations. His work spans multi-tenant SaaS architecture, relational database design, e-commerce platforms, third-party integrations, and production deployment — demonstrated through Kibroo, Zeller Resources Enterprises, and Image Grant Technology, alongside proprietary healthcare software products currently in active development.',
    'While Obimiz operates as the primary commercial software company and delivery brand, Titus Obinna Mbanu provides direct technical leadership and architectural oversight across client engagements and proprietary product development.',
  ],
  photoPath: '/founder/titus-obinna-mbanu.jpg',
  photoAlt: 'Titus Obinna Mbanu — Founder & Software Engineer, Obimiz',
  // Set to '/founder/titus-obinna-mbanu-resume.pdf' once the approved PDF file is placed in public/founder/
  resumePath: undefined,
  expectedResumePath: '/founder/titus-obinna-mbanu-resume.pdf',
  resumeDownloadFilename: 'Titus_Obinna_Mbanu_Resume.pdf',
  portfolioPath: '/titus-obinna-mbanu/',
  links: {
    githubUrl: CONTACT_CONFIG.githubUrl,
    linkedinUrl: CONTACT_CONFIG.linkedinUrl,
    email: CONTACT_CONFIG.email,
  },
  coreCapabilities: [
    'SaaS Architecture',
    'Full-Stack Development',
    'Database Design',
    'API & Workflow Integrations',
    'Production Deployment',
    'Business & Healthcare Systems',
  ],
  skillGroups: [
    {
      category: 'SaaS Architecture',
      description:
        'Structuring multi-tenant and multi-branch business software with clear domain boundaries, role-based access, and expanding ERP-style operational controls.',
      skills: [
        'Multi-tenant & multi-branch domain modelling',
        'Roles, permissions & staff access control design',
        'Trading-day, credit, payroll & operational workflows',
        'Modular product architecture built for expansion',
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
        'Business, e-commerce & clinical workflow modules',
        'Quotation & structured commercial platforms',
      ],
      iconName: 'code-2',
    },
    {
      category: 'Database Design',
      description:
        'Designing dependable schemas for inventory movements, accounting records, price levels, stock taking, payroll, staff wallets, and clinical records.',
      skills: [
        'Relational schema & data integrity design',
        'Inventory, supplier, debtor & expense records',
        'Multi-tier pricing, costing & analytics structures',
        'Patient, appointment & prescription data modelling',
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
      title: 'Founder & Software Engineer — Obimiz',
      context: '4 Years in Software Development & Engineering',
      summary:
        'Directing product architecture, software engineering standards, and client solution delivery across Obimiz commercial and proprietary engagements.',
      focusPoints: [
        'Architected and leads ongoing development of Kibroo (kibroo.com / app.kibroo.com), Obimiz’s live multi-tenant business management and operations platform with expanding ERP-style capabilities.',
        'Delivered completed client platforms for Zeller Resources Enterprises and Image Grant Technology (imagegranttech.com).',
        'Leading active internal R&D on proprietary healthcare applications (Eye Clinic Management System and Clinic Management System).',
      ],
    },
    {
      title: 'Multi-Branch Business Systems Implementation',
      context: 'Operational Deployment Across Lagos, Abuja & Onitsha',
      summary:
        'Translating complex retail, inventory, accounting, and branch-control requirements into usable production software.',
      focusPoints: [
        'Supported onboarding of five businesses through Kibroo spanning at least nine documented branches and one confirmed warehouse.',
        'Designed workflows supporting 40+ reported staff and users across customer businesses (not represented as verified active individual software accounts).',
        'Expanded platform controls to include credit/debtor tracking, expense management, reporting/analytics, payroll management, and staff wallet management.',
      ],
    },
  ],
  selectedProjects: [
    {
      slug: 'kibroo',
      name: 'Kibroo',
      category: 'Live Proprietary Commercial SaaS',
      status: 'Live & Operational',
      statusTone: 'success',
      engineeringFocus:
        'Product architecture and ongoing full-stack engineering of an integrated business management and operations platform with expanding ERP-style capabilities.',
      technicalScope: [
        'POS, sales, inventory, accounting, storefront, suppliers, stock taking & job costing',
        'Credit & debtor management, expense management, reporting & analytics, roles & permissions',
        'Branch & warehouse controls, trading-day controls, plus newly implemented payroll & staff wallet management',
      ],
      liveUrl: 'https://kibroo.com',
      appUrl: 'https://app.kibroo.com',
      note: 'Five businesses onboarded across Lagos, Abuja, and Onitsha (9+ documented branches, 1 confirmed warehouse). Proprietary source code.',
    },
    {
      slug: 'zeller-resources',
      name: 'Zeller Resources Enterprises',
      category: 'Client Project — Electronics E-commerce',
      status: 'Development Completed',
      statusTone: 'warning',
      engineeringFocus:
        'Full-stack architecture and implementation of an electronics e-commerce platform incorporating a FirstBank-related asset acquisition workflow.',
      technicalScope: [
        'Electronics product catalogue, technical specifications & storefront experience',
        'FirstBank-related asset acquisition application and checkout workflow',
        'Administrative & order management architecture prepared for external API integration',
      ],
      liveUrl: 'https://zeller-resources-electronics-commerce.onrender.com/',
      note: 'Website development completed; FirstBank API integration remains pending. Does not imply a direct partnership between Obimiz and FirstBank.',
    },
    {
      slug: 'image-grant-technology',
      name: 'Image Grant Technology',
      category: 'Client Project — LED Screen & Digital Bell Solutions',
      status: 'Completed & Live',
      statusTone: 'default',
      engineeringFocus:
        'Design and engineering of a commercial technology platform tailored for LED screen and digital bell product sales, installation showcases, and quotations.',
      technicalScope: [
        'Structured LED screen and digital bell product displays',
        'Completed project installation showcase layouts and galleries',
        'Quotation request workflow supporting commercial buyer enquiries',
      ],
      liveUrl: 'https://imagegranttech.com/',
      note: 'Completed and live at imagegranttech.com.',
    },
  ],
};
