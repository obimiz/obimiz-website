# Project Master Specification: Obimiz Website & Professional Portfolio

## 1. Project Overview

Obimiz is a software development and business technology solutions company delivering custom software, multi-tenant business management SaaS (**Kibroo**), e-commerce platforms, corporate websites, mobile applications, and business automation.

- **Headline**: _"We Build Software That Moves Businesses Forward."_
- **Tagline**: _"Building Software. Transforming Businesses."_
- **Architecture**: Frontend-only, statically exported Next.js 16 App Router application (`output: 'export'`) backed by typed local TypeScript content modules.

## 2. Core Scope & Integrity Standards

- **Static-Export Only**: Zero runtime backend servers, databases, ORMs, authentication layers, CMS dashboards, Server Actions, or dynamic API routes.
- **Commercial Brand Positioning**: Obimiz is the primary commercial brand; founder **Titus Obinna Mbanu** is presented with professional authority on `/`, `/about/`, and dedicated portfolio `/titus-obinna-mbanu/` (with static redirect from `/titus-mbanu/`).
- **Strict Factual Accuracy**:
  - Verified Kibroo footprint: **5 onboarded businesses**, **at least 9 documented branches**, **1 confirmed warehouse**, and **over 40 combined reported staff and users** across **Lagos, Abuja, and Onitsha** — always distinguished from verified active individual software accounts.
  - **Zeller Resources Enterprises**: Website development completed; FirstBank API integration explicitly identified as pending; no direct partnership between Obimiz and FirstBank implied.
  - **Image Grant Technology**: Completed LED screen and digital bell solutions platform live at `https://imagegranttech.com`.
  - **No Fabricated Claims**: Zero fabricated testimonials, fake metrics, invented contact numbers/emails, or unverified production domains.

## 3. Brand Visual System

- **Primary Colours**: Crisp Obimiz Blue (`#1D4ED8`) and Pure White (`#FFFFFF`).
- **Supporting Palette**: Deep Navy (`#0B1B36` / `#11254A`) and Cool Neutral slates.
- **Typography**: `Plus Jakarta Sans` (display/headings), `Inter` (body/UI), `JetBrains Mono` (technical metadata).
- **UI & Accessibility**: shadcn/ui primitives, Lucide React icons, WCAG 2.2 AA contrast & focus states, keyboard-accessible navigation, and `prefers-reduced-motion` support.

## 4. Delivered Site Architecture

- **Home (`/`)**: Positioning hero, traction statistics, Obimiz intro, core services, featured projects, dedicated Kibroo showcase, industries, differentiators, process, conditional testimonials, and CTA.
- **About (`/about/`)**: Story, mission, vision, values, engineering expertise, customer implementation proof, development philosophy, and Titus Obinna Mbanu spotlight.
- **Founder Portfolio (`/titus-obinna-mbanu/`)**: Titus Obinna Mbanu introduction (4 years experience, B.Sc. Communication Technology NOUN, Certificate in Software Engineering ALX Africa), engineering capabilities, experience, selected projects, résumé link/request flow, and professional links.
- **Services (`/services/`)**: 8 detailed practice areas (challenges, solutions, deliverables, relevant project experience), 8 demonstrated industry sectors, process, and engagement models.
- **Portfolio (`/projects/` & `/projects/[slug]/`)**: Category-filtered portfolio (`Our Products`, `Client Projects`, `Business Implementations`) with static detail case studies for Kibroo (plus all 5 customer implementations), Zeller Resources Enterprises, and Image Grant Technology.
- **Contact (`/contact/`)**: Centralised typed contact channels and validated project enquiry builder sending encoded briefs via WhatsApp or Email without simulating server storage.

## 5. Delivery Status

All **6 Phases / 12 Modules** are implemented and documented in [MODULE_ROADMAP.md](./MODULE_ROADMAP.md) and [IMPLEMENTATION_STATUS.md](./IMPLEMENTATION_STATUS.md).
