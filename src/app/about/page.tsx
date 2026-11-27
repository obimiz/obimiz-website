import type { Metadata } from 'next';
import { Container, CTABanner, PageHeader, Section } from '@/components/shared';
import { ABOUT_CTA, ABOUT_HERO } from '@/content';
import {
  CompanyStorySection,
  ExpertiseExperienceSection,
  FounderSpotlightSection,
  PhilosophySection,
} from '@/features/about';

export const metadata: Metadata = {
  title: 'About Obimiz',
  description:
    'Learn about Obimiz — a software development and business technology solutions company founded by Titus Mbanu, delivering Kibroo and custom commercial software.',
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow={ABOUT_HERO.eyebrow}
        title={ABOUT_HERO.title}
        description={ABOUT_HERO.description}
      />

      <CompanyStorySection />
      <ExpertiseExperienceSection />
      <PhilosophySection />
      <FounderSpotlightSection />

      <Section surface="muted" spacing="md">
        <Container>
          <CTABanner
            variant="navy"
            eyebrow={ABOUT_CTA.eyebrow}
            title={ABOUT_CTA.title}
            description={ABOUT_CTA.description}
            primaryAction={ABOUT_CTA.primaryAction}
            secondaryAction={ABOUT_CTA.secondaryAction}
          />
        </Container>
      </Section>
    </>
  );
}
