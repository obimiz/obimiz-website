# Production Launch Checklist

Use this checklist before promoting the Obimiz Website & Professional Portfolio to a live custom domain.

## 1. Required Business Inputs Before Public Go-Live

- [ ] **Verified Production Domain**: Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-verified-domain.com`) in the hosting environment so canonical URLs, Open Graph URLs, `sitemap.xml`, `robots.txt`, and JSON-LD emit absolute production URLs.
- [ ] **Official Contact Details**: Configure verified `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_CONTACT_EMAIL`, and `NEXT_PUBLIC_CONTACT_PHONE` (or set directly in `src/content/contact.ts`).
- [ ] **Verified Social Links**: Configure `NEXT_PUBLIC_GITHUB_URL` and `NEXT_PUBLIC_LINKEDIN_URL` where approved.
- [ ] **Approved Obimiz Logo**: Add logo asset to `public/brand/` and set `OBIMIZ_BRAND.approvedLogoPath` in `src/content/brand.ts`.
- [ ] **Founder Portrait & Résumé**: Add approved Titus Mbanu portrait and PDF résumé to `public/founder/` and configure `src/content/founder.ts`.
- [ ] **Genuine Project Screenshots & URLs**: Add verified screenshots for Kibroo, Zeller Resources Enterprises, Image Grant Technology, and approved Kibroo implementations to `public/projects/`; add public URLs for Kibroo and Zeller Resources once live.

## 2. Engineering & Automated QA Gates (Completed)

- [x] `npm run lint` passes with 0 errors and 0 warnings.
- [x] `npm run type-check` (`next typegen && tsc --noEmit`) passes with strict TypeScript.
- [x] `npm run format:check` passes across all repository files.
- [x] `npm test` architecture & content integrity tests pass.
- [x] `npm run build` generates clean static export into `out/` (20/20 static routes & assets).
- [x] `npm run verify:export` passes with 0 broken internal links, 0 heading hierarchy errors, valid JSON-LD, and verified disclosures.
- [x] `npm audit` reviewed and relevant vulnerabilities resolved.
- [x] No backend, database, auth, CMS, or exposed server secrets exist.

## 3. Hosting, DNS & Post-Launch Verification

- [ ] Connect GitHub repository to approved static host (Cloudflare Pages or Vercel) with build command `npm run build` and output directory `out`.
- [ ] Inspect Preview deployment across mobile (`375px`), tablet (`768px`), and desktop (`1280px+`) viewports.
- [ ] Test WhatsApp enquiry handoff, Email (`mailto:`) handoff, click-to-call (`tel:`), and `https://imagegranttech.com` on a real mobile device and desktop browser.
- [ ] Verify custom 404 page renders on an unknown route (e.g. `/non-existent-route/`).
- [ ] Configure custom domain DNS, enforce HTTPS redirect, and verify security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`).
- [ ] Submit live `sitemap.xml` to Google Search Console and validate structured data with Google Rich Results Test.
