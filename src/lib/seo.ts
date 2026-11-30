import type { Metadata } from 'next';
import { SITE_METADATA } from '@/content/site';

export const DEFAULT_OG_IMAGE = {
  url: '/og-obimiz.png',
  width: 1200,
  height: 630,
  alt: 'Obimiz — We Build Software That Moves Businesses Forward.',
} as const;

/**
 * Returns the verified production base URL when explicitly configured via NEXT_PUBLIC_SITE_URL,
 * or via Vercel's build-time VERCEL_PROJECT_PRODUCTION_URL during live Vercel production builds.
 * Never invents an unverified custom domain or falls back to localhost.
 */
export function getVerifiedSiteUrl(): string | undefined {
  const explicitRaw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercelProdHost =
    process.env.VERCEL === '1' ? process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() : undefined;
  const candidate = explicitRaw || (vercelProdHost ? `https://${vercelProdHost}` : undefined);

  if (!candidate) {
    return undefined;
  }

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return undefined;
    }
    if (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1') {
      return undefined;
    }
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

export function buildAbsoluteAssetUrl(assetPath: string): string {
  const normalizedAsset = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  const siteUrl = getVerifiedSiteUrl();

  return siteUrl ? `${siteUrl}${normalizedAsset}` : normalizedAsset;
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
