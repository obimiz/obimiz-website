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

- **Module 7 — Portfolio & Project Showcase**
  - `/projects` portfolio hub with category filters (`Our Products`, `Client Projects`, `Business Implementations`), reusable project cards, screenshots/galleries, live website links, and static `/projects/[slug]` routing.
- **Module 8 — Kibroo Product & Customer Case Studies**
  - Comprehensive Kibroo multi-tenant SaaS case study (`/projects/kibroo`) covering all 10 core capability pillars and five documented customer implementations across Lagos, Abuja, and Onitsha (with explicit reported-staff vs. verified-accounts clarity).
- **Module 9 — Client Project Case Studies**
  - Dedicated static case studies for **Zeller Resources Enterprises** (`/projects/zeller-resources` — FirstBank API pending, non-partnership clarity) and **Image Grant Technology** (`/projects/image-grant-technology` — live at `https://imagegranttech.com`).

## Phase 5: Contact, SEO, Accessibility & Performance

- **Module 10 — Contact & Lead Generation**
  - `/contact` page featuring centralised typed contact configuration (WhatsApp, email, click-to-call, GitHub, LinkedIn), validated accessible project enquiry builder, and properly encoded WhatsApp & Email dispatch without simulated storage.
- **Module 11 — SEO, Accessibility & Performance**
  - Unique titles/descriptions, canonical URLs, Open Graph & Twitter metadata, static `sitemap.xml`, `robots.txt`, web app manifest, Obimiz SVG brand icon, JSON-LD (`Organization`, `Person`, `SoftwareApplication`/`CreativeWork`), semantic landmarks, WCAG 2.2 AA accessibility audit, and broken-link verification.

## Phase 6: Final QA & Deployment Readiness

- **Module 12 — Final Quality Assurance, Asset Integration & Static Deployment**
  - Final integration of approved brand/founder/project media and verified domain/contact environment settings, cross-device QA, and static hosting deployment guide.
