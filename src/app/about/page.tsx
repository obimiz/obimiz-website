import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container, JsonLd, PageHeader } from '@/components/shared';
import { Button } from '@/components/ui';
import { ABOUT_HERO } from '@/content';
import { CompanyStorySection, FounderSpotlightSection } from '@/features/about';
import { buildPageMetadata } from '@/lib/seo';
import { buildPersonJsonLd } from '@/lib/structured-data';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Obimiz',
  description:
    'Learn about Obimiz — a software development company founded by Titus Obinna Mbanu, delivering Kibroo and custom business software.',
  path: '/about/',
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={buildPersonJsonLd()} />

      <PageHeader
        eyebrow={ABOUT_HERO.eyebrow}
        title={ABOUT_HERO.title}
        description={ABOUT_HERO.description}
      />

      <CompanyStorySection />
      <FounderSpotlightSection />

      <section className="border-border bg-surface-muted/70 border-t py-10 sm:py-12">
        <Container className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-brand-navy text-xl font-semibold sm:text-2xl">
              Planning a software project?
            </h2>
            <p className="text-muted-foreground mt-1 text-sm">
              Speak with Obimiz about custom software, SaaS development, or Kibroo.
            </p>
          </div>
          <Button asChild size="default">
            <Link href="/contact/">
              Start a Project
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </Container>
      </section>
    </>
  );
}
