# Module Roadmap (Frontend-Only Static Architecture)

The Obimiz Website & Professional Portfolio is organised into **6 Phases and 12 Modules**.

## Phase 1: Foundation & Design System

- **Module 1 — Project Initialisation & Architecture Realignment**
  - Realign repository to frontend-only static export (`output: 'export'`), remove backend/DB/auth/CMS requirements, resolve type-check, formatting, and Git configuration issues, establish typed local content directories, and update all documentation.
- **Module 2 — Branding & Design System**
  - Establish the Obimiz blue/white/navy/neutral visual identity, typography, colour tokens, spacing, shadows, responsive breakpoints, shadcn/ui + Lucide React configuration, and reusable brand/UI components with accessible interaction states.

## Phase 2: Global Layout & Homepage

- **Module 3 — Global Layout & Navigation**
  - Responsive header and footer, desktop navigation and accessible mobile menu (`Home`, `About`, `Services`, `Our Work`, `Contact`), prominent project enquiry CTAs, shared page containers, active navigation states, and custom 404 page.
- **Module 4 — Homepage Development**
  - Flagship company homepage positioning Obimiz as a software development and business technology solutions company, including hero, verified traction statistics (distinguishing reported staff from verified accounts), Obimiz intro, core services, featured projects (Kibroo, Zeller Resources, Image Grant Technology), Kibroo product showcase, industries served, differentiators, development process, conditional testimonials, and final CTA.

## Phase 3: Company Profile, Founder Portfolio & Services

- **Module 5 — About Obimiz & Founder Portfolio**
  - `/about` company overview (story, mission, vision, values, engineering expertise, customer implementation experience, philosophy, Titus Mbanu founder profile) and dedicated `/titus-mbanu` founder portfolio (capabilities, experience, selected projects, résumé and professional links).
- **Module 6 — Services & Industry Solutions**
  - `/services` detailed breakdown across 8 core service practice areas (challenges, solutions, deliverables, relevant project experience), demonstrated experience across 8 commercial industries, development process, engagement approach, and conversion CTAs.

## Phase 4: Portfolio & Case Studies

- **Module 7 — Our Work (Portfolio) Index & Filtering**
  - Filterable portfolio showcase backed by typed local project entries with status transparency and capability tags.
- **Module 8 — Project Case Study Detail Pages**
  - Statically generated detail routes (`generateStaticParams`) for Kibroo, Zeller Resources, Image Grant Technology, and future projects.

## Phase 5: Insights & Client Enquiries

- **Module 9 — Insights (Local Editorial & Technical Notes)**
  - Local typed editorial articles with category filtering and statically generated article detail views (when approved editorial content is added).
- **Module 10 — Contact & Static-Compatible Enquiry Experience**
  - Accessible, client-validated project enquiry form with static-friendly submission adapter and direct contact channels.

## Phase 6: SEO, Performance & Launch Readiness

- **Module 11 — SEO Metadata, Structured Data & Accessibility Audit**
  - Per-page metadata, Open Graph/Twitter cards, JSON-LD structured data, static sitemap/robots, and WCAG AA accessibility verification.
- **Module 12 — Performance Optimisation, QA & Static Deployment**
  - Bundle and asset review, cross-device responsive QA, static export verification, and production deployment guide.
