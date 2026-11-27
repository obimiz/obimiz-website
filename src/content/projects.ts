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
  title: 'Production software products, client platforms, and real business implementations.',
  description:
    'Explore Obimiz’s flagship multi-tenant business management SaaS (Kibroo), completed client platforms for Zeller Resources Enterprises and Image Grant Technology, and five documented customer implementations.',
} as const;

export const PORTFOLIO_CATEGORIES: readonly {
  readonly id: 'all' | ProjectCategory;
  readonly label: string;
  readonly description: string;
}[] = [
  {
    id: 'all',
    label: 'All Work',
    description: 'Products, client platforms, and customer implementations',
  },
  {
    id: 'our-products',
    label: 'Our Products',
    description: 'Flagship Obimiz SaaS software',
  },
  {
    id: 'client-projects',
    label: 'Client Projects',
    description: 'Completed bespoke commercial platforms',
  },
  {
    id: 'business-implementations',
    label: 'Business Implementations',
    description: 'Documented Kibroo customer deployments',
  },
];

export const FEATURED_PROJECTS: readonly FeaturedProject[] = [
  {
    slug: 'kibroo',
    name: 'Kibroo',
    category: 'Flagship Business Management SaaS',
    status: 'Active Deployment',
    statusTone: 'success',
    summary:
      'Integrated multi-tenant business management SaaS built by Obimiz to unify retail operations, POS, inventory, accounting, online storefronts, suppliers, stock taking, project and job costing, price levels, trading-day controls, and staff access.',
    highlights: [
      'Retail POS, inventory, stock taking & warehouse controls',
      'Integrated accounting, suppliers & project/job costing',
      'Online storefront, price levels, trading-day & staff access controls',
    ],
    technicalNote:
      'Five businesses onboarded with at least nine documented branches, one confirmed warehouse, and over 40 combined reported staff and users across Lagos, Abuja, and Onitsha.',
    liveUrl: undefined,
    imagePath: undefined,
    imageAlt: 'Kibroo business management SaaS interface preview',
    featured: true,
  },
  {
    slug: 'zeller-resources',
    name: 'Zeller Resources Enterprises',
    category: 'Electronics E-Commerce Platform',
    status: 'Completed · API Pending',
    statusTone: 'warning',
    summary:
      'Completed electronics e-commerce platform featuring structured product catalogues, technical specifications, commerce workflows, and a FirstBank-related asset acquisition financing workflow.',
    highlights: [
      'Electronics product catalogue, specifications & commerce flows',
      'FirstBank-related asset acquisition financing workflow',
      'Order & administrative management capabilities',
    ],
    technicalNote:
      'Website development is completed; FirstBank API integration remains pending. Does not represent a direct partnership between Obimiz and FirstBank.',
    liveUrl: undefined,
    imagePath: undefined,
    imageAlt: 'Zeller Resources Enterprises electronics e-commerce platform preview',
    featured: true,
  },
  {
    slug: 'image-grant-technology',
    name: 'Image Grant Technology',
    category: 'Commercial Technology Platform',
    status: 'Completed · Live',
    statusTone: 'default',
    summary:
      'Completed LED screen and digital bell solutions platform presenting product sales displays, project showcases and galleries, quotation requests, and specialised business application capabilities.',
    highlights: [
      'LED screen & digital bell product sales and displays',
      'Completed project showcases and media galleries',
      'Structured project quotation requests & specialised web workflows',
    ],
    technicalNote: 'Live website available at imagegranttech.com.',
    liveUrl: 'https://imagegranttech.com',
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

export const KIBROO_CAPABILITY_PILLARS: readonly KibrooCapabilityPillar[] = [
  {
    id: 'multi-tenant-architecture',
    title: 'Multi-Tenant SaaS Architecture',
    summary:
      'Engineered to onboard and isolate multiple distinct businesses while sharing a disciplined, maintainable core platform.',
    details: [
      'Clean tenant separation across customer businesses, branches, users, and configurations',
      'Modular capability activation aligned to retail, wholesale, hospitality, or project-based businesses',
      'Centralised updates and consistent operational reliability across deployments',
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
    id: 'integrated-accounting',
    title: 'Integrated Accounting & Financial Management',
    summary:
      'Connects everyday commercial transactions directly to financial records for stronger oversight.',
    details: [
      'Unified sales, expense, and operational financial visibility',
      'Reduced manual double-entry between sales counters and accounting records',
      'Clearer financial accountability across multi-branch operations',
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
      'Structured stock-taking workflows to compare physical counts against system stock',
      'Variance visibility supporting loss prevention and replenishment planning',
    ],
  },
  {
    id: 'project-job-costing',
    title: 'Project & Job Costing',
    summary:
      'Tracks direct materials, project expenses, and commercial performance across installation or service jobs.',
    details: [
      'Structured job records linking issued stock and project costs',
      'Clear visibility into project-level expenditures for contracting and technical businesses',
      'Operational accountability from quotation and material allocation through completion',
    ],
  },
  {
    id: 'configured-price-levels',
    title: 'Configured Price Levels',
    summary:
      'Supports multi-tier pricing rules cleanly across retail buyers, bulk purchasers, and trade accounts.',
    details: [
      'Pre-configured pricing tiers preventing ad-hoc or unauthorised counter discounting',
      'Consistent pricing enforcement across branches and staff roles',
      'Flexible commercial structures for mixed retail and wholesale businesses',
    ],
  },
  {
    id: 'trading-day-staff-access',
    title: 'Trading-Day & Staff Access Controls',
    summary:
      'Enforces operational discipline around when sales can be recorded and who can execute sensitive actions.',
    details: [
      'Controlled trading-day opening, closing, and daily operational cutoffs',
      'Granular staff access restrictions limiting actions by branch and responsibility',
      'Clear audit trail supporting owner oversight across remote locations',
    ],
  },
  {
    id: 'branch-warehouse-management',
    title: 'Branch & Warehouse Management',
    summary: 'Coordinates stock between central warehouses and operating retail or sales branches.',
    details: [
      'Dedicated multi-branch and central warehouse separation',
      'Visibility into warehouse stock vs. branch shelf availability',
      'Proven across businesses operating up to six branches across Lagos, Abuja, and Onitsha',
    ],
  },
  {
    id: 'permissions-reporting-accountability',
    title: 'Staff Permissions, Reporting & Accountability',
    summary:
      'Gives business owners structured operational reporting and traceable staff accountability.',
    details: [
      'Role-based permission sets separating cashiers, storekeepers, supervisors, and owners',
      'Consolidated operational views across branches, stock taking, and daily trading',
      'Reduced reliance on verbal updates or unverified end-of-day summaries',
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
    reportedUsersOrStaff: '10 reported staff (distinct from verified active software accounts)',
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
      'Over 15 reported staff (distinct from verified active software accounts)',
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
    reportedUsersOrStaff: '3 reported users (distinct from verified active software accounts)',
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
    reportedUsersOrStaff: '5 reported users (distinct from verified active software accounts)',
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
    reportedUsersOrStaff: '7 reported users (distinct from verified active software accounts)',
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
    categoryLabel: 'Business Implementations',
    status: 'Onboarded on Kibroo',
    statusTone: 'success',
    tagline: `Kibroo Customer Implementation — ${impl.footprintSummary}`,
    summary: `${impl.title} (${impl.sector}) onboarded through Kibroo to bring structured operational control across sales, inventory, daily trading, and staff accountability.`,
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
      'Implemented on Obimiz’s Kibroo platform. Specific internal infrastructure details are kept concise to preserve customer privacy.',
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
    shortCategory: 'Multi-Tenant Business Management SaaS',
    category: 'our-products',
    categoryLabel: 'Our Products',
    status: 'Active Deployment',
    statusTone: 'success',
    tagline: 'Integrated multi-branch business management SaaS engineered by Obimiz.',
    summary:
      'Kibroo unifies POS, sales, inventory, integrated accounting, digital storefronts, suppliers, stock taking, project and job costing, configured price levels, trading-day controls, branch and warehouse management, and role-based staff access into one platform.',
    liveUrl: undefined,
    liveUrlLabel: undefined,
    coverImagePath: undefined,
    coverImageAlt: 'Kibroo business management SaaS overview',
    screenshots: [],
    pendingMediaAreas: [
      'Multi-branch dashboard & trading-day control workspace',
      'POS sales counter & configured price-level interface',
      'Inventory, warehouse transfers & stock-taking reconciliation view',
      'Integrated accounting, supplier procurement & job costing views',
    ],
    techStack: [
      'Multi-Tenant SaaS Architecture',
      'POS & Inventory Engine',
      'Integrated Accounting Module',
      'Digital Storefront',
      'Role-Based Access Control',
      'Branch & Warehouse Management',
    ],
    techStackNote:
      'Lists verified functional and architectural layers of Kibroo. Public product URL and application screenshots will be added once verified assets are provided.',
    keyFacts: [
      { label: 'Businesses Onboarded', value: '5 Businesses' },
      { label: 'Documented Branches', value: '9+ Branches' },
      { label: 'Confirmed Warehouse', value: '1 Warehouse' },
      { label: 'Combined Staff & Users', value: '40+ Reported' },
      { label: 'Operating Cities', value: 'Lagos · Abuja · Onitsha' },
    ],
    businessChallenges: [
      'Growing retail, wholesale, hospitality, and technical businesses struggle with disconnected spreadsheets, manual stock books, and unverified branch reporting.',
      'Owners operating multiple branches and warehouses lack real-time visibility into inventory movement, pricing compliance, supplier procurement, and daily trading closures.',
      'Off-the-shelf foreign tools often miss practical local trading controls such as configured price tiers, strict trading-day cutoffs, job costing, and granular staff access restrictions.',
    ],
    operationalRequirements: [
      'A single multi-tenant platform capable of serving diverse commercial businesses without sacrificing branch isolation or operational speed.',
      'Unified coverage across POS, inventory, accounting, online storefront, suppliers, stock taking, project/job costing, and staff permissions.',
      'Strong daily accountability across branches, warehouses, and distributed teams.',
    ],
    solutionOverview:
      'Obimiz designed and engineered Kibroo as an integrated multi-tenant business management SaaS built specifically around real commercial workflows. Every module — from counter sales and stock taking to accounting, job costing, and trading-day controls — works within one cohesive system.',
    implementedFeatures: [
      'Multi-tenant SaaS architecture isolating customer businesses and branch structures',
      'POS, sales invoicing, and live branch/warehouse inventory management',
      'Integrated accounting and financial management tied to operational activity',
      'Connected storefront and digital commerce capability',
      'Suppliers, procurement tracking, and structured stock-taking workflows',
      'Project and job costing for service and installation-driven operations',
      'Configured price levels across retail, wholesale, and trade tiers',
      'Trading-day opening/closing controls and granular role-based staff access',
      'Operational reporting and staff accountability across locations',
    ],
    verifiedOutcomes: [
      'Five commercial businesses onboarded across cosmetics, security & surveillance, retail superstore, supermarket, and hospitality sectors.',
      'At least nine documented operating branches and one confirmed warehouse represented across deployments.',
      'Over 40 combined staff and users represented across customer businesses operating across Lagos, Abuja, and Onitsha.',
    ],
    importantNotices: [
      'Transparency disclosure: The 40+ combined staff and users figure reflects reported staff and user counts across the five onboarded businesses and is not represented as verified active individual software accounts.',
    ],
    isKibrooFlagship: true,
  },
  {
    slug: 'zeller-resources',
    name: 'Zeller Resources Enterprises',
    shortCategory: 'Electronics E-Commerce Platform',
    category: 'client-projects',
    categoryLabel: 'Client Projects',
    status: 'Completed · API Pending',
    statusTone: 'warning',
    tagline:
      'Electronics e-commerce platform with a FirstBank-related asset acquisition financing workflow.',
    summary:
      'A completed electronics e-commerce platform built for Zeller Resources Enterprises, combining structured product catalogues, technical specifications, commerce workflows, order administration, and a FirstBank-related asset acquisition financing workflow.',
    liveUrl: undefined,
    liveUrlLabel: undefined,
    coverImagePath: undefined,
    coverImageAlt: 'Zeller Resources Enterprises electronics e-commerce platform',
    screenshots: [],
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
      'Reflects verified platform capabilities. Specific production framework/stack identifiers and verified live URL will be added once confirmed.',
    keyFacts: [
      { label: 'Client', value: 'Zeller Resources Enterprises' },
      { label: 'Sector', value: 'Electronics Retail & E-Commerce' },
      { label: 'Development Status', value: 'Website Completed' },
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
      'Full electronics e-commerce website and asset-acquisition workflow development completed.',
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
    shortCategory: 'LED Screen & Digital Bell Solutions Platform',
    category: 'client-projects',
    categoryLabel: 'Client Projects',
    status: 'Completed · Live',
    statusTone: 'default',
    tagline:
      'Commercial platform for LED screen and digital bell product sales, project galleries, and quotation requests.',
    summary:
      'Completed commercial technology platform for Image Grant Technology showcasing LED screens and digital bell solutions, structured product sales displays, installation galleries, project quotation requests, and specialised business web application capabilities.',
    liveUrl: 'https://imagegranttech.com',
    liveUrlLabel: 'Visit imagegranttech.com',
    coverImagePath: undefined,
    coverImageAlt: 'Image Grant Technology LED screen and digital bell platform',
    screenshots: [],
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
      'Reflects verified live platform capabilities at imagegranttech.com. Verified internal stack specifics and approved screenshots can be added as provided.',
    keyFacts: [
      { label: 'Client', value: 'Image Grant Technology' },
      { label: 'Sector', value: 'LED Screens & Digital Bell Solutions' },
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
      'Completed and deployed live at https://imagegranttech.com.',
      'Provides Image Grant Technology with a structured digital platform for product displays, project showcases, and buyer quotation requests.',
    ],
  },
  ...KIBROO_IMPLEMENTATION_CASE_STUDIES,
];

export function getAllProjectSlugs(): string[] {
  return PROJECT_CASE_STUDIES.map((project) => project.slug);
}

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECT_CASE_STUDIES.find((project) => project.slug === slug);
}

export function getRelatedProjects(currentSlug: string, limit = 3): readonly ProjectCaseStudy[] {
  return PROJECT_CASE_STUDIES.filter((project) => project.slug !== currentSlug).slice(0, limit);
}
