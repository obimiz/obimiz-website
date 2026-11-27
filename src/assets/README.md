# Obimiz Brand, Founder & Project Assets

Store approved source assets here, and place web-ready public files under `public/`:

- **Brand logo**: `public/brand/obimiz-logo.svg` (or PNG) -> set `approvedLogoPath` in `src/content/brand.ts`.
- **Founder photograph**: `public/founder/titus-mbanu.jpg` (or WebP/PNG) -> set `photoPath` in `src/content/founder.ts`.
- **Founder résumé**: `public/founder/titus-mbanu-resume.pdf` -> set `resumePath` in `src/content/founder.ts`.
- **Project imagery**: `public/projects/kibroo.png`, `public/projects/zeller-resources.png`, `public/projects/image-grant-technology.png` -> set `imagePath` on each entry in `src/content/projects.ts`.

All components fall back cleanly to brand-consistent architectural views until approved files are provided.
