# Project Master Specification: Obimiz Website & Professional Portfolio

## 1. Project Overview

Obimiz is a software development company delivering custom software, SaaS platforms, websites, mobile applications, e-commerce solutions, and business automation systems.

This project is a **frontend-only, statically exported** company website with an integrated founder portfolio, structured around typed local content modules for maximum performance, security, maintainability, and effortless static hosting.

## 2. Architecture & Scope Constraints

- **Frontend-Only Static Site**: Configured with Next.js `output: 'export'` and `images: { unoptimized: true }`.
- **No Backend Infrastructure**: No databases, Prisma/ORM, server-side authentication, custom CMS admin panels, Server Actions, or runtime API routes.
- **Typed Local Content**: All company, service, portfolio, founder, and editorial content lives in strictly typed TypeScript modules under `src/content/`.
- **Content Integrity**: Never fabricate client names, testimonials, metrics, or project claims; clearly separate verified brand copy from placeholder slots awaiting approved business content.

## 3. Brand Identity

- **Name**: Obimiz
- **Primary Colours**: Obimiz Blue (`#1D4ED8` / `#2563EB`) and Crisp White (`#FFFFFF`).
- **Supporting Colours**: Deep Navy (`#0B1B36` / `#0F2447`) and clean Cool Neutral slates for surfaces, borders, and readable typography.
- **Visual Direction**: Modern, authoritative engineering studio aesthetic — crisp typographic hierarchy, disciplined spacing, restrained surfaces and borders, subtle elevation, and purposeful micro-interactions.

## 4. Target Information Architecture

- **Home**: Value proposition, core capabilities, featured work preview, engineering principles, and primary call to action.
- **About**: Company overview, mission, delivery ethos, and integrated founder profile.
- **Services**: Structured breakdown of software engineering, SaaS, web, mobile, e-commerce, and automation capabilities.
- **Our Work (Portfolio)**: Filterable case study showcase and dedicated statically generated project detail pages.
- **Insights**: Local editorial articles and technical perspectives with static article detail pages.
- **Contact**: Static-compatible project enquiry experience and direct communication channels.

## 5. Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack, Static Export)
- **Language**: TypeScript (Strict mode)
- **Styling**: Tailwind CSS v4
- **UI System**: shadcn/ui primitives + Lucide React icons
- **Quality**: ESLint 9, Prettier, `next typegen` + `tsc --noEmit`

## 6. Delivery Plan

Structured into **6 Phases and 12 Modules** as defined in [MODULE_ROADMAP.md](./MODULE_ROADMAP.md).
