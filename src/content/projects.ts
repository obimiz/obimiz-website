import type { FeaturedProject, KibrooModule } from '@/types/content';

export const FEATURED_PROJECTS: readonly FeaturedProject[] = [
  {
    slug: 'kibroo',
    name: 'Kibroo',
    category: 'Flagship Business Management SaaS',
    status: 'Active Deployment',
    statusTone: 'success',
    summary:
      'Integrated multi-branch business management SaaS built by Obimiz to unify retail operations, inventory, accounting, online storefronts, suppliers, stock taking, project and job costing, price levels, trading-day controls, and staff access.',
    highlights: [
      'Retail, inventory & stock taking across branches',
      'Integrated accounting, suppliers & job costing',
      'Online storefront, price levels & trading-day controls',
    ],
    technicalNote:
      'Deployed across five onboarded businesses operating in Lagos, Abuja, and Onitsha.',
    imagePath: undefined,
    imageAlt: 'Kibroo business management SaaS interface preview',
    featured: true,
  },
  {
    slug: 'zeller-resources',
    name: 'Zeller Resources',
    category: 'Electronics E-Commerce Platform',
    status: 'Completed · API Pending',
    statusTone: 'warning',
    summary:
      'Completed electronics e-commerce platform engineered with structured product catalogues and a FirstBank-related asset acquisition workflow tailored for electronics buyers.',
    highlights: [
      'Full electronics catalogue & e-commerce storefront',
      'FirstBank-related asset acquisition workflow',
      'Structured customer checkout & product discovery',
    ],
    technicalNote: 'Platform development is complete; FirstBank API integration remains pending.',
    imagePath: undefined,
    imageAlt: 'Zeller Resources electronics e-commerce platform preview',
    featured: true,
  },
  {
    slug: 'image-grant-technology',
    name: 'Image Grant Technology',
    category: 'Commercial Technology Platform',
    status: 'Completed',
    statusTone: 'default',
    summary:
      'Completed LED screen and digital bell solutions platform presenting technical product displays, completed installation showcases, and structured client quotation requests.',
    highlights: [
      'LED screen & digital bell product displays',
      'Structured project installation showcases',
      'Direct quotation request experience for buyers',
    ],
    technicalNote: 'Delivered and completed for commercial product presentation and lead capture.',
    imagePath: undefined,
    imageAlt: 'Image Grant Technology LED screen and digital bell solutions platform preview',
    featured: true,
  },
];

export const KIBROO_MODULES: readonly KibrooModule[] = [
  {
    name: 'Retail Operations',
    description:
      'Streamlined point-of-sale and counter workflows built for multi-branch retail teams.',
    iconName: 'store',
  },
  {
    name: 'Inventory Management',
    description:
      'Real-time visibility across branch stock levels, warehouse holdings, and movements.',
    iconName: 'boxes',
  },
  {
    name: 'Accounting',
    description:
      'Integrated financial tracking aligned directly with day-to-day commercial activity.',
    iconName: 'calculator',
  },
  {
    name: 'Online Storefront',
    description:
      'Customer-facing commerce connected to live product catalogues and stock controls.',
    iconName: 'globe',
  },
  {
    name: 'Suppliers',
    description: 'Structured vendor records, procurement tracking, and replenishment visibility.',
    iconName: 'truck',
  },
  {
    name: 'Stock Taking',
    description:
      'Auditable stock verification workflows to reconcile physical counts with system records.',
    iconName: 'clipboard-check',
  },
  {
    name: 'Project & Job Costing',
    description:
      'Track materials, expenses, and margin performance across client jobs and projects.',
    iconName: 'briefcase',
  },
  {
    name: 'Price Levels',
    description:
      'Flexible pricing tiers for retail, wholesale, and customer-specific commercial terms.',
    iconName: 'tags',
  },
  {
    name: 'Trading-Day Controls',
    description: 'Disciplined daily opening, closing, and reconciliation controls across branches.',
    iconName: 'calendar-clock',
  },
  {
    name: 'Staff Access',
    description:
      'Role-based permissions governing what each staff member can view, process, or approve.',
    iconName: 'shield-check',
  },
];
