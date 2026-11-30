import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { SiteShell } from '@/components/layout';
import { JsonLd } from '@/components/shared';
import { SITE_METADATA } from '@/content';
import { buildAbsoluteAssetUrl, DEFAULT_OG_IMAGE, getVerifiedSiteUrl } from '@/lib/seo';
import { buildOrganizationJsonLd } from '@/lib/structured-data';
import './globals.css';

// Self-hosted SIL OFL 1.1 licensed variable fonts (zero build-time Google Fonts network dependency)
const inter = localFont({
  src: '../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  variable: '--font-inter',
  display: 'swap',
  weight: '100 900',
});

const plusJakartaSans = localFont({
  src: '../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2',
  variable: '--font-plus-jakarta',
  display: 'swap',
  weight: '200 800',
});

const jetbrainsMono = localFont({
  src: '../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
  variable: '--font-jetbrains-mono',
  display: 'swap',
  weight: '100 800',
});

const verifiedSiteUrl = getVerifiedSiteUrl();
const ogImageUrl = buildAbsoluteAssetUrl(DEFAULT_OG_IMAGE.url);

export const metadata: Metadata = {
  ...(verifiedSiteUrl ? { metadataBase: new URL(verifiedSiteUrl) } : {}),
  title: {
    default: SITE_METADATA.title,
    template: SITE_METADATA.titleTemplate,
  },
  description: SITE_METADATA.description,
  applicationName: SITE_METADATA.name,
  authors: [{ name: SITE_METADATA.name }],
  creator: SITE_METADATA.name,
  publisher: SITE_METADATA.name,
  openGraph: {
    type: 'website',
    locale: SITE_METADATA.locale,
    siteName: SITE_METADATA.name,
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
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
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    images: [ogImageUrl],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#1d4ed8',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="bg-background text-foreground flex min-h-full flex-col font-sans">
        <JsonLd data={buildOrganizationJsonLd()} />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
