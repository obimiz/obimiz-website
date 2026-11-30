import type { Metadata } from 'next';
import { JsonLd } from '@/components/shared';
import {
  FounderExperienceSection,
  FounderHeroSection,
  FounderSkillsSection,
} from '@/features/founder';
import { buildPageMetadata } from '@/lib/seo';
import { buildPersonJsonLd } from '@/lib/structured-data';

export const metadata: Metadata = buildPageMetadata({
  title: 'Titus Obinna Mbanu — Founder & Software Engineer, Obimiz',
  description:
    'Professional portfolio of Titus Obinna Mbanu, Founder & Software Engineer at Obimiz — 4 years in software development and engineering, B.Sc. Communication Technology (NOUN), ALX Africa Software Engineering.',
  path: '/titus-obinna-mbanu/',
  type: 'profile',
});

export default function FounderPortfolioPage() {
  return (
    <>
      <JsonLd data={buildPersonJsonLd()} />
      <FounderHeroSection />
      <FounderSkillsSection />
      <FounderExperienceSection />
    </>
  );
}
