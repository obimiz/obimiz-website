import type { Metadata } from 'next';
import { SITE_METADATA } from '@/content';
import {
  AboutIntroSection,
  FeaturedProjectsSection,
  FinalCTASection,
  HeroSection,
  ServicesSection,
  TractionSection,
} from '@/features/home';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
  path: '/',
  useAbsoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TractionSection />
      <ServicesSection />
      <FeaturedProjectsSection />
      <AboutIntroSection />
      <FinalCTASection />
    </>
  );
}
