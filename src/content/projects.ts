import type {
  FeaturedProject,
  KibrooCapabilityPillar,
  KibrooCustomerImplementation,
  KibrooModule,
  ProjectCaseStudy,
  ProjectCategory,
} from '@/types/content';

export const PORTFOLIO_HERO = {
  eyebrow: 'Our Work & Case Studies',
  title: 'Live proprietary platforms, completed client projects, and software in development.',
  description:
    'Explore Obimiz’s flagship business management platform (Kibroo), completed client platforms for Zeller Resources Enterprises and Image Grant Technology, five documented customer implementations, and proprietary healthcare products currently in active development.',
} as const;

export const PORTFOLIO_CATEGORIES: readonly {
  readonly id: 'all' | ProjectCategory;
  readonly label: string;
  readonly description: string;
}[] = [
  {
    id: 'all',
    label: 'All Work',
    description: 'All live products, client projects, in-development builds, and implementations',
  },
  {
    id: 'live-proprietary-products',
    label: 'Live Proprietary Products',
    description: 'Commercial software products built and operated by Obimiz',
  },
  {
    id: 'completed-client-projects',
    label: 'Completed Client Projects',
    description: 'Completed commercial platforms delivered for clients',
  },
  {
    id: 'products-in-development',
    label: 'Products in Development',
    description: 'Future Obimiz proprietary products under active engineering',
  },
  {
    id: 'business-implementations',
    label: 'Business Implementation Case Studies',
    description: 'Documented Kibroo customer deployments',
  },
];

export const FEATURED_PROJECTS: readonly FeaturedProject[] = [
  {
    slug: 'kibroo',
    name: 'Kibroo',
    category: 'Proprietary Commercial SaaS Product',
    status: 'Live & Operational',
    statusTone: 'success',
    summary:
      'Integrated Business Management and Operations Platform with expanding ERP-style capabilities — unifying POS, sales, inventory, accounting, storefront, suppliers, stock taking, job costing, credit & debtor tracking, expenses, analytics, roles, trading-day controls, and newly implemented payroll and staff wallet management.',
    highlights: [
      'POS, inventory, accounting, storefront, suppliers & stock taking',
      'Credit & debtor tracking, expense management, analytics & job costing',
      'Branch & warehouse controls, roles, payroll & staff wallet management',
    ],
    technicalNote:
      'Live at kibroo.com and app.kibroo.com. Five businesses onboarded across Lagos, Abuja, and Onitsha (9+ documented branches, 1 confirmed warehouse, 40+ reported staff and users).',
    liveUrl: 'https://kibroo.com',
    appUrl: 'https://app.kibroo.com',
    imagePath: '/Kibroo-landingpage.jpg',
    imageAlt:
      'Kibroo business management platform landing page showing workspace overview and operations modules',
    featured: true,
  },
  {
    slug: 'zeller-resources',
    name: 'Zeller Resources Enterprises',
    category: 'Client Project — Electronics E-commerce',
    status: 'Development Completed',
    statusTone: 'warning',
    summary:
      'Completed electronics e-commerce platform featuring structured product catalogues, technical specifications, commerce and order workflows, and a FirstBank-related asset acquisition financing workflow.',
    highlights: [
      'Electronics product catalogue, specifications & commerce flows',
      'FirstBank-related asset acquisition financing workflow',
      'Order & administrative management capabilities',
    ],
    technicalNote:
      'Development completed; FirstBank API integration remains pending. Does not imply a direct partnership between Obimiz and FirstBank.',
    liveUrl: 'https://zeller-resources-electronics-commerce.onrender.com/',
    imagePath: '/Zeller-resources.jpg',
    imageAlt:
      'Zeller Resources Enterprises electronics e-commerce storefront with featured products and FirstBank financing workflow',
    featured: true,
  },
  {
    slug: 'image-grant-technology',
    name: 'Image Grant Technology',
    category: 'Client Project — LED Screen & Digital Bell Solutions',
    status: 'Completed & Live',
    statusTone: 'default',
    summary:
      'Completed LED screen and digital bell solutions platform presenting product sales displays, project showcases and galleries, quotation requests, and specialised business application capabilities.',
    highlights: [
      'LED screen & digital bell product sales and displays',
      'Completed project showcases and media galleries',
      'Structured project quotation requests & specialised web workflows',
    ],
    technicalNote: 'Completed and live at imagegranttech.com.',
    liveUrl: 'https://imagegranttech.com/',
    imagePath: '/imagegranttech.jpg',
    imageAlt:
      'Image Grant Technology website showcasing LED screen and automatic digital bell solutions',
    featured: true,
  },
];

export const KIBROO_MODULES: readonly KibrooModule[] = [
  {
    name: 'POS & Sales Management',
    description:
      'Streamlined point-of-sale and counter sales workflows for retail and wholesale teams.',
    iconName: 'store',
  },
  {
    name: 'Inventory Management',
    description:
      'Real-time visibility across branch stock levels, warehouse holdings, and movements.',
    iconName: 'boxes',
  },
  {
    name: 'Integrated Accounting',
    description:
      'Financial tracking aligned directly with day-to-day commercial sales and operations.',
    iconName: 'calculator',
  },
  {
    name: 'Storefront & Digital Commerce',
    description:
      'Customer-facing commerce connected to structured product catalogues and stock controls.',
    iconName: 'globe',
  },
  {
    name: 'Suppliers & Procurement',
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
    name: 'Configured Price Levels',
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
    name: 'Staff Access Controls',
    description: 'Operational boundaries governing what staff can view, process, or approve.',
    iconName: 'shield-check',
  },
  {
    name: 'Branch & Warehouse Management',
    description: 'Coordinate multi-branch shelves and central warehouse stock holdings seamlessly.',
    iconName: 'building-2',
  },
  {
    name: 'Credit & Debtor Management',
    description:
      'Track customer credit sales, outstanding debtor balances, and settlement history.',
    iconName: 'credit-card',
  },
  {
    name: 'Expense Management',
    description:
      'Structured operational expenditure recording and categorisation across locations.',
    iconName: 'receipt',
  },
  {
    name: 'Reporting & Analytics',
    description:
      'Operational summaries covering sales performance, stock status, and daily trading.',
    iconName: 'bar-chart-3',
  },
  {
    name: 'Roles & Permissions',
    description:
      'Granular role definitions separating cashiers, storekeepers, managers, and owners.',
    iconName: 'user-cog',
  },
  {
    name: 'Payroll Management',
    description: 'Internal staff payroll tracking and structured salary cycle administration.',
    isNew: true,
    iconName: 'banknote',
  },
  {
    name: 'Staff Wallet Management',
    description:
      'Internal operational staff wallet and balance tracking within business workflows.',
    isNew: true,
    iconName: 'wallet',
  },
];

export const KIBROO_CAPABILITY_PILLARS: readonly KibrooCapabilityPillar[] = [
  {
    id: 'multi-tenant-architecture',
    title: 'Multi-Tenant SaaS Architecture',
    summary:
      'Engineered to onboard and isolate multiple distinct businesses while sharing a disciplined, maintainable core platform.',
    details: [
      'Clean tenant separation across customer businesses, branches, users, and configurations',
      'Modular capability structure aligned to retail, wholesale, hospitality, and technical businesses',
      'Expanding ERP-style operational coverage without sacrificing ease of adoption',
    ],
  },
  {
    id: 'pos-sales-inventory',
    title: 'POS, Sales & Inventory Management',
    summary:
      'Unifies counter sales, invoicing, and live stock tracking across every branch and storage location.',
    details: [
      'Structured point-of-sale and sales order recording across retail and wholesale desks',
      'Real-time inventory updates linked directly to completed sales and stock adjustments',
      'Visibility into stock availability across operating branches',
    ],
  },
  {
    id: 'integrated-accounting-expenses',
    title: 'Integrated Accounting, Credit, Debtors & Expenses',
    summary:
      'Connects everyday commercial transactions, customer credit balances, and operational expenses for clearer financial oversight.',
    details: [
      'Integrated accounting aligned directly with sales, procurement, and daily operations',
      'Credit and debtor management tracking balances, receivables, and repayments',
      'Structured expense management recording branch and company operating costs',
    ],
  },
  {
    id: 'storefront-digital-commerce',
    title: 'Storefront & Digital Commerce',
    summary:
      'Extends physical retail catalogues online without creating disconnected inventory silos.',
    details: [
      'Customer-facing digital storefront aligned to structured product catalogues',
      'Consistent pricing and product information across physical and online channels',
      'Support for businesses expanding from counter sales into digital ordering',
    ],
  },
  {
    id: 'suppliers-procurement-stock-taking',
    title: 'Suppliers, Procurement & Stock Taking',
    summary:
      'Brings structure to vendor purchasing, restocking, and routine physical inventory audits.',
    details: [
      'Centralised supplier records and procurement tracking',
      'Structured stock-taking workflows comparing physical counts against system records',
      'Variance visibility supporting loss prevention and replenishment planning',
    ],
  },
  {
    id: 'project-job-costing-pricing',
    title: 'Project & Job Costing + Configured Price Levels',
    summary:
      'Supports project-based expenditures alongside structured retail, wholesale, and trade pricing rules.',
    details: [
      'Project and job costing linking issued materials and project expenses cleanly',
      'Configured price levels preventing unauthorised counter discounting',
      'Consistent pricing enforcement across branches and staff roles',
    ],
  },
  {
    id: 'branch-warehouse-trading-day',
    title: 'Branch, Warehouse & Trading-Day Controls',
    summary:
      'Coordinates central warehouses and operating branches under disciplined daily trading controls.',
    details: [
      'Dedicated branch and warehouse separation for stock movements and holdings',
      'Trading-day opening, closing, and daily reconciliation controls across locations',
      'Proven across businesses operating up to six branches across Lagos, Abuja, and Onitsha',
    ],
  },
  {
    id: 'roles-permissions-analytics',
    title: 'Roles, Permissions, Staff Access & Analytics',
    summary:
      'Gives business owners structured operational reporting and traceable staff accountability.',
    details: [
      'Granular roles, permissions, and staff access controls per branch and duty',
      'Reporting and analytics across sales, inventory, expenses, and daily performance',
      'Clear audit trail supporting owner oversight across remote operating locations',
    ],
  },
  {
    id: 'payroll-management',
    title: 'Payroll Management',
    summary:
      'Newly implemented internal payroll workflows helping businesses structure staff compensation records alongside daily operations.',
    isNew: true,
    details: [
      'Centralised staff payroll records within the Kibroo operations workspace',
      'Structured salary cycle tracking aligned with internal expense oversight',
      'Designed as an internal business administration module (not a regulated banking service)',
    ],
  },
  {
    id: 'staff-wallet-management',
    title: 'Staff Wallet Management',
    summary:
      'Newly implemented internal staff wallet tracking supporting operational allowances, internal balances, and accountability.',
    isNew: true,
    details: [
      'Internal balance and transaction tracking for authorised staff operational workflows',
      'Clear visibility and role-governed oversight for business administrators',
      'Strictly internal operational ledger tooling — does not represent banking or regulated financial services',
    ],
  },
];

export const KIBROO_CUSTOMER_IMPLEMENTATIONS: readonly KibrooCustomerImplementation[] = [
  {
    slug: 'kibroo-cosmetics-business',
    title: 'Multi-Branch Cosmetics Business',
    sector: 'Cosmetics & Beauty Retail',
    footprintSummary: '3 branches · 1 warehouse · 10 reported staff',
    branchesCount: '3 branches',
    warehouseCount: '1 warehouse',
    reportedUsersOrStaff:
      '10 reported staff (not represented as verified active software accounts)',
    businessChallenges: [
      'Managing a wide catalogue of cosmetic products and variants across three retail branches and a central warehouse.',
      'Maintaining accurate stock visibility between warehouse replenishment and individual branch shelves.',
      'Controlling pricing consistency and staff accountability across a ten-person retail team.',
    ],
    operationalRequirements: [
      'Centralised warehouse and multi-branch inventory coordination across three branches and one warehouse.',
      'Configured price levels supporting consistent retail and bulk customer pricing.',
      'Structured stock taking, trading-day controls, and role-based staff access for counter and store personnel.',
    ],
    implementedSolutions: [
      'Onboarded onto Kibroo’s multi-branch and warehouse management workflow covering all three branches and one warehouse.',
      'Configured product catalogue, pricing tiers, supplier tracking, and structured stock-taking processes.',
      'Applied role-based staff access and trading-day controls to bring daily accountability across locations.',
    ],
    verifiedOutcomes: [
      'Documented onboarding of 3 operating branches and 1 confirmed warehouse on Kibroo.',
      'Unified operational structure supporting a customer business with 10 reported staff.',
      'Centralised visibility across warehouse inventory, branch sales, pricing rules, and stock-taking workflows.',
    ],
  },
  {
    slug: 'kibroo-security-surveillance',
    title: 'Security & Surveillance Equipment Business',
    sector: 'Security & Surveillance Systems',
    footprintSummary: '6 branches across Lagos, Abuja & Onitsha · 15+ reported staff',
    locations: 'Lagos, Abuja & Onitsha',
    branchesCount: '6 branches',
    reportedUsersOrStaff:
      'Over 15 reported staff (not represented as verified active software accounts)',
    businessChallenges: [
      'Coordinating sales, technical inventory, and daily operational controls across six geographically dispersed branches in Lagos, Abuja, and Onitsha.',
      'Tracking hardware stock, installation jobs, and multi-tier customer pricing without fragmented branch spreadsheets.',
      'Maintaining owner oversight and staff access discipline across more than fifteen team members in three cities.',
    ],
    operationalRequirements: [
      'Multi-branch software unifying operations across six locations spanning Lagos, Abuja, and Onitsha.',
      'Inventory management, supplier tracking, configured price levels, and project/job costing support.',
      'Strict trading-day controls and role-based permissions for branch managers, sales staff, and management.',
    ],
    implementedSolutions: [
      'Deployed Kibroo multi-branch architecture across six documented operating branches in Lagos, Abuja, and Onitsha.',
      'Implemented branch-scoped POS, inventory tracking, configured pricing tiers, and job/project costing workflows.',
      'Established trading-day controls and staff access permissions to strengthen cross-city operational accountability.',
    ],
    verifiedOutcomes: [
      'Documented onboarding of 6 branches spanning Lagos, Abuja, and Onitsha on Kibroo.',
      'Operational structure serving a commercial enterprise with over 15 reported staff.',
      'Consistent branch controls, inventory visibility, and multi-location reporting across three major commercial cities.',
    ],
  },
  {
    slug: 'kibroo-kiddies-superstore',
    title: 'Kiddies Superstore',
    sector: 'Retail & Family Superstore',
    footprintSummary: 'Onboarded on Kibroo · 3 reported users',
    reportedUsersOrStaff: '3 reported users (not represented as verified active software accounts)',
    businessChallenges: [
      'Tracking diverse retail inventory across children’s merchandise and everyday store items accurately.',
      'Keeping daily counter sales, stock replenishment, and store records organised without manual bookkeeping gaps.',
    ],
    operationalRequirements: [
      'Fast, dependable retail POS and daily sales recording.',
      'Clear inventory visibility, supplier records, and periodic stock taking.',
      'Controlled staff access for a focused three-user store team.',
    ],
    implementedSolutions: [
      'Onboarded Kiddies Superstore onto Kibroo for structured retail sales, inventory management, and stock taking.',
      'Configured trading-day controls and role-scoped access for store operations.',
    ],
    verifiedOutcomes: [
      'Documented onboarding of Kiddies Superstore onto Kibroo representing 3 reported users.',
      'Structured retail POS, inventory tracking, and daily operational records in one system.',
    ],
  },
  {
    slug: 'kibroo-reedit-supermarket',
    title: 'REEDIT Supermarket',
    sector: 'Supermarket & Grocery Retail',
    footprintSummary: 'Onboarded on Kibroo · 5 reported users',
    reportedUsersOrStaff: '5 reported users (not represented as verified active software accounts)',
    businessChallenges: [
      'Handling fast-moving supermarket items, frequent restocking, and high-frequency daily counter sales.',
      'Maintaining tight stock-taking accountability and clear daily trading-day reconciliations across store staff.',
    ],
    operationalRequirements: [
      'Dependable POS workflows suited for fast-moving supermarket checkout.',
      'Structured inventory tracking, supplier procurement records, and stock taking.',
      'Role-based permissions and daily trading-day controls across a five-user operation.',
    ],
    implementedSolutions: [
      'Onboarded REEDIT Supermarket onto Kibroo with POS, inventory management, supplier records, and stock-taking workflows.',
      'Enabled trading-day controls and staff access roles to support accountable daily operations.',
    ],
    verifiedOutcomes: [
      'Documented onboarding of REEDIT Supermarket onto Kibroo representing 5 reported users.',
      'Unified supermarket checkout, inventory visibility, and daily trading control workflows.',
    ],
  },
  {
    slug: 'kibroo-lounge-restaurant',
    title: 'Lounge & Restaurant Business',
    sector: 'Hospitality, Lounge & Dining',
    footprintSummary: 'Onboarded on Kibroo · 7 reported users',
    reportedUsersOrStaff: '7 reported users (not represented as verified active software accounts)',
    businessChallenges: [
      'Coordinating daily hospitality sales, bar/kitchen stock control, and shift accountability across a seven-person team.',
      'Preventing stock discrepancies and maintaining clean daily trading-day reconciliations.',
    ],
    operationalRequirements: [
      'Structured sales recording paired with inventory and supplier control.',
      'Strict trading-day opening/closing controls and staff access permissions.',
      'Clear accounting and operational visibility for hospitality management.',
    ],
    implementedSolutions: [
      'Onboarded the lounge and restaurant business onto Kibroo covering sales, inventory, supplier tracking, and accounting workflows.',
      'Configured staff access roles and trading-day controls tailored to hospitality operations.',
    ],
    verifiedOutcomes: [
      'Documented onboarding of a hospitality lounge and restaurant operation on Kibroo representing 7 reported users.',
      'Structured inventory oversight, daily trading controls, and role-based staff accountability.',
    ],
  },
];

const KIBROO_IMPLEMENTATION_CASE_STUDIES: readonly ProjectCaseStudy[] =
  KIBROO_CUSTOMER_IMPLEMENTATIONS.map((impl) => ({
    slug: impl.slug,
    name: impl.title,
    shortCategory: impl.sector,
    category: 'business-implementations',
    categoryLabel: 'Business Implementation Case Studies',
    status: 'Onboarded on Kibroo',
    statusTone: 'success',
    tagline: `Kibroo Customer Implementation — ${impl.footprintSummary}`,
    summary: `${impl.title} (${impl.sector}) onboarded through Kibroo to bring structured operational control across sales, inventory, daily trading, and staff accountability.`,
    primaryActionLabel: 'View Case Study',
    sourceCodeNotice: 'Deployed on Obimiz’s proprietary Kibroo SaaS platform.',
    screenshots: [],
    pendingMediaAreas: [
      'Client-approved operational overview or anonymised Kibroo workspace screenshots (pending approval)',
    ],
    techStack: [
      'Kibroo Multi-Tenant SaaS',
      'POS & Inventory Management',
      'Trading-Day & Staff Access Controls',
      'Stock Taking & Operational Reporting',
    ],
    techStackNote:
      'Implemented on Obimiz’s Kibroo platform. Specific customer configuration details are kept concise to respect client confidentiality.',
    keyFacts: [
      { label: 'Platform', value: 'Kibroo SaaS' },
      { label: 'Sector', value: impl.sector },
      ...(impl.branchesCount ? [{ label: 'Documented Branches', value: impl.branchesCount }] : []),
      ...(impl.warehouseCount
        ? [{ label: 'Confirmed Warehouse', value: impl.warehouseCount }]
        : []),
      ...(impl.locations ? [{ label: 'Operating Cities', value: impl.locations }] : []),
      { label: 'Reported Staff / Users', value: impl.reportedUsersOrStaff },
    ],
    businessChallenges: impl.businessChallenges,
    operationalRequirements: impl.operationalRequirements,
    solutionOverview: `Implemented through Obimiz's Kibroo business management platform to replace disconnected manual tracking with structured operational workflows tailored to ${impl.sector.toLowerCase()}.`,
    implementedFeatures: impl.implementedSolutions,
    verifiedOutcomes: impl.verifiedOutcomes,
    importantNotices: [
      'Staff and user figures reflect reported customer business headcount/users represented across the onboarded business and are not represented as verified active individual software accounts.',
    ],
  }));

export const PROJECT_CASE_STUDIES: readonly ProjectCaseStudy[] = [
  {
    slug: 'kibroo',
    name: 'Kibroo',
    shortCategory: 'Proprietary Commercial SaaS Product',
    category: 'live-proprietary-products',
    categoryLabel: 'Live Proprietary Products',
    status: 'Live & Operational',
    statusTone: 'success',
    tagline:
      'Integrated Business Management and Operations Platform with expanding ERP-style capabilities.',
    summary:
      'Kibroo is Obimiz’s live commercial SaaS platform unifying POS and sales management, inventory, integrated accounting, storefront and digital commerce, suppliers and procurement, stock taking, project and job costing, configured price levels, trading-day controls, branch and warehouse management, credit and debtor management, expense management, reporting and analytics, roles and permissions, and newly implemented payroll and staff wallet management.',
    liveUrl: 'https://kibroo.com',
    liveUrlLabel: 'Visit Website',
    appUrl: 'https://app.kibroo.com',
    appUrlLabel: 'Launch Application',
    primaryActionLabel: 'View Case Study',
    sourceCodeNotice: 'Proprietary commercial source code maintained privately by Obimiz.',
    coverImagePath: '/Kibroo-landingpage.jpg',
    coverImageAlt:
      'Kibroo integrated business management platform landing page showing workspace overview and operations modules',
    screenshots: [
      {
        src: '/Kibroo-landingpage.jpg',
        alt: 'Kibroo landing page highlighting sales readiness, inventory control, customer records, and business reporting',
        caption: 'Kibroo marketing and workspace overview at kibroo.com',
      },
    ],
    pendingMediaAreas: [
      'Multi-branch operations dashboard & trading-day control workspace',
      'POS sales counter, credit/debtor tracking & configured price-level interface',
      'Inventory, warehouse transfers & stock-taking reconciliation view',
      'Integrated accounting, expense management, payroll & staff wallet modules',
    ],
    techStack: [
      'Multi-Tenant SaaS Architecture',
      'POS & Inventory Engine',
      'Integrated Accounting & Expenses',
      'Digital Storefront',
      'Roles, Permissions & Analytics',
      'Payroll & Staff Wallet Modules',
    ],
    techStackNote:
      'Lists verified functional and architectural layers of Kibroo. Proprietary source code is maintained privately by Obimiz.',
    keyFacts: [
      { label: 'Product Category', value: 'Proprietary Commercial SaaS' },
      { label: 'Status', value: 'Live & Operational' },
      { label: 'Marketing Website', value: 'kibroo.com' },
      { label: 'Live Application', value: 'app.kibroo.com' },
      { label: 'Businesses Onboarded', value: '5 Businesses · 9+ Branches · 1 Warehouse' },
      { label: 'Combined Staff & Users', value: '40+ Reported (Lagos · Abuja · Onitsha)' },
    ],
    businessChallenges: [
      'Growing retail, wholesale, hospitality, and technical businesses struggle with disconnected spreadsheets, manual stock books, and unverified branch reporting.',
      'Owners operating multiple branches and warehouses lack real-time visibility into inventory movement, customer credit/debtors, expenses, pricing compliance, and daily trading closures.',
      'Off-the-shelf foreign tools often miss practical local trading controls such as configured price tiers, strict trading-day cutoffs, job costing, internal payroll tracking, and granular staff access restrictions.',
    ],
    operationalRequirements: [
      'A single multi-tenant platform capable of serving diverse commercial businesses without sacrificing branch isolation or operational speed.',
      'Unified coverage across POS, inventory, accounting, storefront, suppliers, stock taking, job costing, credit/debtor tracking, expenses, analytics, roles, payroll, and staff wallet workflows.',
      'Strong daily accountability across branches, warehouses, and distributed teams.',
    ],
    solutionOverview:
      'Obimiz designed and operates Kibroo as an Integrated Business Management and Operations Platform with expanding ERP-style capabilities. Built specifically around real commercial workflows, Kibroo connects daily counter sales, inventory, accounting, credit and expense tracking, branch/warehouse controls, and newly implemented payroll and staff wallet management in one cohesive platform.',
    implementedFeatures: [
      'Multi-tenant SaaS architecture isolating customer businesses and branch structures',
      'POS and sales management linked directly to live inventory management',
      'Integrated accounting, credit and debtor management, and expense management',
      'Storefront and digital commerce aligned with catalogue records',
      'Suppliers, procurement tracking, and auditable stock-taking workflows',
      'Project and job costing plus configured price levels across customer tiers',
      'Branch and warehouse management with trading-day controls',
      'Reporting and analytics, roles and permissions, and staff access controls',
      'Payroll management (newly implemented) and staff wallet management (newly implemented)',
    ],
    verifiedOutcomes: [
      'Live and operational across marketing site (kibroo.com) and application portal (app.kibroo.com).',
      'Five commercial businesses onboarded across cosmetics, security & surveillance, retail superstore, supermarket, and hospitality sectors.',
      'At least nine documented operating branches, one confirmed warehouse, and over 40 combined reported staff and users spanning Lagos, Abuja, and Onitsha.',
    ],
    importantNotices: [
      'Transparency disclosure: The 40+ combined staff and users figure reflects reported staff and user counts across the five onboarded businesses and is not represented as verified active individual software accounts.',
      'Platform scope clarity: Kibroo is an integrated business management and operations platform with expanding ERP-style capabilities. It does not claim full enterprise ERP coverage, banking services, or regulated financial services.',
    ],
    isKibrooFlagship: true,
  },
  {
    slug: 'zeller-resources',
    name: 'Zeller Resources Enterprises',
    shortCategory: 'Client Project — Electronics E-commerce',
    category: 'completed-client-projects',
    categoryLabel: 'Completed Client Projects',
    status: 'Development Completed',
    statusTone: 'warning',
    tagline:
      'Electronics e-commerce platform with a FirstBank-related asset acquisition financing workflow.',
    summary:
      'Completed electronics e-commerce platform delivered for Zeller Resources Enterprises, combining structured product catalogues, technical specifications, commerce and order administration workflows, and a FirstBank-related asset acquisition financing workflow.',
    liveUrl: 'https://zeller-resources-electronics-commerce.onrender.com/',
    liveUrlLabel: 'Visit Website',
    primaryActionLabel: 'View Case Study',
    sourceCodeNotice: 'Client-confidential proprietary source code (private repository).',
    coverImagePath: '/Zeller-resources.jpg',
    coverImageAlt:
      'Zeller Resources Enterprises electronics e-commerce storefront featuring product catalogue and FirstBank financing workflow',
    screenshots: [
      {
        src: '/Zeller-resources.jpg',
        alt: 'Zeller Resources Enterprises homepage showcasing electronics categories, featured Samsung OLED TV, and FirstBank asset financing options',
        caption:
          'Zeller Resources Enterprises electronics storefront and asset financing discovery view',
      },
    ],
    pendingMediaAreas: [
      'Electronics storefront homepage & category discovery layout',
      'Product detail view with technical specifications',
      'FirstBank-related asset acquisition financing workflow screens',
      'Administrative catalogue & order management screens',
    ],
    techStack: [
      'Responsive E-Commerce Web Platform',
      'Product & Specification Catalogue',
      'Asset-Acquisition Workflow Engine',
      'Administrative & Order Management',
      'API-Ready Integration Layer',
    ],
    techStackNote:
      'Reflects verified platform capabilities. Source code is maintained privately for client confidentiality.',
    keyFacts: [
      { label: 'Client', value: 'Zeller Resources Enterprises' },
      { label: 'Category', value: 'Client Project — Electronics E-commerce' },
      { label: 'Status', value: 'Development Completed' },
      { label: 'Integration Status', value: 'FirstBank API Pending' },
    ],
    businessChallenges: [
      'Electronics buyers require clear technical specifications, organised product browsing, and high confidence before committing to higher-value purchases.',
      'Customers seeking asset-backed financing needed a structured online workflow rather than slow, opaque manual paperwork.',
      'The business needed administrative visibility over product listings, customer orders, and financing applications while preparing for external banking API connectivity.',
    ],
    operationalRequirements: [
      'Structured electronics product catalogue with clear technical specifications and responsive browsing.',
      'End-to-end e-commerce purchasing workflows alongside a dedicated FirstBank-related asset acquisition financing path.',
      'Administrative and order management controls decoupled cleanly from pending external API activation.',
    ],
    solutionOverview:
      'Obimiz designed and delivered a complete electronics e-commerce platform for Zeller Resources Enterprises. The platform presents structured product catalogues and specifications, supports standard commerce and order management workflows, and incorporates a dedicated FirstBank-related asset acquisition financing workflow engineered to connect once external API integration is completed.',
    implementedFeatures: [
      'Electronics e-commerce storefront with structured category navigation',
      'Detailed product listings, pricing displays, and technical specifications',
      'Customer shopping and order submission workflows',
      'FirstBank-related asset acquisition financing workflow integrated into the customer journey',
      'Administrative and order management capabilities supporting store operations',
      'Integration-ready architecture prepared for pending FirstBank API connection',
    ],
    verifiedOutcomes: [
      'Website development completed and accessible online.',
      'Platform architecture cleanly supports customer discovery, specifications review, and order management while awaiting external banking API integration.',
    ],
    importantNotices: [
      'Integration status: Website development is completed; FirstBank API integration remains pending.',
      'Non-partnership notice: The FirstBank-related asset acquisition workflow was engineered for Zeller Resources Enterprises’ customer financing flow and does not represent or imply a direct partnership between Obimiz and FirstBank.',
    ],
  },
  {
    slug: 'image-grant-technology',
    name: 'Image Grant Technology',
    shortCategory: 'Client Project — LED Screen & Digital Bell Solutions',
    category: 'completed-client-projects',
    categoryLabel: 'Completed Client Projects',
    status: 'Completed & Live',
    statusTone: 'default',
    tagline:
      'Commercial platform for LED screen and digital bell product sales, project galleries, and quotation requests.',
    summary:
      'Completed commercial technology platform for Image Grant Technology showcasing LED screens and digital bell solutions, structured product sales displays, installation galleries, project quotation requests, and specialised business web application capabilities.',
    liveUrl: 'https://imagegranttech.com/',
    liveUrlLabel: 'Visit Website',
    primaryActionLabel: 'View Case Study',
    sourceCodeNotice: 'Client commercial platform delivered by Obimiz.',
    coverImagePath: '/imagegranttech.jpg',
    coverImageAlt:
      'Image Grant Technology website showcasing LED screen and automatic digital bell solutions',
    screenshots: [
      {
        src: '/imagegranttech.jpg',
        alt: 'Image Grant Technology homepage displaying LED screen and automatic digital bell solutions with product and quotation navigation',
        caption: 'Image Grant Technology live commercial website at imagegranttech.com',
      },
    ],
    pendingMediaAreas: [
      'LED screen & digital bell product display catalogue',
      'Completed project showcases and installation galleries',
      'Structured project quotation request experience',
    ],
    techStack: [
      'Responsive Web Platform',
      'Product Display & Sales Showcase',
      'Project Gallery Architecture',
      'Quotation Request Workflow',
      'Specialised Business Application',
    ],
    techStackNote:
      'Reflects verified live platform capabilities at imagegranttech.com. Approved screenshots will be added once supplied.',
    keyFacts: [
      { label: 'Client', value: 'Image Grant Technology' },
      { label: 'Category', value: 'LED Screen & Digital Bell Solutions' },
      { label: 'Status', value: 'Completed & Live' },
      { label: 'Live Website', value: 'imagegranttech.com' },
    ],
    businessChallenges: [
      'Commercial buyers evaluating LED screens and digital bell installations need clear visual proof of products and completed projects before requesting pricing.',
      'Without a structured online quotation workflow, technical enquiries arrive incomplete and slow down commercial follow-up.',
      'The organisation required a credible digital presence combining product presentation, project galleries, and specialised business application functionality.',
    ],
    operationalRequirements: [
      'Clear product displays supporting LED screen and digital bell sales.',
      'Dedicated project showcases and installation galleries demonstrating commercial capability.',
      'Accessible project quotation request workflows for prospective institutional and business buyers.',
    ],
    solutionOverview:
      'Obimiz developed a specialised business web platform for Image Grant Technology focused on commercial credibility and buyer clarity. Visitors can inspect LED screen and digital bell offerings, browse completed project showcases and galleries, and submit structured project quotation requests directly.',
    implementedFeatures: [
      'LED screen and digital bell product sales and specification displays',
      'Structured project showcases and installation galleries',
      'Direct project quotation request workflow for commercial enquiries',
      'Specialised business application development aligned to company operations',
      'Responsive presentation across desktop, tablet, and mobile devices',
    ],
    verifiedOutcomes: [
      'Completed and deployed live at https://imagegranttech.com/.',
      'Provides Image Grant Technology with a structured digital platform for product displays, project showcases, and buyer quotation requests.',
    ],
  },
  {
    slug: 'eye-clinic-management-system',
    name: 'Eye Clinic Management System',
    shortCategory: 'Proprietary Healthcare Software',
    category: 'products-in-development',
    categoryLabel: 'Products in Development',
    status: 'In Development',
    statusTone: 'warning',
    tagline:
      'Proprietary clinical operations platform under active development for specialist eye clinics.',
    summary:
      'A future Obimiz proprietary healthcare application currently in active development (founder-reported estimate: ~80% progress), designed to streamline eye clinic operations, patient management, appointments, eye examinations, prescriptions, billing, and clinical administration.',
    publicRepoUrl: 'https://github.com/obimiz/eye-clinic-system-',
    primaryActionLabel: 'View Project',
    sourceCodeNotice: 'Approved public repository available on GitHub.',
    developmentProgressLabel: '~80% (Founder-reported estimate)',
    developmentProgressPercent: 80,
    coverImagePath: undefined,
    coverImageAlt: 'Eye Clinic Management System development preview',
    screenshots: [],
    pendingMediaAreas: [
      'Patient record & appointment scheduling workspace (in development)',
      'Eye examination & prescription management workflow (in development)',
      'Clinical billing & administration views (in development)',
    ],
    techStack: [
      'Healthcare Workflow Architecture',
      'Patient & Appointment Management',
      'Clinical Examination & Prescription Modules',
      'Billing & Clinic Administration',
    ],
    techStackNote:
      'Active development build with public GitHub repository. Not yet commercially launched.',
    keyFacts: [
      { label: 'Category', value: 'Proprietary Healthcare Software' },
      { label: 'Status', value: 'In Development (Not Launched)' },
      { label: 'Estimated Progress', value: '~80% (Founder-reported estimate)' },
      { label: 'Source Code', value: 'Public GitHub Repository' },
    ],
    businessChallenges: [
      'Specialist eye clinics frequently juggle paper patient folders, manual appointment books, disconnected optical prescription notes, and separate billing sheets.',
      'Clinical teams need structured patient visit histories and examination records that stay easy to navigate during busy consultation hours.',
    ],
    operationalRequirements: [
      'Unified patient registration, appointment scheduling, and consultation visit tracking.',
      'Dedicated eye examination documentation and structured prescription workflows.',
      'Connected clinic billing and administrative oversight.',
    ],
    solutionOverview:
      'Obimiz is actively engineering the Eye Clinic Management System as a focused, proprietary healthcare software product. Development prioritises practical clinical usability across reception, optometry/ophthalmology examinations, prescriptions, and clinic administration prior to any future commercial rollout.',
    implementedFeatures: [
      'Core application architecture and foundational clinical workflow modules under active engineering',
      'Patient management, appointment structure, and examination workflow foundations in progress',
      'Public codebase available for inspection on GitHub during ongoing development',
    ],
    plannedCapabilities: [
      'End-to-end eye clinic operations covering patient management and appointment scheduling',
      'Structured eye examination recording and clinical history views',
      'Prescription management workflows tailored to eye care practices',
      'Integrated clinical billing, administrative reporting, and production launch readiness',
    ],
    verifiedOutcomes: [
      'Founder-reported development progress stands at an estimated 80%.',
      'Demonstrates Obimiz’s active healthcare software engineering capability; product is not yet completed or commercially launched.',
    ],
    importantNotices: [
      'Development status notice: This is a future Obimiz product currently in active development (founder-reported 80% estimate). It is not completed, not commercially launched, and no existing healthcare customers are claimed.',
    ],
    isInDevelopment: true,
  },
  {
    slug: 'clinic-management-system',
    name: 'Clinic Management System',
    shortCategory: 'Proprietary Multi-tenant Healthcare SaaS',
    category: 'products-in-development',
    categoryLabel: 'Products in Development',
    status: 'In Development',
    statusTone: 'warning',
    tagline:
      'Proprietary multi-tenant healthcare SaaS under active development for general clinics.',
    summary:
      'A future Obimiz multi-tenant healthcare SaaS product currently in active development (founder-reported estimate: 40–50% progress), designed to manage patients, appointments, consultations, billing, staff, and day-to-day clinic operations.',
    primaryActionLabel: 'View Project',
    sourceCodeNotice: 'Proprietary source code maintained privately by Obimiz.',
    developmentProgressLabel: '40–50% (Founder-reported estimate)',
    developmentProgressPercent: 45,
    coverImagePath: undefined,
    coverImageAlt: 'Clinic Management System multi-tenant SaaS preview',
    screenshots: [],
    pendingMediaAreas: [
      'Multi-tenant clinic administration & staff workspace (planned / in development)',
      'Patient intake, appointments & consultation modules (in development)',
      'Clinic billing & operational overview views (planned)',
    ],
    techStack: [
      'Multi-Tenant Healthcare SaaS Architecture',
      'Patient & Consultation Workflows',
      'Appointment & Staff Management',
      'Clinic Billing Foundations',
    ],
    techStackNote:
      'Proprietary source code maintained privately by Obimiz. Product is in active development and not yet commercially launched.',
    keyFacts: [
      { label: 'Category', value: 'Proprietary Multi-tenant Healthcare SaaS' },
      { label: 'Status', value: 'In Development (Not Launched)' },
      { label: 'Estimated Progress', value: '40–50% (Founder-reported estimate)' },
      { label: 'Source Code', value: 'Proprietary (Private)' },
    ],
    businessChallenges: [
      'Outpatient clinics often rely on fragmented desk registers, manual consultation notes, and separate billing ledgers that slow down patient care and complicate administration.',
      'Growing clinic operators need multi-tenant cloud software capable of supporting distinct clinics, staff roles, and structured operational records securely.',
    ],
    operationalRequirements: [
      'Multi-tenant SaaS isolation enabling multiple clinics to operate independently on one core platform.',
      'Coordinated management of patients, appointments, consultations, billing, and clinic staff.',
      'Clear daily clinic administration workflows designed for reliability and role separation.',
    ],
    solutionOverview:
      'Building on Obimiz’s multi-tenant SaaS architecture experience from Kibroo, the Clinic Management System is being engineered as a future proprietary healthcare SaaS platform for everyday clinic operations.',
    implementedFeatures: [
      'Multi-tenant SaaS foundations and core clinic domain models under active development',
      'Early-to-mid stage patient, appointment, and operational workflow modules in progress',
    ],
    plannedCapabilities: [
      'Complete patient records, appointment scheduling, and consultation management',
      'Structured clinic billing and administrative oversight workflows',
      'Staff management, role-based access, and multi-clinic SaaS onboarding readiness',
    ],
    verifiedOutcomes: [
      'Founder-reported development progress stands at an estimated 40–50%.',
      'Demonstrates Obimiz’s expanding healthcare SaaS engineering capability; product is not yet completed or commercially launched.',
    ],
    importantNotices: [
      'Development status notice: This is a future Obimiz product currently in active development (founder-reported 40–50% estimate). It is not completed, not commercially launched, and no existing healthcare customers are claimed.',
    ],
    isInDevelopment: true,
  },
  ...KIBROO_IMPLEMENTATION_CASE_STUDIES,
];

export const PRODUCTS_IN_DEVELOPMENT: readonly ProjectCaseStudy[] = PROJECT_CASE_STUDIES.filter(
  (project) => project.category === 'products-in-development',
);

export function getAllProjectSlugs(): string[] {
  return PROJECT_CASE_STUDIES.map((project) => project.slug);
}

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECT_CASE_STUDIES.find((project) => project.slug === slug);
}

export function getRelatedProjects(currentSlug: string, limit = 3): readonly ProjectCaseStudy[] {
  return PROJECT_CASE_STUDIES.filter((project) => project.slug !== currentSlug).slice(0, limit);
}
