# Production Launch Checklist

Use this checklist before promoting the Obimiz Website & Professional Portfolio to a live custom domain.

## 1. Completed Brand, Profile & Contact Integrations

- [x] **Approved Obimiz Logo & Derived Brand Icons**: Integrated `public/brand/obimiz-logo.png`, logo-derived `src/app/icon.png` (`64×64`), `src/app/apple-icon.png` (`180×180`), and `public/og-obimiz.png` (`1200×630`).
- [x] **Founder Identity & Credentials**: Integrated **Titus Obinna Mbanu** (_Founder & Software Engineer, Obimiz_, 4 years experience, B.Sc. Communication Technology — NOUN, Certificate in Software Engineering — ALX Africa) across `/`, `/about/`, `/titus-obinna-mbanu/` (plus static `/titus-mbanu/` redirect), and `Person` JSON-LD.
- [x] **Founder Portrait**: Optimised headshot integrated at `public/founder/titus-obinna-mbanu.jpg`.
- [x] **Official Contact Details**: Verified email (`titusmbanu@gmail.com`), WhatsApp (`2347030616144`), telephone (`+2347030616144`), location (`Lagos, Nigeria`), LinkedIn (`https://www.linkedin.com/in/obinna-mbanu`), and GitHub (`https://github.com/obimiz`) configured and integrated.
- [x] **Live Product & Client URLs**: Configured `https://kibroo.com`, `https://app.kibroo.com`, `https://zeller-resources-electronics-commerce.onrender.com/`, `https://imagegranttech.com/`, and public repo `https://github.com/obimiz/eye-clinic-system-`.

## 2. Remaining Inputs Required Before Public Custom-Domain Launch

- [ ] **Custom Production Domain Override (Optional / Post-Vercel Launch)**: `NEXT_PUBLIC_SITE_URL` defaults to `https://www.obimiz.vercel.app` (or Vercel's `VERCEL_PROJECT_PRODUCTION_URL` during Vercel builds), emitting all 16 absolute `<loc>` URLs in `sitemap.xml`, `Sitemap:` in `robots.txt`, and absolute `og:image`, `twitter:image`, canonical links, and JSON-LD. Once a custom company domain is attached in Vercel, set `NEXT_PUBLIC_SITE_URL` to that exact `https://` origin and trigger a fresh Production redeploy.
- [ ] **Approved Founder Résumé PDF**: Place approved PDF at `public/founder/titus-obinna-mbanu-resume.pdf` and set `resumePath: '/founder/titus-obinna-mbanu-resume.pdf'` in `src/content/founder.ts` (suggested filename `Titus_Obinna_Mbanu_Resume.pdf` is preconfigured).
- [ ] **Genuine Project Screenshots**: Add verified screenshots for Kibroo, Zeller Resources Enterprises, Image Grant Technology, Eye Clinic Management System, Clinic Management System, and approved Kibroo customer implementations to `public/projects/`.

## 3. Engineering, Privacy, Accessibility & QA Gates (Completed)

- [x] `npm run lint` passes with 0 errors and 0 warnings.
- [x] `npm run type-check` (`next typegen && tsc --noEmit`) passes with strict TypeScript.
- [x] `npm run format:check` passes across all repository files.
- [x] `npm test` passes all architecture, WCAG 2.2 AA contrast, approved logo/icon/headshot, founder identity, mobile nav, form, local-font, repository privacy, and sitemap regression tests.
- [x] `npm run build` generates clean offline-capable static export into `out/` using self-hosted SIL OFL 1.1 local fonts.
- [x] `npm run verify:export` passes with 0 broken links, 0 private-repository leaks, 0 stale founder names, 0 heading hierarchy errors, valid `og:image`/`twitter:image`, valid `apple-touch-icon`, valid JSON-LD, and valid `sitemap.xml`.
- [x] `npm audit` reports 0 vulnerabilities across all dependencies.
- [x] No backend, database, auth, CMS, or exposed server secrets exist.

## 4. Hosting, DNS & Post-Launch Verification

- [ ] Connect GitHub repository to approved static host (Cloudflare Pages or Vercel) with build command `npm run build` and output directory `out`.
- [ ] Configure `NEXT_PUBLIC_SITE_URL` and official `NEXT_PUBLIC_*` contact environment variables in the hosting dashboard.
- [ ] Inspect Preview deployment across mobile (`375px`), tablet (`768px`), and desktop (`1280px+`) viewports.
- [ ] Verify `/titus-mbanu/` redirects cleanly to `/titus-obinna-mbanu/`.
- [ ] Test WhatsApp enquiry handoff (`2347030616144`), Email handoff (`titusmbanu@gmail.com`), click-to-call (`+2347030616144`), and all external project/social URLs on a real device.
- [ ] Verify custom 404 page renders on an unknown route (e.g. `/non-existent-route/`).
- [ ] Configure custom domain DNS, enforce HTTPS redirect, and verify security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`).
- [ ] Submit live `sitemap.xml` to Google Search Console and validate `og:image` preview cards and JSON-LD structured data.
