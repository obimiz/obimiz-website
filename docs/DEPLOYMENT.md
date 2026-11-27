# Deployment & Operations Guide

The Obimiz Website & Professional Portfolio is a **frontend-only Next.js static export** (`output: 'export'`). Running `npm run build` produces a self-contained static website inside `out/` with no Node.js server, database, or runtime API dependencies.

> **Important**: Do not deploy externally or alter live DNS without explicit approval and completion of the pre-launch items in [LAUNCH_CHECKLIST.md](./LAUNCH_CHECKLIST.md).

---

## 1. Build Settings (All Static Providers)

| Setting                        | Value                        |
| :----------------------------- | :--------------------------- |
| **Node.js Version**            | `20.x` (LTS)                 |
| **Install Command**            | `npm ci`                     |
| **Build Command**              | `npm run build`              |
| **Publish / Output Directory** | `out`                        |
| **Framework Preset**           | Next.js (Static HTML Export) |

### Recommended Build-Time Environment Variables

Set these in the hosting provider's dashboard **only once verified**:

| Variable                      | Purpose                                                                                                                                                                                |
| :---------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`        | Verified production origin (e.g. `https://your-verified-domain.com`) — enables absolute canonical URLs, Open Graph URLs, `sitemap.xml`, `robots.txt` sitemap pointer, and JSON-LD URLs |
| `NEXT_PUBLIC_CONTACT_EMAIL`   | Official Obimiz enquiry email address                                                                                                                                                  |
| `NEXT_PUBLIC_CONTACT_PHONE`   | Official Obimiz click-to-call phone number                                                                                                                                             |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Official Obimiz WhatsApp number (international format)                                                                                                                                 |
| `NEXT_PUBLIC_GITHUB_URL`      | Verified GitHub profile URL                                                                                                                                                            |
| `NEXT_PUBLIC_LINKEDIN_URL`    | Verified LinkedIn profile URL                                                                                                                                                          |

Because these are `NEXT_PUBLIC_*` build-time variables embedded into static assets, **never** store private API keys or server secrets here.

---

## 2. Hosting Option A — Cloudflare Pages (Recommended)

Cloudflare Pages reads `out/_headers` (sourced from `public/_headers`) automatically for security and immutable asset caching headers.

1. Connect the approved GitHub repository in **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Set:
   - **Production branch**: `main`
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
   - **Environment variable**: `NODE_VERSION=20` plus the verified `NEXT_PUBLIC_*` variables above.
3. Save and trigger the initial deployment.
4. Cloudflare automatically creates isolated preview URLs for Pull Requests and automatically deploys merges to `main`.

---

## 3. Hosting Option B — Vercel (Static Export)

The repository includes `vercel.json` preconfigured with `"buildCommand": "npm run build"`, `"outputDirectory": "out"`, `"trailingSlash": true`, and strict security headers.

1. Import the approved GitHub repository in **Vercel Dashboard → Add New Project**.
2. Confirm Vercel detects `vercel.json` (`outputDirectory: out`).
3. Add verified `NEXT_PUBLIC_*` environment variables for **Production** (and optionally **Preview**).
4. Deploy. Every push to `main` triggers an automated production deployment; pull requests receive unique preview URLs.

---

## 4. GitHub-Based Automatic Deployment Workflow

1. Create feature/content branches from `main` (never commit unverified edits directly to production without review).
2. Run full local verification before opening a Pull Request:
   ```bash
   npm run lint && npm run type-check && npm run format:check && npm test && npm run build && npm run verify:export
   ```
3. Open a Pull Request on GitHub → inspect the provider's automatic Preview URL across desktop, tablet, and mobile.
4. Merge to `main` → the connected hosting provider builds `out/` and promotes the new immutable static bundle automatically.

---

## 5. Custom Domain, DNS & HTTPS Setup

1. Add the verified custom domain in your hosting provider's **Custom Domains** panel.
2. Configure DNS records at your registrar/DNS provider (only with explicit approval):
   - **Apex domain (`example.com`)**: Use Cloudflare CNAME flattening, an `ALIAS`/`ANAME` record, or the provider's documented `A` record.
   - **`www` subdomain (`www.example.com`)**: Add a `CNAME` pointing to your Cloudflare Pages (`*.pages.dev`) or Vercel (`cname.vercel-dns.com`) target, and configure a 301 redirect from `www` → apex (or apex → `www`) so only one canonical host serves traffic.
3. Verify SSL/TLS provisioning:
   - Confirm automatic HTTPS certificate issuance completes.
   - Enable **Always Use HTTPS** / automatic HTTP → HTTPS redirection and HSTS only after verifying HTTPS loads cleanly across all routes.
4. Ensure `NEXT_PUBLIC_SITE_URL` matches the exact canonical protocol + host (e.g. `https://example.com`) and trigger a rebuild so `sitemap.xml`, `robots.txt`, and `<link rel="canonical">` match the live domain.

---

## 6. Rollback Procedures

### Fast Dashboard Rollback (Under 60 Seconds)

- **Cloudflare Pages**: Go to **Deployments** → select the last known-good production deployment → click **⋯ → Rollback to this deployment**.
- **Vercel**: Go to **Deployments** → select the last known-good production deployment → click **⋯ → Instant Rollback** (or **Promote to Production**).

### Git-Based Rollback (Permanent Fix)

```bash
git revert <bad-commit-sha>
git push origin main
```

Pushing the revert commit triggers a fresh automated build and keeps Git history clean and auditable.
