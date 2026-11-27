import type { Metadata } from 'next';
import { JsonLd } from '@/components/shared';
import {
  FounderContactSection,
  FounderExperienceSection,
  FounderHeroSection,
  FounderSkillsSection,
} from '@/features/founder';
import { buildPageMetadata } from '@/lib/seo';
import { buildPersonJsonLd } from '@/lib/structured-data';

export const metadata: Metadata = buildPageMetadata({
  title: 'Titus Mbanu — Founder & Principal Software Engineer',
  description:
    'Professional portfolio of Titus Mbanu, Founder of Obimiz — specialising in SaaS architecture, full-stack development, database design, integrations, and deployment.',
  path: '/titus-mbanu/',
  type: 'profile',
});

export default function FounderPortfolioPage() {
  return (
    <>
      <JsonLd data={buildPersonJsonLd()} />
      <FounderHeroSection />
      <FounderSkillsSection />
      <FounderExperienceSection />
      <FounderContactSection />
    </>
  );
}
