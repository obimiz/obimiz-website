# Content Maintenance Guide

All website copy, services, case studies, founder details, and contact channels live in strictly typed local TypeScript files under `src/content/`. No database or CMS is required.

After any content update, always verify with:

```bash
npm run format && npm run lint && npm run type-check && npm test && npm run build && npm run verify:export
```

---

## 1. Updating Company Identity & Logo

- **File**: `src/content/brand.ts`
- **Logo asset**: Place the approved logo file in `public/brand/` (for example `public/brand/obimiz-logo.svg`) and set:
  ```ts
  approvedLogoPath: '/brand/obimiz-logo.svg',
  ```
- `BrandLogo` (`src/components/shared/brand-logo.tsx`) switches automatically from the geometric vector mark to the approved logo file.

## 2. Updating Services & Industry Solutions

- **Homepage summary cards**: `CORE_OFFERING_PILLARS` in `src/content/brand.ts`.
- **Full `/services` catalogue (8 practice areas)**: `DETAILED_SERVICES` in `src/content/services.ts`. Each entry defines `challenges`, `solutions`, `deliverables`, and `relevantExperience`.
- **Demonstrated sector experience**: `SECTOR_EXPERIENCE` in `src/content/services.ts`.
- **Engagement models**: `ENGAGEMENT_APPROACH` in `src/content/services.ts`.

## 3. Updating Projects, Case Studies & Customer Statistics

- **File**: `src/content/projects.ts` and `src/content/home.ts`
- **Adding or editing a project**: Update `PROJECT_CASE_STUDIES` in `src/content/projects.ts`. Because `/projects/[slug]` uses `generateStaticParams()` reading directly from `PROJECT_CASE_STUDIES`, adding a new entry automatically generates a new static route at `/projects/<slug>/` and adds it to `sitemap.xml` on the next build.
- **Updating Kibroo customer statistics**:
  - Update `TRACTION_STATS` and `TRACTION_DISCLOSURE_NOTE` in `src/content/home.ts`.
  - Update `KIBROO_CUSTOMER_IMPLEMENTATIONS` and Kibroo's `keyFacts` in `src/content/projects.ts`.
  - **Accuracy rule**: Always distinguish reported business staff/user headcount from verified active individual software accounts.
- **Updating Zeller Resources API status**: Once FirstBank API integration is completed and verified, update `status`, `statusTone`, `technicalNote`, and `importantNotices` in `src/content/projects.ts` (and keep non-partnership clarity accurate).

## 4. Updating Founder Profile, Portrait & Résumé

- **File**: `src/content/founder.ts`
- **Portrait**: Optimised founder headshot is integrated at `public/founder/titus-obinna-mbanu.jpg`.
- **Résumé**: Place the approved PDF at `public/founder/titus-obinna-mbanu-resume.pdf` and set `resumePath: '/founder/titus-obinna-mbanu-resume.pdf'`. The homepage, `/about/`, and `/titus-obinna-mbanu/` automatically switch from "Request Résumé" to a direct PDF download (`Titus_Obinna_Mbanu_Resume.pdf`).
- **External links**: Verified GitHub, LinkedIn, and email URLs flow automatically from `CONTACT_CONFIG`.

## 5. Updating Contact Details

- **Preferred (Environment Variables)**: Set `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_GITHUB_URL`, and `NEXT_PUBLIC_LINKEDIN_URL` in your hosting provider (see `.env.example`).
- **Or direct config**: Update `CONTACT_CONFIG` in `src/content/contact.ts`.
- `/contact` direct links (`wa.me`, `mailto:`, `tel:`), the WhatsApp/Email enquiry builder, and JSON-LD `Organization` metadata update automatically.

## 6. Adding Project Screenshots & Approved Testimonials

- **Project screenshots**: Place optimised `.webp` or `.png` screenshots (recommended 1600×1000, < 250 KB each) in `public/projects/`, then add entries to `coverImagePath` and `screenshots` in `src/content/projects.ts` with descriptive `alt` text and captions.
- **Testimonials**: Only add genuine, client-approved testimonials to `APPROVED_TESTIMONIALS` in `src/content/home.ts` (each entry requires `approved: true`). `TestimonialsSection` activates automatically on the homepage once entries exist.
