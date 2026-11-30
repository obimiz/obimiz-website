import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container, PageHeader, Reveal, Section } from '@/components/shared';
import { Button } from '@/components/ui';
import { PortfolioBrowser } from '@/features/projects';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Our Work',
  description:
    'Explore Obimiz flagship commercial SaaS (Kibroo), completed client platforms (Zeller Resources Enterprises, Image Grant Technology), products in development, and customer case studies.',
  path: '/projects/',
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        surface="navy"
        eyebrow="Our Work"
        title="Software engineered for real commercial operations."
        description="Explore our flagship business platform Kibroo, completed client systems, active healthcare R&D, and documented multi-branch customer deployments."
      />

      <Section surface="white" spacing="md" bordered="bottom">
        <Container>
          <PortfolioBrowser />
        </Container>
      </Section>

      <section className="bg-surface-muted/70 py-12 sm:py-14">
        <Container>
          <Reveal className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-brand-navy text-2xl font-semibold">
                Planning a custom software or SaaS project?
              </h2>
              <p className="text-muted-foreground mt-1 text-sm">
                Share your requirements and let&apos;s outline a clear, realistic engineering plan.
              </p>
            </div>
            <Button asChild size="lg" className="group w-full sm:w-auto">
              <Link href="/contact/">
                Start a Project
                <ArrowRight
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
