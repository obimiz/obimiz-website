# Obimiz Brand, Founder & Project Assets

Approved public assets live under `public/`:

- **Approved Obimiz logo**: `public/brand/obimiz-logo.png` (configured via `OBIMIZ_BRAND.approvedLogoPath` in `src/content/brand.ts`) — derived browser favicon at `src/app/icon.png`, Apple touch icon at `src/app/apple-icon.png`, and Open Graph image at `public/og-obimiz.png`.
- **Approved founder photograph**: `public/founder/titus-obinna-mbanu.jpg` (configured via `FOUNDER_PROFILE.photoPath` in `src/content/founder.ts`).
- **Founder résumé PDF (pending upload)**: Place approved PDF at `public/founder/titus-obinna-mbanu-resume.pdf` and set `resumePath: '/founder/titus-obinna-mbanu-resume.pdf'` in `src/content/founder.ts` (suggested download filename `Titus_Obinna_Mbanu_Resume.pdf` is preconfigured).
- **Project imagery (pending upload)**: `public/projects/kibroo.png`, `public/projects/zeller-resources.png`, `public/projects/image-grant-technology.png`, etc. -> set `imagePath` / `screenshots` in `src/content/projects.ts`.
