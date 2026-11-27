import type { BrandIdentity, ServiceOffering } from '@/types/content';

export const OBIMIZ_BRAND: BrandIdentity = {
  name: 'Obimiz',
  legalName: 'Obimiz',
  tagline: 'Engineered software built for clarity, scale, and reliability.',
  summary:
    'Obimiz is a software engineering company delivering custom software, SaaS platforms, websites, mobile applications, e-commerce systems, and business automation solutions.',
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
      'Tailored web and internal applications engineered around real operational workflows.',
    iconName: 'code-2',
  },
  {
    slug: 'saas-platforms',
    title: 'SaaS Platforms',
    shortDescription:
      'Multi-tenant digital products designed for maintainability, speed, and growth.',
    iconName: 'layers',
  },
  {
    slug: 'websites',
    title: 'Websites',
    shortDescription:
      'High-clarity company websites built for performance, accessibility, and search visibility.',
    iconName: 'globe',
  },
  {
    slug: 'mobile-applications',
    title: 'Mobile Applications',
    shortDescription: 'Responsive mobile experiences crafted for dependable everyday usage.',
    iconName: 'smartphone',
  },
  {
    slug: 'e-commerce',
    title: 'E-Commerce',
    shortDescription: 'Structured storefronts and checkout flows focused on trust and conversion.',
    iconName: 'shopping-bag',
  },
  {
    slug: 'business-automation',
    title: 'Business Automation',
    shortDescription: 'Streamlined tools that reduce manual bottlenecks across teams and systems.',
    iconName: 'workflow',
  },
];
