import type { NavigationItem } from '@/types/content';

export const SITE_METADATA = {
  name: 'Obimiz',
  title: 'Obimiz — Software Engineering & Digital Product Studio',
  titleTemplate: '%s | Obimiz',
  description:
    'Obimiz builds custom software, SaaS platforms, websites, mobile applications, e-commerce systems, and business automation solutions.',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://obimiz.com',
  locale: 'en_US',
} as const;

export const PLANNED_NAVIGATION: readonly NavigationItem[] = [
  { label: 'Home', href: '/', description: 'Overview and capabilities', phase: 2 },
  { label: 'About', href: '/about/', description: 'Company mission and studio ethos', phase: 2 },
  {
    label: 'Services',
    href: '/services/',
    description: 'Engineering capabilities and delivery',
    phase: 3,
  },
  {
    label: 'Our Work',
    href: '/work/',
    description: 'Case studies and founder portfolio',
    phase: 4,
  },
  { label: 'Insights', href: '/insights/', description: 'Technical articles and notes', phase: 5 },
  { label: 'Contact', href: '/contact/', description: 'Project enquiries and channels', phase: 5 },
];
