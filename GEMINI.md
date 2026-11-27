# Obimiz Website — Project Instructions

## Engineering Standards

- **Architecture**: Frontend-only, statically exported Next.js App Router application (`output: 'export'`)
- **Framework**: Next.js 16 (App Router, Turbopack) + React 19
- **Language**: TypeScript (Strict mode)
- **Styling**: Tailwind CSS v4 with semantic CSS custom properties
- **UI & Icons**: shadcn/ui primitives + Lucide React
- **Content**: Typed local TypeScript content modules in `src/content/` (no backend, database, CMS, auth, or runtime APIs)
- **Formatting**: Prettier (`prettier-plugin-tailwindcss`)
- **Linting**: ESLint 9 (`eslint-config-next`, `eslint-config-prettier`)

## Directory Structure

- `src/app`: App Router pages, layouts, metadata, and global styles (`globals.css`).
- `src/components`: Reusable UI components.
  - `ui`: Base shadcn/ui primitives (`button`, `card`, `badge`, `separator`, etc.).
  - `layout`: Global shell components (Header, Footer, Navigation — Phase 2+).
  - `shared`: Reusable Obimiz design system and brand components (`brand-logo`, `container`, `section-heading`, `cta-banner`, etc.).
- `src/content`: Typed local content collections (brand identity, site metadata, navigation, services, portfolio, founder profile, insights).
- `src/features`: Domain-specific page sections and feature modules.
- `src/lib`: Utility functions (`cn` class merging, formatting helpers).
- `src/hooks`: Custom React hooks.
- `src/types`: Shared TypeScript type definitions.
- `src/constants`: Design tokens metadata and global constants.
- `src/assets`: Static visual assets and approved brand files.

## Brand Direction

- **Primary brand colours**: Crisp Obimiz Blue and pure White.
- **Supporting palette**: Deep Navy (`#0B1B36` / `#0F2447`) for authority and contrast, with cool neutral slates for surfaces, borders, and body copy.
- **Tone**: Modern, refined software engineering studio — structured typography, clean whitespace, subtle shadows, accessible focus states, and restrained motion. Avoid generic templates, excessive gradients, and fabricated content.

## Workflows

- Always run `npm run lint`, `npm run type-check`, `npm run format:check`, and `npm run build` before concluding a task.
- Use `npm run format` to apply consistent formatting.
- Follow the 6-phase, 12-module roadmap in `docs/MODULE_ROADMAP.md`.
- Update `docs/IMPLEMENTATION_STATUS.md` after each completed module.
