# Architectural Overview

## 1. Application Architecture

The Obimiz Website & Professional Portfolio is a **frontend-only Next.js 16 App Router application** compiled via static export (`output: 'export'`) and prepared for production CDN hosting on **Vercel**. Running `npm run build` outputs pure HTML, CSS, JavaScript, XML, and static image assets into `out/` with zero backend servers, databases, authentication layers, or runtime API routes.

## 2. Static Export & Vercel Hosting Configuration

- **`next.config.ts`**:
  - `output: 'export'` — produces static assets in `out/`.
  - `trailingSlash: true` — outputs `/route/index.html` for clean static host routing on Vercel.
  - `images: { unoptimized: true }` — compatible with `next/image` under static export without requiring a dynamic image server.
  - Excludes server-only flags (`cacheComponents`, `partialPrefetching`).
- **Dynamic Project Routes**: `/projects/[slug]/` implements `generateStaticParams()` and `export const dynamicParams = false` to prerender all 10 project and customer case study routes statically.
- **Founder Route Compatibility**: `/titus-obinna-mbanu/` is the canonical founder portfolio route; `/titus-mbanu/` ships as a static-export-compatible redirect (`meta http-equiv="refresh"` + client redirect + canonical link + `noindex, follow`).
- **Static Metadata Routes**: `sitemap.ts`, `robots.ts`, and `manifest.ts` export `export const dynamic = 'force-static'`.
- **Production URL Resolution & `metadataBase` (`src/lib/seo.ts`, `src/app/layout.tsx`)**: Resolves the canonical HTTPS site origin in priority order (`NEXT_PUBLIC_SITE_URL` → Vercel's `VERCEL_PROJECT_PRODUCTION_URL` → centralised default `https://www.obimiz.vercel.app`) while strictly rejecting `localhost`, loopback addresses, and non-HTTPS URLs. Root `layout.tsx` always configures `metadataBase` via `getMetadataBase()` so canonical links, Open Graph/Twitter images, `sitemap.xml`, `robots.txt`, and JSON-LD always emit absolute production URLs without build warnings.
- **Vercel Headers & Caching**: Configured in `vercel.json` (primary host) and mirrored in `public/_headers`.

## 3. Codebase Structure

```text
├── docs/                   # Specification, roadmap, Vercel deployment, maintenance & launch docs
├── public/                 # Approved logo variants, founder headshot, project screenshots, OG image, _headers
├── scripts/
│   ├── verify-architecture.test.mjs  # Automated architecture, contrast, privacy & contact tests
│   └── verify-static-export.mjs      # Automated SEO, link, heading, asset & export QA script
├── vercel.json             # Vercel static export build, routing, security & cache headers
└── src/
    ├── app/                # App Router pages, layout, custom 404, icon.png, apple-icon.png, sitemap, robots, manifest
    ├── assets/             # Brand/media documentation
    ├── components/
    │   ├── ui/             # shadcn/ui primitives (Button, Card, Badge, Separator)
    │   ├── shared/         # BrandLogo, Container, Section, SectionHeading, PageHeader, Motion primitives, ProjectVisualStage, icon styles
    │   └── layout/         # SiteHeader (sticky frosted nav), SiteFooter, SiteShell
    ├── content/            # Typed local content modules (brand, site, home, about, founder, services, projects, contact)
    ├── features/           # Domain-organised sections (home, about, founder, services, projects, contact)
    ├── lib/                # Pure utilities (cn, seo.ts, structured-data.ts)
    └── types/              # Strict TypeScript domain interfaces
```

## 4. Verification Pipeline

- `npm run lint` — ESLint 9 (`eslint-config-next/core-web-vitals`, `typescript`, `prettier`)
- `npm run type-check` — `next typegen && tsc --noEmit` (strict compiler flags)
- `npm run format:check` — Prettier with Tailwind CSS class sorting
- `npm test` — Node test suite validating static architecture, WCAG AA contrast, brand assets, privacy & enquiry behaviour
- `npm run build` — Production static export into `out/` (24 static routes)
- `npm run verify:export` — Automated QA audit of all exported HTML, links, anchors, metadata, JSON-LD, headings, assets, and disclosures
