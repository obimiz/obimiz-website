# Deployment & Operations Guide (Vercel)

The Obimiz Website & Professional Portfolio is a **frontend-only Next.js 16 static export** (`output: 'export'`) prepared for production hosting on **Vercel**. Running `npm run build` outputs a complete static bundle in `out/` with no Node.js server, database, or runtime API dependencies.

> **Important**: Do not deploy externally or modify live DNS records without explicit approval and completion of the pre-launch items in [LAUNCH_CHECKLIST.md](./LAUNCH_CHECKLIST.md).

---

## 1. Vercel Project Configuration

The repository includes [vercel.json](../vercel.json) preconfigured for static export hosting:

| Setting               | Value                                            |
| :-------------------- | :----------------------------------------------- |
| **Hosting Platform**  | **Vercel** (Static CDN Export)                   |
| **Framework Preset**  | Next.js (`output: 'export'` in `next.config.ts`) |
| **Node.js Version**   | `20.x` (LTS)                                     |
| **Install Command**   | `npm ci`                                         |
| **Build Command**     | `npm run build`                                  |
| **Output Directory**  | `out`                                            |
| **Production Branch** | `main`                                           |
| **Trailing Slash**    | `true` (clean `/route/index.html` routing)       |

`vercel.json` enforces strict HTTP security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`) and long-lived immutable/CDN cache headers for `/_next/static/*`, `/brand/*`, `/founder/*`, and public images.

---

## 2. Environment Variables on Vercel

Configure these build-time `NEXT_PUBLIC_*` environment variables in **Vercel Dashboard → Project Settings → Environment Variables** (Production & Preview):

| Variable                      | Required?                                                         | Purpose                                                                                                                                                                                                                                                                                                                                                                                                           |
| :---------------------------- | :---------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`        | Recommended (defaults to `https://www.obimiz.vercel.app`)         | Canonical HTTPS production origin used for Next.js `metadataBase`, canonical `<link>` tags, Open Graph (`og:url`, `og:image`), Twitter (`twitter:image`), `sitemap.xml`, `robots.txt`, and JSON-LD. Must be an `https://` URL; `localhost`/loopback values are rejected. Resolution order in `src/lib/seo.ts`: `NEXT_PUBLIC_SITE_URL` → Vercel `VERCEL_PROJECT_PRODUCTION_URL` → `https://www.obimiz.vercel.app`. |
| `NEXT_PUBLIC_CONTACT_EMAIL`   | Optional (defaults to `titusmbanu@gmail.com`)                     | Official Obimiz enquiry email address                                                                                                                                                                                                                                                                                                                                                                             |
| `NEXT_PUBLIC_CONTACT_PHONE`   | Optional (defaults to `+2347030616144`)                           | Official Obimiz click-to-call phone number                                                                                                                                                                                                                                                                                                                                                                        |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional (defaults to `2347030616144`)                            | Official Obimiz WhatsApp number (international digits)                                                                                                                                                                                                                                                                                                                                                            |
| `NEXT_PUBLIC_GITHUB_URL`      | Optional (defaults to `https://github.com/obimiz`)                | Verified GitHub organisation URL                                                                                                                                                                                                                                                                                                                                                                                  |
| `NEXT_PUBLIC_LINKEDIN_URL`    | Optional (defaults to `https://www.linkedin.com/in/obinna-mbanu`) | Verified LinkedIn profile URL                                                                                                                                                                                                                                                                                                                                                                                     |

> **Note on Production Metadata & `NEXT_PUBLIC_SITE_URL`**: Set `NEXT_PUBLIC_SITE_URL` in Vercel **Production** environment variables to the exact live `https://` origin (for example `https://www.obimiz.vercel.app` or your attached custom domain such as `https://obimiz.com`) and trigger a fresh build so `metadataBase`, canonical URLs, `og:image`, `twitter:image`, `sitemap.xml`, and `robots.txt` all match the live domain. `localhost` URLs are rejected automatically and will never be emitted into production metadata.

Because `NEXT_PUBLIC_*` variables are embedded at build time in static assets, **never** store private API keys or secrets in them.

---

## 3. GitHub Integration & Automatic Deployment

1. Open **Vercel Dashboard → Add New → Project** and connect the approved GitHub repository.
2. Confirm Vercel detects `vercel.json` (`Build Command: npm run build`, `Output Directory: out`).
3. Confirm **Production Branch** is set to `main`.
4. Add the verified environment variables above under **Settings → Environment Variables**.
5. Trigger the initial deployment once approved.

**Ongoing release workflow:**

1. Work on feature/content branches created from `main`.
2. Run local validation before opening a Pull Request:
   ```bash
   npm run lint && npm run type-check && npm run format:check && npm test && npm run build && npm run verify:export
   ```
3. Open a Pull Request on GitHub → Vercel automatically builds an isolated **Preview Deployment** URL for visual QA across desktop, tablet, and mobile.
4. Merge to `main` → Vercel automatically builds `out/` and promotes the new static deployment to production globally.

---

## 4. Custom Domain, DNS & HTTPS Setup

Once an official Obimiz custom domain is confirmed:

1. In **Vercel Dashboard → Project Settings → Domains**, add the apex domain (e.g. `example.com`) and `www` subdomain (`www.example.com`).
2. Configure DNS at your domain registrar/DNS provider using the exact values shown in Vercel's Domains panel:
   - **Apex domain (`@`)**: `A` record pointing to Vercel's documented IP (`76.76.21.21`, or the project-specific IP provided by Vercel).
   - **`www` subdomain**: `CNAME` record pointing to `cname.vercel-dns.com` (or the project-specific Vercel CNAME target).
3. Configure a single canonical redirect (`www` → apex or apex → `www`) inside Vercel Domains settings.
4. Confirm Vercel automatically provisions and activates the Let's Encrypt SSL/TLS certificate (HTTPS enabled with automatic HTTP → HTTPS redirect).
5. Set `NEXT_PUBLIC_SITE_URL` in Vercel to match the exact canonical `https://` origin and trigger a fresh Production redeploy so `sitemap.xml`, `robots.txt`, canonical tags, and Open Graph URLs match the live domain.

---

## 5. Rollback Procedures

- **Instant Vercel Dashboard Rollback (< 60 seconds)**: Go to **Vercel Dashboard → Deployments** → locate the last verified production deployment → click **⋯ → Instant Rollback** (or **Promote to Production**).
- **Git Rollback (Permanent)**:
  ```bash
  git revert <bad-commit-sha>
  git push origin main
  ```
  Pushing the revert commit to `main` triggers a clean automatic rebuild on Vercel.
