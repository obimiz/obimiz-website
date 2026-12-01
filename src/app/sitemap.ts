import type { MetadataRoute } from 'next';
import { getAllProjectSlugs } from '@/content';
import { buildAbsoluteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

const STATIC_ROUTES: readonly {
  readonly path: string;
  readonly changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  readonly priority: number;
}[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/about/', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/titus-obinna-mbanu/', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/services/', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/projects/', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/contact/', changeFrequency: 'monthly', priority: 0.85 },
];

/**
 * Generates an XML sitemap containing strictly absolute HTTPS production URLs resolved via
 * NEXT_PUBLIC_SITE_URL, Vercel's VERCEL_PROJECT_PRODUCTION_URL, or the centralised default origin.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const baseEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: buildAbsoluteUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const projectEntries: MetadataRoute.Sitemap = getAllProjectSlugs().map((slug) => ({
    url: buildAbsoluteUrl(`/projects/${slug}/`),
    lastModified,
    changeFrequency: 'monthly',
    priority: slug === 'kibroo' ? 0.9 : 0.75,
  }));

  return [...baseEntries, ...projectEntries];
}
