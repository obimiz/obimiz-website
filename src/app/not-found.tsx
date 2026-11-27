import Link from 'next/link';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';
import { Container, Section } from '@/components/shared';
import { Badge, Button, Card, CardContent } from '@/components/ui';
import { HEADER_CTA } from '@/content';

export default function NotFound() {
  return (
    <Section surface="white" spacing="lg" className="surface-grid-light">
      <Container size="narrow">
        <Card variant="elevated" className="overflow-hidden">
          <div className="border-brand-navy-border bg-brand-navy border-b px-6 py-5 text-white sm:px-8">
            <div className="flex items-center justify-between gap-3">
              <Badge variant="inverse" className="font-mono text-[11px] uppercase">
                Error 404
              </Badge>
              <Compass className="size-5 text-blue-300" aria-hidden="true" />
            </div>
          </div>

          <CardContent className="flex flex-col gap-6 p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-3">
              <h1 className="font-display text-brand-navy text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
                This page is not available yet.
              </h1>
              <p className="text-muted-foreground max-w-xl text-base leading-relaxed">
                The route you requested could not be found or has not been published yet. Return to
                the Obimiz homepage to explore our capabilities, featured platforms, and Kibroo
                overview.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild size="lg">
                <Link href="/">
                  <ArrowLeft aria-hidden="true" />
                  Back to Homepage
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={HEADER_CTA.href}>
                  {HEADER_CTA.label}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </Container>
    </Section>
  );
}
