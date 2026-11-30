import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Container, Section } from '@/components/shared';
import { Button } from '@/components/ui';
import { HEADER_CTA } from '@/content';

export default function NotFound() {
  return (
    <Section surface="white" spacing="lg">
      <Container size="narrow" className="flex flex-col items-start gap-5">
        <p className="text-brand-blue text-sm font-semibold">404 — Page Not Found</p>
        <h1 className="font-display text-brand-navy text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
          This page is not available.
        </h1>
        <p className="text-muted-foreground max-w-lg text-base leading-relaxed">
          The page you requested could not be found. Return to the Obimiz homepage or reach out if
          you need help with a project.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button asChild size="default">
            <Link href="/">
              <ArrowLeft aria-hidden="true" />
              Back to Homepage
            </Link>
          </Button>
          <Button asChild size="default" variant="outline">
            <Link href={HEADER_CTA.href}>
              {HEADER_CTA.label}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
