import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container, CTABanner, PageHeader, Section } from '@/components/shared';
import { Button } from '@/components/ui';
import { PORTFOLIO_HERO } from '@/content';
import { PortfolioBrowser } from '@/features/projects';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Our Work & Case Studies',
  description:
    'Explore Obimiz products, client projects, and Kibroo business implementations — including Kibroo SaaS, Zeller Resources Enterprises, and Image Grant Technology.',
  path: '/projects/',
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow={PORTFOLIO_HERO.eyebrow}
        title={PORTFOLIO_HERO.title}
        description={PORTFOLIO_HERO.description}
      >
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button asChild size="lg">
            <Link href="/projects/kibroo/">
              Read Kibroo Case Study
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/contact/">Start a Project Enquiry</Link>
          </Button>
        </div>
      </PageHeader>

      <Section surface="muted" spacing="md" bordered="bottom">
        <Container>
          <PortfolioBrowser />
        </Container>
      </Section>

      <Section surface="white" spacing="md">
        <Container>
          <CTABanner
            variant="navy"
            eyebrow="Build With Obimiz"
            title="Planning a SaaS product, e-commerce store, or custom business platform?"
            description="Let us walk through your business requirements and design a clear, realistic implementation plan."
            primaryAction={{ label: 'Start a Project Enquiry', href: '/contact/' }}
            secondaryAction={{ label: 'Explore Services', href: '/services/' }}
          />
        </Container>
      </Section>
    </>
  );
}
