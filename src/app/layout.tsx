import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { SiteShell } from '@/components/layout';
import { JsonLd } from '@/components/shared';
import { SITE_METADATA } from '@/content';
import { getVerifiedSiteUrl } from '@/lib/seo';
import { buildOrganizationJsonLd } from '@/lib/structured-data';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: '--font-plus-jakarta',
  subsets: ['latin'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
});

const verifiedSiteUrl = getVerifiedSiteUrl();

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
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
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
