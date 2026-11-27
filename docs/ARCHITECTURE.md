# Architectural Overview

## 1. Application Architecture

The Obimiz Website & Professional Portfolio is a **frontend-only Next.js 16 App Router application** configured for **static export** (`output: 'export'`). Running `npm run build` compiles all routes into pure HTML, CSS, and JavaScript assets in the `out/` directory.

## 2. Static Export Configuration

Key settings in `next.config.ts`:

- `output: 'export'` — emits a fully static site into `out/`.
- `trailingSlash: true` — generates `/route/index.html` for clean URLs across static hosts without custom rewrite rules.
- `images: { unoptimized: true }` — enables `next/image` compatibility without a Node.js image optimization server.
- Incompatible server-runtime options (`cacheComponents`, `partialPrefetching`) are intentionally excluded.

### Explicitly Excluded Features

To preserve strict static-export compatibility, the project excludes:

- Databases, ORMs (Prisma), and server-side storage
- Authentication, sessions, and CMS admin dashboards
- Server Actions, dynamic Route Handlers, `cookies()`, `headers()`, and ISR

## 3. Frontend & Design System Layer

- **Framework**: Next.js 16 (App Router) + React 19
- **Styling**: Tailwind CSS v4 with semantic CSS custom properties defined in `src/app/globals.css` (`:root` + `@theme inline`).
- **Component Primitives**: shadcn/ui (`components.json`) in `src/components/ui/`, styled with `class-variance-authority` and `cn()` (`clsx` + `tailwind-merge`).
- **Icons**: `lucide-react` for consistent stroke weights and accessible iconography.
- **Typography**: `Plus Jakarta Sans` (display/headings), `Inter` (body copy), and `JetBrains Mono` (technical labels/code) loaded via `next/font/google` with CSS variable tokens.
- **Motion & Accessibility**: Subtle CSS transitions, visible focus-visible rings, semantic HTML landmarks, and `prefers-reduced-motion` support.

## 4. Directory Structure (`src/`)

```text
src/
├── app/                # App Router pages, layouts, metadata, globals.css
├── assets/             # Approved brand graphics and static visual files
├── components/
│   ├── ui/             # shadcn/ui base primitives (Button, Card, Badge, Separator)
│   ├── shared/         # Obimiz design system components (BrandLogo, Container, SectionHeading, CTABanner)
│   └── layout/         # Global navigation shell (Header, Footer — Phase 2+)
├── constants/          # Design token references and global constants
├── content/            # Typed local content modules (brand, navigation, services, portfolio, etc.)
├── features/           # Domain-specific sections and feature compositions
├── hooks/              # Custom client React hooks
├── lib/                # Pure utilities (cn, formatting helpers)
└── types/              # Shared TypeScript interfaces and content schemas
```

## 5. Quality & Verification Pipeline

- `npm run lint` — ESLint 9 with Next.js Core Web Vitals, TypeScript, and Prettier compatibility.
- `npm run type-check` — runs `next typegen` followed by strict `tsc --noEmit`.
- `npm run format:check` — verifies Prettier formatting including Tailwind class sorting.
- `npm run build` — validates full static export compilation into `out/`.
