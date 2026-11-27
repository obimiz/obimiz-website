import type { Metadata } from 'next';
import { SITE_METADATA } from '@/content/site';

/**
 * Returns the verified production base URL only when explicitly configured via NEXT_PUBLIC_SITE_URL.
 * Does not invent an unverified domain when absent.
 */
export function getVerifiedSiteUrl(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) {
    return undefined;
  }

  try {
    const parsed = new URL(raw);
    return parsed.origin;
  } catch {
    return undefined;
  }
}

export function normalizeCanonicalPath(path: string): string {
  if (!path || path === '/') {
    return '/';
  }

  const withLeadingSlash = path.startsWith('/') ? path : `/${path}`;
  return withLeadingSlash.endsWith('/') ? withLeadingSlash : `${withLeadingSlash}/`;
}

export function buildAbsoluteOrRelativeUrl(path: string): string {
  const normalizedPath = normalizeCanonicalPath(path);
  const siteUrl = getVerifiedSiteUrl();

  return siteUrl ? `${siteUrl}${normalizedPath}` : normalizedPath;
}

export interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article' | 'profile';
  useAbsoluteTitle?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  type = 'website',
  useAbsoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = buildAbsoluteOrRelativeUrl(path);
  const fullTitle = useAbsoluteTitle ? title : `${title} | ${SITE_METADATA.name}`;

  return {
    title: useAbsoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      locale: SITE_METADATA.locale,
      siteName: SITE_METADATA.name,
      title: fullTitle,
      description,
      url: canonicalUrl,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
    },
  };
}
