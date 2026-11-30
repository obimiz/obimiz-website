# Obimiz Website & Professional Portfolio

Official frontend website and integrated founder portfolio for **Obimiz** — a software development and business technology solutions company (_"We Build Software That Moves Businesses Forward."_ / _"Building Software. Transforming Businesses."_).

Built as a fast, accessible, **frontend-only statically exported** Next.js 16 application backed by typed local content modules, with no runtime server, database, CMS, or authentication dependencies.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack, Static Export `output: 'export'`)
- **UI Runtime**: [React 19](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/) (Strict mode)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with semantic design tokens
- **Component System**: [shadcn/ui](https://ui.shadcn.com/) primitives & [Lucide React](https://lucide.dev/) icons
- **Code Quality & QA**: ESLint 9, Prettier (`prettier-plugin-tailwindcss`), Node test runner, and automated static-export SEO/accessibility/link verification

## Implemented Routes

- `/` — Company homepage (hero, traction metrics, services, featured projects, Kibroo flagship showcase, industries, process, CTA)
- `/about/` — About Obimiz (story, mission, vision, values, expertise, implementation experience, founder spotlight)
- `/titus-obinna-mbanu/` — Dedicated Founder Portfolio (Titus Obinna Mbanu; legacy `/titus-mbanu/` redirects statically)
- `/services/` — 8 core services, 8 demonstrated industry sectors, process & engagement approach
- `/projects/` — Four-category filterable portfolio (`Live Proprietary Products`, `Completed Client Projects`, `Products in Development`, `Business Implementation Case Studies`)
- `/projects/[slug]/` — Static pages for **Kibroo**, **Zeller Resources Enterprises**, **Image Grant Technology**, **Eye Clinic Management System**, **Clinic Management System**, and all **5 Kibroo customer implementations**
- `/contact/` — Validated project enquiry builder (WhatsApp & Email dispatch) and centralised direct channels
- `/404/` — Custom static 404 page
- `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/icon.svg` — Static SEO & brand assets

## Project Structure

```text
├── docs/           # Architecture, roadmap, deployment, maintenance & launch checklist
├── public/         # Static hosting headers (_headers) and approved media directories
├── scripts/        # Automated architecture tests and static-export QA verification
├── src/
│   ├── app/        # App Router pages, metadata, sitemap, robots, icon & globals.css
│   ├── assets/     # Brand & media asset guidance
│   ├── components/ # ui/ (shadcn primitives), shared/ (brand/layout helpers), layout/ (header/footer/shell)
│   ├── content/    # Centralised typed local content (brand, site, home, about, founder, services, projects, contact)
│   ├── features/   # Modular page sections (home, about, founder, services, projects, contact)
│   ├── lib/        # Pure utilities (cn, seo metadata helpers, JSON-LD builders)
│   └── types/      # Strict TypeScript domain interfaces
└── vercel.json     # Optional Vercel static hosting & security header config
```

## Getting Started

```bash
npm install
npm run dev
```

## Verification & Production Build

```bash
npm run lint           # ESLint 9 checks
npm run type-check     # next typegen + strict tsc --noEmit
npm run format:check   # Prettier + Tailwind class sorting check
npm test               # Architecture & content integrity tests
npm run build          # Generates static export in out/
npm run verify:export  # Audits out/ for routes, links, SEO, JSON-LD & accessibility
```

## Documentation

- [Project Master Specification](./docs/PROJECT_MASTER_SPEC.md)
- [Architecture Overview](./docs/ARCHITECTURE.md)
- [Module Roadmap (6 Phases / 12 Modules)](./docs/MODULE_ROADMAP.md)
- [Implementation Status](./docs/IMPLEMENTATION_STATUS.md)
- [Deployment & Operations Guide](./docs/DEPLOYMENT.md)
- [Content Maintenance Guide](./docs/CONTENT_MAINTENANCE.md)
- [Production Launch Checklist](./docs/LAUNCH_CHECKLIST.md)
