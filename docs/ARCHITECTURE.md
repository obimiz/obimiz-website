# Architectural Overview

## 1. Application Architecture

The Obimiz Website & Professional Portfolio is a **frontend-only Next.js 16 App Router application** compiled via static export (`output: 'export'`). Running `npm run build` outputs pure HTML, CSS, JavaScript, XML, and SVG assets into `out/` ready for global CDN/static hosting.

## 2. Static Export & Hosting Configuration

- **`next.config.ts`**:
  - `output: 'export'` — produces static assets in `out/`.
  - `trailingSlash: true` — outputs `/route/index.html` for clean static host routing.
  - `images: { unoptimized: true }` — compatible with `next/image` without a Node.js image server.
  - Excludes server-only flags (`cacheComponents`, `partialPrefetching`).
- **Dynamic Routes**: `/projects/[slug]/` implements `generateStaticParams()` and `export const dynamicParams = false` to prerender all 8 case study routes statically.
- **Static Metadata Routes**: `sitemap.ts`, `robots.ts`, and `manifest.ts` export `export const dynamic = 'force-static'`.
- **Hosting & Security Headers**: Configured in `public/_headers` (copied to `out/_headers` for Cloudflare Pages / Netlify) and `vercel.json` (for Vercel static hosting).

## 3. Codebase Structure

```text
├── docs/                   # Specification, roadmap, deployment, maintenance & launch docs
├── public/
│   └── _headers            # Static security & cache headers
├── scripts/
│   ├── verify-architecture.test.mjs  # Automated architecture & truthfulness tests
│   └── verify-static-export.mjs      # Automated SEO, link, heading & export QA script
└── src/
    ├── app/                # App Router pages, layout, custom 404, icon.svg, sitemap, robots, manifest
    ├── assets/             # Brand/media documentation
    ├── components/
    │   ├── ui/             # shadcn/ui primitives (Button, Card, Badge, Separator)
    │   ├── shared/         # BrandLogo, Container, Section, SectionHeading, CTABanner, PageHeader, FounderPortrait, JsonLd
    │   └── layout/         # SiteHeader, SiteFooter, SiteShell
    ├── content/            # Typed local content modules (brand, site, home, about, founder, services, projects, contact)
    ├── features/           # Domain-organised sections (home, about, founder, services, projects, contact)
    ├── lib/                # Pure utilities (cn, seo.ts, structured-data.ts)
    └── types/              # Strict TypeScript domain interfaces
```

## 4. Verification Pipeline

- `npm run lint` — ESLint 9 (`eslint-config-next/core-web-vitals`, `typescript`, `prettier`)
- `npm run type-check` — `next typegen && tsc --noEmit` (strict compiler flags)
- `npm run format:check` — Prettier with Tailwind CSS class sorting
- `npm test` — Node test suite validating static architecture & factual constraints
- `npm run build` — Production static export into `out/`
- `npm run verify:export` — Automated QA audit of all exported HTML, links, anchors, metadata, JSON-LD, headings, and disclosures
