import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const ROOT = process.cwd();

function readProjectFile(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

function walkFiles(dir, list = []) {
  if (!fs.existsSync(dir)) {
    return list;
  }
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, list);
    } else if (/\.(ts|tsx|md|json|html|txt|xml)$/.test(entry.name)) {
      list.push(full);
    }
  }
  return list;
}

function readPngDimensions(relPath) {
  const buf = fs.readFileSync(path.join(ROOT, relPath));
  assert.equal(buf.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${relPath} must be PNG`);
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
  };
}

function contrastRatio(hexA, hexB) {
  const toLuminance = (hex) => {
    const num = Number.parseInt(hex.replace('#', ''), 16);
    const channels = [(num >> 16) & 255, (num >> 8) & 255, num & 255].map((c) => {
      const s = c / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  };
  const l1 = toLuminance(hexA);
  const l2 = toLuminance(hexB);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function extractCssVar(css, varName) {
  const match = css.match(new RegExp(`${varName}:\\s*(#[0-9a-fA-F]{6})`));
  assert.ok(match, `Missing CSS custom property ${varName} in src/app/globals.css`);
  return match[1];
}

test('next.config.ts enforces frontend-only static export without server-only flags', () => {
  const config = readProjectFile('next.config.ts');
  assert.match(config, /output:\s*'export'/);
  assert.match(config, /unoptimized:\s*true/);
  assert.doesNotMatch(config, /cacheComponents/);
  assert.doesNotMatch(config, /partialPrefetching/);
});

test('repository contains no backend, database, auth, or API route handlers', () => {
  assert.equal(fs.existsSync(path.join(ROOT, 'src/services')), false);
  assert.equal(fs.existsSync(path.join(ROOT, 'src/app/api')), false);
  assert.equal(fs.existsSync(path.join(ROOT, 'prisma')), false);

  const pkg = JSON.parse(readProjectFile('package.json'));
  const allDeps = { ...pkg.dependencies, ...pkg.devDependencies };
  for (const forbidden of ['prisma', '@prisma/client', 'next-auth', 'pg', 'mongoose']) {
    assert.equal(forbidden in allDeps, false, `Unexpected backend dependency: ${forbidden}`);
  }
});

test('M-1: brand and semantic token pairs meet WCAG 2.2 AA contrast (>= 4.5:1)', () => {
  const css = readProjectFile('src/app/globals.css');
  const brandBlue = extractCssVar(css, '--brand-blue');
  const brandBlueSoft = extractCssVar(css, '--brand-blue-soft');
  const brandNavy = extractCssVar(css, '--brand-navy');
  const brandNavyMuted = extractCssVar(css, '--brand-navy-muted');
  const background = extractCssVar(css, '--background');
  const mutedFg = extractCssVar(css, '--muted-foreground');
  const success = extractCssVar(css, '--success');
  const successSoft = extractCssVar(css, '--success-soft');
  const warning = extractCssVar(css, '--warning');
  const warningSoft = extractCssVar(css, '--warning-soft');
  const destructive = extractCssVar(css, '--destructive');

  assert.equal(success.toLowerCase(), '#047857');

  const pairs = [
    ['brand-navy on white', brandNavy, background],
    ['muted-foreground on white', mutedFg, background],
    ['brand-blue on white', brandBlue, background],
    ['brand-blue on brand-blue-soft', brandBlue, brandBlueSoft],
    ['brand-navy-muted on brand-navy', brandNavyMuted, brandNavy],
    ['success on success-soft', success, successSoft],
    ['warning on warning-soft', warning, warningSoft],
    ['destructive on white', destructive, background],
  ];

  for (const [label, fg, bg] of pairs) {
    const ratio = contrastRatio(fg, bg);
    assert.ok(
      ratio >= 4.5,
      `WCAG AA contrast failed for ${label}: ${ratio.toFixed(2)}:1 (< 4.5:1)`,
    );
  }
});

test('Approved Brand Logo, Dark-Surface Logo, Favicon, Apple Icon, OG Image & Founder Headshot exist with valid dimensions', () => {
  const logo = readPngDimensions('public/brand/obimiz-logo.png');
  assert.ok(logo.width >= 600 && logo.height >= 150, 'Approved Obimiz logo PNG must be crisp');

  const darkLogo = readPngDimensions('public/brand/obimiz-logo-light.png');
  assert.ok(
    darkLogo.width >= 600 && darkLogo.height >= 150,
    'Dark-surface Obimiz logo PNG must be crisp',
  );

  const favicon = readPngDimensions('src/app/icon.png');
  assert.deepEqual(favicon, { width: 64, height: 64 });

  const apple = readPngDimensions('src/app/apple-icon.png');
  assert.deepEqual(apple, { width: 180, height: 180 });

  const og = readPngDimensions('public/og-obimiz.png');
  assert.deepEqual(og, { width: 1200, height: 630 });

  assert.equal(
    fs.existsSync(path.join(ROOT, 'src/app/icon.svg')),
    false,
    'Remove temporary icon.svg',
  );

  const headshotPath = path.join(ROOT, 'public/founder/titus-obinna-mbanu.jpg');
  assert.equal(fs.existsSync(headshotPath), true, 'Missing public/founder/titus-obinna-mbanu.jpg');
  const headshotBytes = fs.statSync(headshotPath).size;
  assert.ok(headshotBytes > 10_000 && headshotBytes < 300_000, 'Headshot should be web-optimised');
});

test('Founder identity uses Titus Obinna Mbanu with verified credentials and /titus-obinna-mbanu route', () => {
  const founderSource = readProjectFile('src/content/founder.ts');
  assert.match(founderSource, /name:\s*'Titus Obinna Mbanu'/);
  assert.match(founderSource, /4 years in software development and engineering/);
  assert.match(founderSource, /B\.Sc\. in Communication Technology/);
  assert.match(founderSource, /National Open University of Nigeria/);
  assert.match(founderSource, /Certificate in Software Engineering/);
  assert.match(founderSource, /ALX Africa/);
  assert.match(founderSource, /photoPath:\s*'\/founder\/titus-obinna-mbanu\.jpg'/);
  assert.match(founderSource, /resumeDownloadFilename:\s*'Titus_Obinna_Mbanu_Resume\.pdf'/);
  assert.match(founderSource, /portfolioPath:\s*'\/titus-obinna-mbanu\/'/);

  // Ensure no stale "Titus Mbanu" references remain in src/
  for (const file of walkFiles(path.join(ROOT, 'src'))) {
    const content = fs.readFileSync(file, 'utf8');
    assert.doesNotMatch(
      content,
      /\bTitus Mbanu\b/,
      `Outdated founder name "Titus Mbanu" found in ${path.relative(ROOT, file)}`,
    );
  }
});

test('M-3: mobile navigation restores focus on Escape and synchronises with pathname', () => {
  const headerSource = readProjectFile('src/components/layout/site-header.tsx');
  assert.match(headerSource, /toggleButtonRef/);
  assert.match(headerSource, /toggleButtonRef\.current\?\.focus\(\)/);
  assert.match(headerSource, /event\.key === 'Escape'/);
  assert.match(headerSource, /trackedPathname !== pathname/);
  assert.match(headerSource, /aria-modal="true"/);
});

test('M-4 & official contact config: approved channels configured, Enter validates without launching email', () => {
  const formSource = readProjectFile('src/features/contact/project-enquiry-form.tsx');
  assert.match(formSource, /handleExplicitValidate\(\)/);
  assert.doesNotMatch(
    formSource,
    /onSubmit=\{\([^)]*\)\s*=>\s*\{[\s\S]{0,80}handleDispatch\('email'\)/,
  );
  assert.match(formSource, /disabled=\{!CONTACT_AVAILABILITY\.whatsappReady\}/);
  assert.match(formSource, /disabled=\{!CONTACT_AVAILABILITY\.emailReady\}/);

  const contactSource = readProjectFile('src/content/contact.ts');
  assert.doesNotMatch(contactSource, /hello@obimiz/i);
  assert.doesNotMatch(contactSource, /founder@kibroo\.com/i);
  assert.match(contactSource, /titusmbanu@gmail\.com/);
  assert.match(contactSource, /location:\s*'Lagos, Nigeria'/);
  assert.match(contactSource, /2347030616144/);
  assert.match(contactSource, /\+2347030616144/);
  assert.match(contactSource, /https:\/\/www\.linkedin\.com\/in\/obinna-mbanu/);
  assert.match(contactSource, /https:\/\/github\.com\/obimiz/);
  assert.match(contactSource, /validateContactEmail/);
  assert.match(contactSource, /validateWhatsAppDigits/);
  assert.match(contactSource, /encodeURIComponent/);
});

test('L-2: layout uses self-hosted SIL OFL local fonts with zero build-time Google Fonts fetch', () => {
  const layoutSource = readProjectFile('src/app/layout.tsx');
  assert.match(layoutSource, /from 'next\/font\/local'/);
  assert.doesNotMatch(layoutSource, /from 'next\/font\/google'/);

  for (const fontPath of [
    'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
    'node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2',
    'node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
  ]) {
    assert.equal(fs.existsSync(path.join(ROOT, fontPath)), true, `Missing local font: ${fontPath}`);
  }
});

test('repository privacy: private repository names and URLs are never exposed in src/ or docs/', () => {
  const privateRepoPatterns = [
    /business-mangt-sys/i,
    /github\.com\/obimiz\/zeller-resources-electronics-commerce/i,
    /github\.com\/obimiz\/clinic-management-system/i,
  ];

  const scannedFiles = [
    ...walkFiles(path.join(ROOT, 'src')),
    ...walkFiles(path.join(ROOT, 'docs')),
  ];
  for (const file of scannedFiles) {
    const content = fs.readFileSync(file, 'utf8');
    for (const pattern of privateRepoPatterns) {
      assert.doesNotMatch(
        content,
        pattern,
        `Private repository identifier exposed in ${path.relative(ROOT, file)}`,
      );
    }
  }
});

test('sitemap emits absolute production URLs and uses /titus-obinna-mbanu/', () => {
  const sitemapSource = readProjectFile('src/app/sitemap.ts');
  assert.match(sitemapSource, /buildAbsoluteUrl/);
  assert.match(sitemapSource, /\/titus-obinna-mbanu\//);
  assert.doesNotMatch(sitemapSource, /\/titus-mbanu\//);

  const robotsSource = readProjectFile('src/app/robots.ts');
  assert.match(robotsSource, /getSiteUrl\(\)/);
  assert.match(robotsSource, /sitemap:\s*`\$\{siteUrl\}\/sitemap\.xml`/);
});

test('testimonials remain empty until genuine approved quotes are added', () => {
  const homeSource = readProjectFile('src/content/home.ts');
  assert.match(homeSource, /APPROVED_TESTIMONIALS:\s*readonly Testimonial\[\]\s*=\s*\[\]/);
});

test('portfolio covers all 4 categories, Kibroo updates, live links, and Products in Development disclosures', () => {
  const projectsSource = readProjectFile('src/content/projects.ts');
  assert.match(projectsSource, /Live Proprietary Products/);
  assert.match(projectsSource, /Completed Client Projects/);
  assert.match(projectsSource, /Products in Development/);
  assert.match(projectsSource, /Business Implementation Case Studies/);
  assert.match(projectsSource, /https:\/\/kibroo\.com/);
  assert.match(projectsSource, /https:\/\/app\.kibroo\.com/);
  assert.match(projectsSource, /Payroll Management/);
  assert.match(projectsSource, /Staff Wallet Management/);
  assert.match(projectsSource, /Credit & Debtor Management/);
  assert.match(projectsSource, /Expense Management/);
  assert.match(projectsSource, /https:\/\/zeller-resources-electronics-commerce\.onrender\.com\//);
  assert.match(projectsSource, /FirstBank API integration remains pending/);
  assert.match(projectsSource, /direct partnership between Obimiz and FirstBank/);
  assert.match(projectsSource, /https:\/\/imagegranttech\.com\//);
  assert.match(projectsSource, /https:\/\/github\.com\/obimiz\/eye-clinic-system-/);
  assert.match(projectsSource, /Clinic Management System/);
  assert.match(projectsSource, /Kiddies Superstore/);
  assert.match(projectsSource, /REEDIT Supermarket/);
  assert.match(projectsSource, /not represented as verified active individual software accounts/);
});

test('SEO helpers centralise production URL, configure metadataBase, and prevent localhost leaks', () => {
  const seoSource = readProjectFile('src/lib/seo.ts');
  assert.doesNotMatch(seoSource, /https:\/\/obimiz\.com/);
  assert.match(seoSource, /DEFAULT_PRODUCTION_SITE_URL\s*=\s*'https:\/\/www\.obimiz\.vercel\.app'/);
  assert.match(seoSource, /NEXT_PUBLIC_SITE_URL/);
  assert.match(seoSource, /VERCEL_PROJECT_PRODUCTION_URL/);
  assert.match(seoSource, /isLocalHostname/);
  assert.match(seoSource, /parsed\.protocol !== 'https:'/);
  assert.match(seoSource, /\/og-obimiz\.png/);

  const layoutSource = readProjectFile('src/app/layout.tsx');
  assert.match(layoutSource, /metadataBase:\s*getMetadataBase\(\)/);

  const vercelConfig = JSON.parse(readProjectFile('vercel.json'));
  assert.equal(vercelConfig.buildCommand, 'npm run build');
  assert.equal(vercelConfig.trailingSlash, true);
});
