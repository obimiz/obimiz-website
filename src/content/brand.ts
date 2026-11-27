import type { BrandIdentity, ServiceOffering } from '@/types/content';

export const OBIMIZ_BRAND: BrandIdentity = {
  name: 'Obimiz',
  legalName: 'Obimiz',
  headline: 'We Build Software That Moves Businesses Forward.',
  tagline: 'Building Software. Transforming Businesses.',
  summary:
    'Obimiz is a software development and business technology solutions company building custom software, SaaS platforms, websites, mobile applications, e-commerce systems, and business automation tailored for real operational growth.',
  operatingLocations: ['Lagos', 'Abuja', 'Onitsha'],
  approvedLogoPath: undefined,
  coreOfferings: [
    'Custom Software',
    'SaaS Platforms',
    'Websites',
    'Mobile Applications',
    'E-Commerce',
    'Business Automation',
  ],
};

export const CORE_OFFERING_PILLARS: readonly ServiceOffering[] = [
  {
    slug: 'custom-software',
    title: 'Custom Software',
    shortDescription:
      'Purpose-built business applications engineered around your exact operational rules, approvals, and reporting structures.',
    outcome: 'Operational alignment without off-the-shelf workarounds',
    iconName: 'code-2',
  },
  {
    slug: 'saas-platforms',
    title: 'SaaS Platforms',
    shortDescription:
      'Multi-branch, cloud-ready software products architected for reliability, role-based access, and multi-location scalability.',
    outcome: 'Built from firsthand experience shipping Kibroo',
    iconName: 'layers',
  },
  {
    slug: 'websites',
    title: 'Websites & Digital Platforms',
    shortDescription:
      'Fast, authoritative corporate websites and product showcases engineered for clarity, quotation capture, and search visibility.',
    outcome: 'Credible digital presence that supports sales',
    iconName: 'globe',
  },
  {
    slug: 'mobile-applications',
    title: 'Mobile Applications',
    shortDescription:
      'Dependable mobile software designed for field teams, store staff, and customers who need reliable access anywhere.',
    outcome: 'Responsive workflows across devices',
    iconName: 'smartphone',
  },
  {
    slug: 'e-commerce',
    title: 'E-Commerce Systems',
    shortDescription:
      'Structured online storefronts, catalogue management, and specialised purchasing or asset-acquisition workflows.',
    outcome: 'Conversion-focused buying journeys',
    iconName: 'shopping-bag',
  },
  {
    slug: 'business-automation',
    title: 'Business Automation',
    shortDescription:
      'Connected digital tools that eliminate repetitive manual tasks across inventory, pricing, quotations, and daily controls.',
    outcome: 'Faster execution with fewer operational errors',
    iconName: 'workflow',
  },
];
