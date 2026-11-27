import type { Metadata } from 'next';
import {
  FounderContactSection,
  FounderExperienceSection,
  FounderHeroSection,
  FounderSkillsSection,
} from '@/features/founder';

export const metadata: Metadata = {
  title: 'Titus Mbanu — Founder & Principal Software Engineer',
  description:
    'Professional portfolio of Titus Mbanu, Founder of Obimiz — specializing in SaaS architecture, full-stack development, database design, integrations, and deployment.',
};

export default function FounderPortfolioPage() {
  return (
    <>
      <FounderHeroSection />
      <FounderSkillsSection />
      <FounderExperienceSection />
      <FounderContactSection />
    </>
  );
}
