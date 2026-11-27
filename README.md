# Obimiz Website & Professional Portfolio

Official frontend website and integrated founder portfolio for **Obimiz** — a software engineering company building custom software, SaaS platforms, websites, mobile applications, e-commerce systems, and business automation solutions.

Built as a fast, accessible, **frontend-only statically exported** Next.js application backed by typed local content modules.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Static Export `output: 'export'`)
- **UI Runtime**: [React 19](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/) (Strict mode)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with semantic design tokens
- **Component System**: [shadcn/ui](https://ui.shadcn.com/) primitives & [Lucide React](https://lucide.dev/) icons
- **Code Quality**: ESLint 9 & Prettier (`prettier-plugin-tailwindcss`)

## Project Structure

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for the complete architecture and directory breakdown.

```text
src/
├── app/            # App Router pages, layouts, and global design tokens
├── assets/         # Approved brand assets and local media
├── components/
│   ├── ui/         # shadcn/ui base primitives
│   ├── shared/     # Reusable brand and layout-building components
│   └── layout/     # Global site shell (Header, Footer — Phase 2+)
├── constants/      # Global configuration and design token references
├── content/        # Typed local content modules
├── features/       # Domain-specific sections and features
├── hooks/          # Custom React hooks
├── lib/            # Shared utilities (cn, helpers)
└── types/          # Strict TypeScript domain interfaces
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Production Static Build

```bash
npm run build
```

This generates the static site in the `out/` directory, ready for deployment to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages, S3/CloudFront, or Nginx).

### Quality Checks

```bash
npm run lint
npm run type-check
npm run format:check
```

To auto-format files:

```bash
npm run format
```

## Documentation

- [Project Master Specification](./docs/PROJECT_MASTER_SPEC.md)
- [Architecture Overview](./docs/ARCHITECTURE.md)
- [Module Roadmap (6 Phases / 12 Modules)](./docs/MODULE_ROADMAP.md)
- [Implementation Status](./docs/IMPLEMENTATION_STATUS.md)
