import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve('out');

const EXPECTED_FILES = [
  'index.html',
  'about/index.html',
  'titus-mbanu/index.html',
  'services/index.html',
  'projects/index.html',
  'projects/kibroo/index.html',
  'projects/zeller-resources/index.html',
  'projects/image-grant-technology/index.html',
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
  'icon.svg',
  'manifest.webmanifest',
  '_headers',
];

const FORBIDDEN_PATTERNS = [
  { label: 'Starter template title', regex: /Create Next App/i },
  { label: 'Lorem ipsum placeholder', regex: /lorem ipsum/i },
  { label: 'Fabricated email address', regex: /hello@obimiz\.com/i },
  { label: 'Database connection string', regex: /DATABASE_URL|postgresql:\/\//i },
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

const htmlFiles = walkHtml(OUT_DIR).filter((file) => !file.includes('_not-found'));
const seenTitles = new Map();
let internalLinksChecked = 0;
let externalLinksChecked = 0;
let jsonLdChecked = 0;

for (const file of htmlFiles) {
  const rel = path.relative(OUT_DIR, file);
  const is404 = rel === '404.html' || rel === '404/index.html';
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
  const twitterCardMatch = html.match(/<meta name="twitter:card" content="([^"]+)"/);

  if (!titleMatch) {
    failures.push(`${rel}: missing <title>`);
  } else if (!is404) {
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
  if (!is404 && !canonicalMatch) {
    failures.push(`${rel}: missing canonical link`);
  }
  if (!is404 && !ogTitleMatch) {
    failures.push(`${rel}: missing Open Graph og:title`);
  }
  if (!is404 && !twitterCardMatch) {
    failures.push(`${rel}: missing Twitter card metadata`);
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

  // Forbidden content check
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

// 3. Domain & content integrity assertions
const contentAssertions = [
  {
    file: 'index.html',
    snippets: [
      'We Build Software That Moves Businesses Forward.',
      'Building Software. Transforming Businesses.',
      'not represented as verified active individual software accounts',
      'Kibroo',
      'Zeller Resources',
      'Image Grant Technology',
    ],
  },
  {
    file: 'about/index.html',
    snippets: ['Titus Mbanu', 'Obimiz'],
  },
  {
    file: 'titus-mbanu/index.html',
    snippets: ['Titus Mbanu', 'SaaS Architecture', 'Database Design'],
  },
  {
    file: 'services/index.html',
    snippets: [
      'Business Management Systems',
      'SaaS Product Development',
      'E-commerce Solutions',
      'Custom Software Development',
      'Web &amp; Mobile Application Development',
      'Business Automation &amp; API Integration',
      'Software Maintenance &amp; Support',
      'Technology Consulting',
      'Supermarkets',
      'Cosmetics',
      'Hospitality',
      'Distribution',
    ],
  },
  {
    file: 'projects/kibroo/index.html',
    snippets: [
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
      'FirstBank API integration remains pending',
      'direct partnership between Obimiz and FirstBank',
    ],
  },
  {
    file: 'projects/image-grant-technology/index.html',
    snippets: ['https://imagegranttech.com', 'LED screen', 'digital bell'],
  },
  {
    file: 'contact/index.html',
    snippets: ['Send via WhatsApp', 'Send via Email', 'does not store form submissions'],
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

console.log('ALL STATIC EXPORT, SEO, ACCESSIBILITY & CONTENT CHECKS PASSED (0 issues).');
