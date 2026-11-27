import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const ROOT = process.cwd();

function readProjectFile(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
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

test('contact configuration avoids fabricated numbers, emails, or social profiles', () => {
  const contactSource = readProjectFile('src/content/contact.ts');
  assert.doesNotMatch(contactSource, /hello@obimiz/i);
  assert.doesNotMatch(contactSource, /\+234\d{7,}/);
  assert.match(contactSource, /NEXT_PUBLIC_CONTACT_EMAIL/);
  assert.match(contactSource, /NEXT_PUBLIC_WHATSAPP_NUMBER/);
  assert.match(contactSource, /encodeURIComponent/);
});

test('testimonials remain empty until genuine approved quotes are added', () => {
  const homeSource = readProjectFile('src/content/home.ts');
  assert.match(homeSource, /APPROVED_TESTIMONIALS:\s*readonly Testimonial\[\]\s*=\s*\[\]/);
});

test('Kibroo and Zeller Resources content preserves mandatory factual disclosures', () => {
  const projectsSource = readProjectFile('src/content/projects.ts');
  assert.match(projectsSource, /FirstBank API integration remains pending/);
  assert.match(projectsSource, /direct partnership between Obimiz and FirstBank/);
  assert.match(projectsSource, /https:\/\/imagegranttech\.com/);
  assert.match(projectsSource, /Kiddies Superstore/);
  assert.match(projectsSource, /REEDIT Supermarket/);
  assert.match(projectsSource, /not represented as verified active individual software accounts/);
});

test('SEO helpers avoid inventing an unverified production domain', () => {
  const seoSource = readProjectFile('src/lib/seo.ts');
  assert.doesNotMatch(seoSource, /https:\/\/obimiz\.com/);
  assert.match(seoSource, /NEXT_PUBLIC_SITE_URL/);
});
