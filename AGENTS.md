<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Obimiz Website — Repository Rules

- **Frontend-only static export**: The project uses `output: 'export'` in `next.config.ts`. Do not introduce Server Actions, dynamic Route Handlers, middleware/proxy, `cookies()`, `headers()`, ISR, `cacheComponents`, databases, ORMs, or authentication layers.
- **Static assets & images**: `images.unoptimized: true` is enabled for static hosting compatibility. Dynamic routes added in future modules must implement `generateStaticParams()`.
- **Local typed content**: Store structured content in `src/content/` with strict TypeScript types in `src/types/`. Never fabricate unverifiable metrics, testimonials, or client claims.
- **Design system**: Use the Obimiz brand tokens in `src/app/globals.css`, shadcn/ui primitives in `src/components/ui/`, and shared design system components in `src/components/shared/`.
- **Verification**: Run `npm run lint`, `npm run type-check`, `npm run format:check`, and `npm run build` before finishing any module.
