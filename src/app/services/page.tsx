import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container, CTABanner, PageHeader, Section } from '@/components/shared';
import { Button } from '@/components/ui';
import { DETAILED_SERVICES, SERVICES_CTA, SERVICES_HERO } from '@/content';
import {
  EngagementProcessSection,
  IndustrySolutionsSection,
  ServicesCatalogueSection,
} from '@/features/services';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Services & Industry Solutions',
  description:
    'Explore Obimiz software engineering services — business management systems, SaaS development, e-commerce, custom software, web & mobile apps, automation, maintenance, and consulting.',
  path: '/services/',
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow={SERVICES_HERO.eyebrow}
        title={SERVICES_HERO.title}
        description={SERVICES_HERO.description}
      >
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button asChild size="lg">
            <Link href="/contact/">
              Start a Project Enquiry
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#industries">Industry Experience</a>
          </Button>
        </div>

        {/* Quick-Jump Service Index */}
        <nav aria-label="Service jump links" className="flex flex-wrap gap-2 pt-3">
          {DETAILED_SERVICES.map((service) => (
            <a
              key={service.slug}
              href={`#${service.slug}`}
              className="border-border text-brand-navy hover:border-brand-blue/40 hover:bg-brand-blue-soft hover:text-brand-blue rounded-full border bg-white px-3.5 py-1.5 text-xs font-medium transition-colors"
            >
              {service.number}. {service.title}
            </a>
          ))}
        </nav>
      </PageHeader>

      <ServicesCatalogueSection />
      <IndustrySolutionsSection />
      <EngagementProcessSection />

      <Section surface="muted" spacing="md">
        <Container>
          <CTABanner
            variant="navy"
            eyebrow={SERVICES_CTA.eyebrow}
            title={SERVICES_CTA.title}
            description={SERVICES_CTA.description}
            primaryAction={SERVICES_CTA.primaryAction}
            secondaryAction={SERVICES_CTA.secondaryAction}
          />
        </Container>
      </Section>
    </>
  );
}
