import type { BrandIdentity, ServiceOffering } from '@/types/content';

export const OBIMIZ_BRAND: BrandIdentity = {
  name: 'Obimiz',
  legalName: 'Obimiz',
  headline: 'Software Built for Business Growth.',
  tagline: 'Building Software. Transforming Businesses.',
  summary:
    'Obimiz builds custom business applications, SaaS platforms, websites, mobile applications, e-commerce systems, and business automation designed for real commercial operations.',
  location: 'Lagos, Nigeria',
  operatingLocations: ['Lagos', 'Abuja', 'Onitsha'],
  approvedLogoPath: '/brand/obimiz-logo.png',
  approvedInverseLogoPath: '/brand/obimiz-logo-light.png',
  coreOfferings: [
    'Custom Software Development',
    'SaaS Development',
    'Website Development',
    'Mobile Applications',
    'E-Commerce Solutions',
    'Business Automation',
  ],
};

export const CORE_OFFERING_PILLARS: readonly ServiceOffering[] = [
  {
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    shortDescription:
      'Business applications built around your exact operations, approvals, inventory, and reporting needs.',
    outcome: 'Software shaped around how your team actually works',
    iconName: 'code-2',
  },
  {
    slug: 'saas-development',
    title: 'SaaS Development',
    shortDescription:
      'Multi-tenant cloud software designed for reliability, role-based access, and multi-branch growth.',
    outcome: 'Grounded in building and operating Kibroo',
    iconName: 'layers',
  },
  {
    slug: 'website-development',
    title: 'Website Development',
    shortDescription:
      'Fast, clear corporate websites and product showcases built to build trust and convert enquiries.',
    outcome: 'Credible digital presence across every device',
    iconName: 'globe',
  },
  {
    slug: 'mobile-applications',
    title: 'Mobile Applications',
    shortDescription:
      'Dependable mobile apps for store staff, field operations, and customers on the move.',
    outcome: 'Smooth workflows wherever your team operates',
    iconName: 'smartphone',
  },
  {
    slug: 'e-commerce-solutions',
    title: 'E-Commerce Solutions',
    shortDescription:
      'Online storefronts, structured product catalogues, and specialised checkout or financing workflows.',
    outcome: 'Clear, reliable online buying experiences',
    iconName: 'shopping-bag',
  },
  {
    slug: 'business-automation',
    title: 'Business Automation',
    shortDescription:
      'Connected tools and API integrations that remove repetitive manual entry across departments.',
    outcome: 'Faster daily execution with fewer errors',
    iconName: 'workflow',
  },
];
