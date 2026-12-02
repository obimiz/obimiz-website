import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve('out');

const EXPECTED_FILES = [
  'index.html',
  'about/index.html',
  'titus-obinna-mbanu/index.html',
  'titus-mbanu/index.html',
  'services/index.html',
  'projects/index.html',
  'projects/kibroo/index.html',
  'projects/zeller-resources/index.html',
  'projects/image-grant-technology/index.html',
  'projects/eye-clinic-management-system/index.html',
  'projects/clinic-management-system/index.html',
  'projects/kibroo-cosmetics-business/index.html',
  'projects/kibroo-security-surveillance/index.html',
  'projects/kibroo-kiddies-superstore/index.html',
  'projects/kibroo-reedit-supermarket/index.html',
  'projects/kibroo-lounge-restaurant/index.html',
  'contact/index.html',
  '404.html',
  '404/index.html',
  'sitemap.xml',
  'robots.txt',
  'icon.png',
  'apple-icon.png',
  'brand/obimiz-logo.png',
  'brand/obimiz-logo-light.png',
  'og-obimiz.png',
  'founder/titus-obinna-mbanu.jpg',
  'Kibroo-landingpage.jpg',
  'Zeller-resources.jpg',
  'imagegranttech.jpg',
  'manifest.webmanifest',
  '_headers',
];

const FORBIDDEN_PATTERNS = [
  { label: 'Starter template title', regex: /Create Next App/i },
  { label: 'Lorem ipsum placeholder', regex: /lorem ipsum/i },
  { label: 'Fabricated email address', regex: /hello@obimiz\.com/i },
  { label: 'Outdated contact email address', regex: /founder@kibroo\.com/i },
  { label: 'Outdated founder name without Obinna', regex: /\bTitus Mbanu\b/ },
  { label: 'Database connection string', regex: /DATABASE_URL|postgresql:\/\//i },
  {
    label: 'Localhost or loopback URL in production export',
    regex: /https?:\/\/(?:localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])(?::\d+)?/i,
  },
  { label: 'Private Kibroo repository leak', regex: /business-mangt-sys/i },
  {
    label: 'Private Zeller GitHub repo leak',
    regex: /github\.com\/obimiz\/zeller-resources-electronics-commerce/i,
  },
  {
    label: 'Private Clinic GitHub repo leak',
    regex: /github\.com\/obimiz\/clinic-management-system/i,
  },
];

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtml(full, list);
    } else if (entry.name.endsWith('.html')) {
      list.push(full);
    }
  }
  return list;
}

const failures = [];

if (!fs.existsSync(OUT_DIR)) {
  console.error('ERROR: Static export directory `out/` does not exist. Run `npm run build` first.');
  process.exit(1);
}

// 1. Verify expected routes and static assets exist
for (const relPath of EXPECTED_FILES) {
  if (!fs.existsSync(path.join(OUT_DIR, relPath))) {
    failures.push(`Missing expected static artifact: out/${relPath}`);
  }
}

// 2. Verify no server/API runtime artifacts exist in out/
for (const forbiddenDir of ['api', 'server']) {
  if (fs.existsSync(path.join(OUT_DIR, forbiddenDir))) {
    failures.push(`Unexpected server directory present in static export: out/${forbiddenDir}`);
  }
}

// 3. Verify sitemap.xml contains strictly absolute HTTPS production URLs (never localhost or empty)
const sitemapPath = path.join(OUT_DIR, 'sitemap.xml');
if (fs.existsSync(sitemapPath)) {
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
  const locMatches = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (locMatches.length < 16) {
    failures.push(
      `sitemap.xml expected at least 16 absolute HTTPS URLs, found ${locMatches.length}`,
    );
  }
  for (const loc of locMatches) {
    if (!loc.startsWith('https://')) {
      failures.push(`sitemap.xml contains invalid non-HTTPS <loc> URL: ${loc}`);
    }
    if (/localhost|127\.0\.0\.1|0\.0\.0\.0/i.test(loc)) {
      failures.push(`sitemap.xml contains localhost/loopback <loc> URL: ${loc}`);
    }
  }
}

// 3b. Verify robots.txt emits an absolute HTTPS Sitemap directive (never localhost)
const robotsPath = path.join(OUT_DIR, 'robots.txt');
if (fs.existsSync(robotsPath)) {
  const robotsTxt = fs.readFileSync(robotsPath, 'utf8');
  const sitemapLine = robotsTxt.match(/^Sitemap:\s*(.+)$/m);
  if (!sitemapLine) {
    failures.push('robots.txt is missing an absolute Sitemap directive');
  } else {
    const sitemapUrl = sitemapLine[1].trim();
    if (!sitemapUrl.startsWith('https://') || !sitemapUrl.endsWith('/sitemap.xml')) {
      failures.push(`robots.txt Sitemap directive must be an absolute HTTPS URL: ${sitemapUrl}`);
    }
    if (/localhost|127\.0\.0\.1|0\.0\.0\.0/i.test(sitemapUrl)) {
      failures.push(`robots.txt Sitemap directive contains localhost/loopback URL: ${sitemapUrl}`);
    }
  }
}

const htmlFiles = walkHtml(OUT_DIR).filter((file) => !file.includes('_not-found'));
const seenTitles = new Map();
let internalLinksChecked = 0;
let externalLinksChecked = 0;
let jsonLdChecked = 0;

for (const file of htmlFiles) {
  const rel = path.relative(OUT_DIR, file);
  const is404 = rel === '404.html' || rel === '404/index.html';
  const isLegacyRedirect = rel === 'titus-mbanu/index.html';
  const html = fs.readFileSync(file, 'utf8');

  // Accessibility landmarks & language
  if (!html.includes('<html lang="en"')) {
    failures.push(`${rel}: missing lang="en" on <html>`);
  }
  if (!html.includes('id="main-content"')) {
    failures.push(`${rel}: missing <main id="main-content"> landmark`);
  }
  if (!html.includes('Skip to main content')) {
    failures.push(`${rel}: missing skip-to-content link`);
  }

  // Heading hierarchy check (strictly 1 h1, no skipped heading levels)
  const headingMatches = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  const h1Count = headingMatches.filter((level) => level === 1).length;
  if (h1Count !== 1) {
    failures.push(`${rel}: expected exactly 1 <h1>, found ${h1Count}`);
  }
  for (let i = 1; i < headingMatches.length; i++) {
    const prev = headingMatches[i - 1];
    const curr = headingMatches[i];
    if (curr - prev > 1) {
      failures.push(`${rel}: skipped heading level from <h${prev}> to <h${curr}>`);
      break;
    }
  }

  // SEO Metadata checks
  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  const descMatch = html.match(/<meta name="description" content="([^"]+)"/);
  const canonicalMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
  const ogTitleMatch = html.match(/<meta property="og:title" content="([^"]+)"/);
  const ogUrlMatch = html.match(/<meta property="og:url" content="([^"]+)"/);
  const ogImageMatch = html.match(/<meta property="og:image" content="([^"]+)"/);
  const twitterCardMatch = html.match(/<meta name="twitter:card" content="([^"]+)"/);
  const twitterImageMatch = html.match(/<meta name="twitter:image" content="([^"]+)"/);
  const appleIconMatch = html.match(/<link rel="apple-touch-icon"/);

  if (!titleMatch) {
    failures.push(`${rel}: missing <title>`);
  } else if (!is404 && !isLegacyRedirect) {
    if (seenTitles.has(titleMatch[1])) {
      failures.push(
        `${rel}: duplicate <title> "${titleMatch[1]}" also used on ${seenTitles.get(titleMatch[1])}`,
      );
    }
    seenTitles.set(titleMatch[1], rel);
  }
  if (!descMatch) {
    failures.push(`${rel}: missing meta description`);
  }
  if (!is404) {
    if (!canonicalMatch) {
      failures.push(`${rel}: missing canonical link`);
    } else if (!canonicalMatch[1].startsWith('https://')) {
      failures.push(`${rel}: canonical link must be an absolute HTTPS URL (${canonicalMatch[1]})`);
    }
  }
  if (!is404 && !isLegacyRedirect && !ogTitleMatch) {
    failures.push(`${rel}: missing Open Graph og:title`);
  }
  if (!is404 && !isLegacyRedirect) {
    if (!ogUrlMatch) {
      failures.push(`${rel}: missing Open Graph og:url`);
    } else if (!ogUrlMatch[1].startsWith('https://')) {
      failures.push(`${rel}: og:url must be an absolute HTTPS URL (${ogUrlMatch[1]})`);
    }
  }
  if (!is404 && !isLegacyRedirect) {
    if (!ogImageMatch) {
      failures.push(`${rel}: missing Open Graph og:image`);
    } else if (!ogImageMatch[1].startsWith('https://')) {
      failures.push(`${rel}: og:image must be an absolute HTTPS URL (${ogImageMatch[1]})`);
    }
  }
  if (!is404 && !isLegacyRedirect && !twitterCardMatch) {
    failures.push(`${rel}: missing Twitter card metadata`);
  }
  if (!is404 && !isLegacyRedirect) {
    if (!twitterImageMatch) {
      failures.push(`${rel}: missing Twitter image metadata`);
    } else if (!twitterImageMatch[1].startsWith('https://')) {
      failures.push(
        `${rel}: twitter:image must be an absolute HTTPS URL (${twitterImageMatch[1]})`,
      );
    }
  }
  if (!appleIconMatch) {
    failures.push(`${rel}: missing apple-touch-icon link`);
  }

  // JSON-LD validation
  const jsonLdRegex = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  let jsonMatch;
  while ((jsonMatch = jsonLdRegex.exec(html)) !== null) {
    try {
      const parsed = JSON.parse(jsonMatch[1]);
      if (!parsed['@context'] || !parsed['@type']) {
        failures.push(`${rel}: JSON-LD missing @context or @type`);
      }
      jsonLdChecked++;
    } catch (error) {
      failures.push(`${rel}: invalid JSON-LD (${error.message})`);
    }
  }

  // Image alt checks
  const imgRegex = /<img\b[^>]*>/g;
  let imgMatch;
  while ((imgMatch = imgRegex.exec(html)) !== null) {
    if (!/\balt="[^"]+"/.test(imgMatch[0])) {
      failures.push(`${rel}: <img> missing descriptive alt attribute`);
    }
  }

  // Forbidden content & private repo leak checks
  for (const rule of FORBIDDEN_PATTERNS) {
    if (rule.regex.test(html)) {
      failures.push(`${rel}: matched forbidden pattern (${rule.label})`);
    }
  }

  // Link checks (internal routes, same-page & cross-page anchors, external rel security)
  const anchorRegex = /<a\b[^>]*href="([^"]+)"[^>]*>/g;
  let anchorMatch;
  while ((anchorMatch = anchorRegex.exec(html)) !== null) {
    const tag = anchorMatch[0];
    const href = anchorMatch[1];

    if (href.startsWith('http://') || href.startsWith('https://')) {
      externalLinksChecked++;
      if (tag.includes('target="_blank"') && !tag.includes('noopener')) {
        failures.push(`${rel}: external link ${href} with target="_blank" missing rel="noopener"`);
      }
      continue;
    }

    if (href.startsWith('mailto:') || href.startsWith('tel:')) {
      continue;
    }

    internalLinksChecked++;

    if (href.startsWith('#')) {
      const targetId = href.slice(1);
      if (!html.includes(`id="${targetId}"`)) {
        failures.push(`${rel}: broken same-page anchor ${href}`);
      }
      continue;
    }

    if (href.startsWith('/')) {
      const [cleanPath, hashPart] = href.split('#');
      const pathWithoutQuery = cleanPath.split('?')[0];
      if (pathWithoutQuery.startsWith('/_next/')) {
        continue;
      }

      const directFile = path.join(OUT_DIR, pathWithoutQuery.replace(/^\/+/, ''));
      const htmlTarget =
        pathWithoutQuery === '/'
          ? path.join(OUT_DIR, 'index.html')
          : path.join(OUT_DIR, pathWithoutQuery.replace(/^\/|\/$/g, ''), 'index.html');

      if (!fs.existsSync(htmlTarget) && !fs.existsSync(directFile)) {
        failures.push(`${rel}: broken internal link ${href}`);
      } else if (hashPart && fs.existsSync(htmlTarget)) {
        const targetHtml = fs.readFileSync(htmlTarget, 'utf8');
        if (!targetHtml.includes(`id="${hashPart}"`)) {
          failures.push(`${rel}: broken cross-page anchor ${href}`);
        }
      }
    }
  }
}

// 4. Domain & content integrity assertions
const contentAssertions = [
  {
    file: 'index.html',
    snippets: [
      'Software Built for',
      'Business Growth.',
      'Start a Project',
      'Explore Our Work',
      '4 Years',
      '5 Businesses',
      '9+ Branches',
      '3 Cities',
      'Custom Software Development',
      'SaaS Development',
      'Website Development',
      'Mobile Applications',
      'E-Commerce Solutions',
      'Business Automation',
      'Kibroo',
      'Zeller Resources Enterprises',
      'Image Grant Technology',
      '/Kibroo-landingpage.jpg',
      '/Zeller-resources.jpg',
      '/imagegranttech.jpg',
      'Have a project in mind?',
      '/brand/obimiz-logo.png',
      '/brand/obimiz-logo-light.png',
      'Titus Obinna Mbanu',
      '/founder/titus-obinna-mbanu.jpg',
      'titusmbanu@gmail.com',
      'Lagos, Nigeria',
      '+2347030616144',
    ],
  },
  {
    file: 'about/index.html',
    snippets: [
      'Titus Obinna Mbanu',
      'Founder &amp; Software Engineer, Obimiz',
      '4 years in software development and engineering',
      'B.Sc. in Communication Technology',
      'National Open University of Nigeria',
      'Certificate in Software Engineering',
      'ALX Africa',
      '/founder/titus-obinna-mbanu.jpg',
      '/titus-obinna-mbanu/',
    ],
  },
  {
    file: 'titus-obinna-mbanu/index.html',
    snippets: [
      'Titus Obinna Mbanu',
      'Founder &amp; Software Engineer, Obimiz',
      '4 years in software development and engineering',
      'B.Sc. in Communication Technology',
      'National Open University of Nigeria',
      'Certificate in Software Engineering',
      'ALX Africa',
      '/founder/titus-obinna-mbanu.jpg',
      'https://www.linkedin.com/in/obinna-mbanu',
      'https://github.com/obimiz',
      'titusmbanu@gmail.com',
    ],
  },
  {
    file: 'titus-mbanu/index.html',
    snippets: ['http-equiv="refresh"', '/titus-obinna-mbanu/', 'Titus Obinna Mbanu'],
  },
  {
    file: 'services/index.html',
    snippets: [
      'Custom Software Development',
      'SaaS Development',
      'Website Development',
      'Mobile Applications',
      'E-Commerce Solutions',
      'Business Automation',
      'Discovery',
      'Design',
      'Development',
      'Launch &amp; Support',
      'healthcare',
    ],
  },
  {
    file: 'projects/index.html',
    snippets: [
      'Live Proprietary Products',
      'Completed Client Projects',
      'Products in Development',
      'Business Implementation Case Studies',
      'Eye Clinic Management System',
      'Clinic Management System',
    ],
  },
  {
    file: 'projects/kibroo/index.html',
    snippets: [
      'https://kibroo.com',
      'https://app.kibroo.com',
      'expanding ERP-style capabilities',
      'Payroll Management',
      'Staff Wallet Management',
      'Multi-Branch Cosmetics Business',
      'Security &amp; Surveillance Equipment Business',
      'Kiddies Superstore',
      'REEDIT Supermarket',
      'Lounge &amp; Restaurant Business',
      'not represented as verified active individual software accounts',
    ],
  },
  {
    file: 'projects/zeller-resources/index.html',
    snippets: [
      'https://zeller-resources-electronics-commerce.onrender.com/',
      'FirstBank API integration remains pending',
      'direct partnership between Obimiz and FirstBank',
    ],
  },
  {
    file: 'projects/image-grant-technology/index.html',
    snippets: ['https://imagegranttech.com/', 'LED screen', 'digital bell'],
  },
  {
    file: 'projects/eye-clinic-management-system/index.html',
    snippets: [
      'https://github.com/obimiz/eye-clinic-system-',
      '~80% (Founder-reported estimate)',
      'In Development',
      'no existing healthcare customers are claimed',
    ],
  },
  {
    file: 'projects/clinic-management-system/index.html',
    snippets: [
      '40–50% (Founder-reported estimate)',
      'In Development',
      'Proprietary source code maintained privately by Obimiz.',
      'no existing healthcare customers are claimed',
    ],
  },
  {
    file: 'contact/index.html',
    snippets: [
      'Let&#x27;s Build Something Great Together',
      'What Happens Next?',
      'Initial Consultation',
      'Solution &amp; Proposal',
      'Project Kickoff',
      'titusmbanu@gmail.com',
      'Lagos, Nigeria',
      '+2347030616144',
      'https://wa.me/2347030616144',
      'https://www.linkedin.com/in/obinna-mbanu',
      'https://github.com/obimiz',
      'Send via WhatsApp',
      'Send via Email',
      'Preview your enquiry',
      'Your enquiry will open in WhatsApp or your email application for you to review and send.',
    ],
  },
];

for (const assertion of contentAssertions) {
  const target = path.join(OUT_DIR, assertion.file);
  if (!fs.existsSync(target)) {
    continue;
  }
  const html = fs.readFileSync(target, 'utf8');
  for (const snippet of assertion.snippets) {
    if (!html.includes(snippet)) {
      failures.push(`${assertion.file}: missing expected verified content "${snippet}"`);
    }
  }
}

console.log(
  `Static export verification summary: ${htmlFiles.length} HTML pages, ${internalLinksChecked} internal links, ${externalLinksChecked} external links, ${jsonLdChecked} JSON-LD blocks.`,
);

if (failures.length > 0) {
  console.error(`\nFAILED (${failures.length} issues):`);
  for (const failure of failures) {
    console.error(` - ${failure}`);
  }
  process.exit(1);
}

console.log('ALL STATIC EXPORT, SEO, ACCESSIBILITY, PRIVACY & CONTENT CHECKS PASSED (0 issues).');
