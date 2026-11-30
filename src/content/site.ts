import type { NavigationItem } from '@/types/content';

export const SITE_METADATA = {
  name: 'Obimiz',
  title: 'Obimiz — We Build Software That Moves Businesses Forward',
  titleTemplate: '%s | Obimiz',
  description:
    'Building Software. Transforming Businesses. Obimiz is a software development and business technology solutions company delivering custom software, SaaS platforms, e-commerce, websites, mobile applications, and business automation.',
  locale: 'en_US',
} as const;

export const PRIMARY_NAVIGATION: readonly NavigationItem[] = [
  { label: 'Home', href: '/', description: 'Company overview and flagship solutions' },
  { label: 'About', href: '/about/', description: 'Our company, focus, and engineering ethos' },
  {
    label: 'Services',
    href: '/services/',
    description: 'Software and business technology solutions',
  },
  {
    label: 'Our Work',
    href: '/projects/',
    description: 'Products, client projects, and implementations',
  },
  { label: 'Contact', href: '/contact/', description: 'Start a project enquiry with Obimiz' },
];

export const HEADER_CTA = {
  label: 'Start a Project',
  href: '/contact/',
} as const;

export const FOOTER_SOLUTIONS: readonly NavigationItem[] = [
  { label: 'Custom Software Development', href: '/services/#custom-software-development' },
  { label: 'SaaS Development', href: '/services/#saas-development' },
  { label: 'Website Development', href: '/services/#website-development' },
  { label: 'E-Commerce Solutions', href: '/services/#e-commerce-solutions' },
  { label: 'Business Automation', href: '/services/#business-automation' },
  { label: 'Kibroo Platform', href: '/projects/kibroo/' },
];
