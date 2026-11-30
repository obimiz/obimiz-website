import type { MetadataRoute } from 'next';
import { getAllProjectSlugs } from '@/content';
import { getVerifiedSiteUrl, normalizeCanonicalPath } from '@/lib/seo';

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
 * Generates an XML sitemap containing strictly absolute URLs when NEXT_PUBLIC_SITE_URL is configured.
 * Returns an empty valid urlset when no verified production domain is set rather than emitting invalid relative <loc> paths.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getVerifiedSiteUrl();
  if (!siteUrl) {
    return [];
  }

  const lastModified = new Date();

  const baseEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${siteUrl}${normalizeCanonicalPath(route.path)}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const projectEntries: MetadataRoute.Sitemap = getAllProjectSlugs().map((slug) => ({
    url: `${siteUrl}${normalizeCanonicalPath(`/projects/${slug}/`)}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: slug === 'kibroo' ? 0.9 : 0.75,
  }));

  return [...baseEntries, ...projectEntries];
}
