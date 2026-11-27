# Module Roadmap (Frontend-Only Static Architecture)

The Obimiz Website & Professional Portfolio is organised into **6 Phases and 12 Modules**.

## Phase 1: Foundation & Design System

- **Module 1 — Project Initialisation & Architecture Realignment**
  - Realign repository to frontend-only static export (`output: 'export'`), remove backend/DB/auth/CMS requirements, resolve type-check, formatting, and Git configuration issues, establish typed local content directories, and update all documentation.
- **Module 2 — Branding & Design System**
  - Establish the Obimiz blue/white/navy/neutral visual identity, typography, colour tokens, spacing, shadows, responsive breakpoints, shadcn/ui + Lucide React configuration, and reusable brand/UI components with accessible interaction states.

## Phase 2: Global Layout & Core Company Pages

- **Module 3 — Global Layout, Navigation & Brand Shell**
  - Responsive header, mobile navigation drawer, footer, skip-to-content link, active route states, and consistent page shell.
- **Module 4 — Home & About Pages**
  - Company home page (hero, capabilities overview, featured work preview, engineering principles, CTA) and About page (company mission, approach, and studio overview).

## Phase 3: Services & Engineering Capabilities

- **Module 5 — Services Overview & Solution Pillars**
  - Detailed presentation of core offerings (custom software, SaaS platforms, websites, mobile apps, e-commerce, and business automation).
- **Module 6 — Delivery Process, Technology Stack & FAQ**
  - Transparent engineering workflow, technology capabilities, engagement models, and interactive FAQ sections.

## Phase 4: Portfolio & Founder Profile

- **Module 7 — Our Work (Portfolio) Index & Filtering**
  - Filterable portfolio grid backed by typed local project entries with category filters and structured summaries.
- **Module 8 — Case Study Detail Pages & Integrated Founder Portfolio**
  - Statically generated case study detail routes (`generateStaticParams`) and dedicated founder profile showcase.

## Phase 5: Insights & Client Enquiries

- **Module 9 — Insights (Local Editorial & Articles)**
  - Local typed editorial articles with category filtering and statically generated article detail views.
- **Module 10 — Contact & Static-Compatible Enquiry Experience**
  - Accessible, client-validated project enquiry form with static-friendly submission adapter (mailto/external endpoint ready) and direct contact channels.

## Phase 6: SEO, Performance & Launch Readiness

- **Module 11 — SEO Metadata, Structured Data & Accessibility Audit**
  - Per-page metadata, Open Graph/Twitter cards, JSON-LD structured data, static sitemap/robots, and WCAG AA accessibility verification.
- **Module 12 — Performance Optimisation, QA & Static Deployment**
  - Bundle and asset review, cross-device responsive QA, static export verification, and production deployment guide.
