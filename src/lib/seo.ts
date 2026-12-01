import type { Metadata } from 'next';
import { SITE_METADATA } from '@/content/site';

/**
 * Centralised default production origin for Obimiz.
 * Overridable at build time via NEXT_PUBLIC_SITE_URL (and Vercel's VERCEL_PROJECT_PRODUCTION_URL).
 */
export const DEFAULT_PRODUCTION_SITE_URL = 'https://www.obimiz.vercel.app';

export const DEFAULT_OG_IMAGE = {
  url: '/og-obimiz.png',
  width: 1200,
  height: 630,
  alt: 'Obimiz — We Build Software That Moves Businesses Forward.',
} as const;

function isLocalHostname(hostname: string): boolean {
  const normalized = hostname.toLowerCase();
  return (
    normalized === 'localhost' ||
    normalized.endsWith('.localhost') ||
    normalized === '127.0.0.1' ||
    normalized.startsWith('127.') ||
    normalized === '0.0.0.0' ||
    normalized === '::1' ||
    normalized === '[::1]'
  );
}

function parseProductionOrigin(rawUrl: string | undefined): string | undefined {
  const trimmed = rawUrl?.trim();
  if (!trimmed) {
    return undefined;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') {
      return undefined;
    }
    if (isLocalHostname(parsed.hostname)) {
      return undefined;
    }
    return parsed.origin;
  } catch {
    return undefined;
  }
}

/**
 * Resolves the canonical production site origin in priority order:
 * 1. Explicit NEXT_PUBLIC_SITE_URL (HTTPS, non-localhost)
 * 2. Vercel's VERCEL_PROJECT_PRODUCTION_URL during live Vercel builds (HTTPS, non-localhost)
 * 3. Centralised DEFAULT_PRODUCTION_SITE_URL fallback
 *
 * Strictly rejects localhost, loopback addresses, and non-HTTPS URLs so localhost never
 * leaks into production metadata, canonical links, Open Graph images, sitemap.xml, or robots.txt.
 */
export function getSiteUrl(): string {
  const explicitOrigin = parseProductionOrigin(process.env.NEXT_PUBLIC_SITE_URL);
  if (explicitOrigin) {
    return explicitOrigin;
  }

  const vercelProdHost =
    process.env.VERCEL === '1' ? process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() : undefined;
  const vercelCandidate = vercelProdHost
    ? /^https?:\/\//i.test(vercelProdHost)
      ? vercelProdHost
      : `https://${vercelProdHost}`
    : undefined;
  const vercelOrigin = parseProductionOrigin(vercelCandidate);
  if (vercelOrigin) {
    return vercelOrigin;
  }

  return DEFAULT_PRODUCTION_SITE_URL;
}

export function getMetadataBase(): URL {
  return new URL(getSiteUrl());
}

export function normalizeCanonicalPath(path: string): string {
  if (!path || path === '/') {
    return '/';
  }

  const withLeadingSlash = path.startsWith('/') ? path : `/${path}`;
  return withLeadingSlash.endsWith('/') ? withLeadingSlash : `${withLeadingSlash}/`;
}

export function buildAbsoluteUrl(path: string): string {
  const normalizedPath = normalizeCanonicalPath(path);
  return `${getSiteUrl()}${normalizedPath}`;
}

export function buildAbsoluteAssetUrl(assetPath: string): string {
  const normalizedAsset = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  return `${getSiteUrl()}${normalizedAsset}`;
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
  const canonicalUrl = buildAbsoluteUrl(path);
  const fullTitle = useAbsoluteTitle ? title : `${title} | ${SITE_METADATA.name}`;
  const ogImageUrl = buildAbsoluteAssetUrl(DEFAULT_OG_IMAGE.url);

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
      images: [
        {
          url: ogImageUrl,
          width: DEFAULT_OG_IMAGE.width,
          height: DEFAULT_OG_IMAGE.height,
          alt: DEFAULT_OG_IMAGE.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImageUrl],
    },
  };
}
