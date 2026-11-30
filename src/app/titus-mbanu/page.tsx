import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container, Section } from '@/components/shared';
import { StaticRedirect } from '@/components/shared/static-redirect';
import { Badge, Button, Card } from '@/components/ui';
import { FOUNDER_PROFILE } from '@/content';
import { buildAbsoluteOrRelativeUrl } from '@/lib/seo';

const TARGET_PATH = FOUNDER_PROFILE.portfolioPath;

export const metadata: Metadata = {
  title: 'Redirecting to Titus Obinna Mbanu — Founder Portfolio',
  description:
    'This legacy route redirects to the updated founder portfolio for Titus Obinna Mbanu at /titus-obinna-mbanu/.',
  alternates: {
    canonical: buildAbsoluteOrRelativeUrl(TARGET_PATH),
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function LegacyFounderRoutePage() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${TARGET_PATH}`} />
      <StaticRedirect to={TARGET_PATH} />

      <Section surface="white" spacing="lg" className="surface-grid-light">
        <Container size="narrow">
          <Card variant="elevated" padding="lg" className="gap-5 bg-white">
            <Badge variant="soft" className="font-mono text-[11px] uppercase">
              Updated Route
            </Badge>
            <h1 className="font-display text-brand-navy text-2xl font-bold tracking-tight sm:text-3xl">
              Redirecting to {FOUNDER_PROFILE.name}&apos;s Portfolio
            </h1>
            <p className="text-muted-foreground text-sm leading-relaxed sm:text-base">
              The founder portfolio route has moved to{' '}
              <code className="bg-surface-subtle text-brand-navy rounded px-1.5 py-0.5 font-mono text-xs">
                {TARGET_PATH}
              </code>
              . If you are not redirected automatically, select the button below.
            </p>
            <div>
              <Button asChild size="lg">
                <Link href={TARGET_PATH}>
                  Continue to Founder Portfolio
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </Card>
        </Container>
      </Section>
    </>
  );
}
