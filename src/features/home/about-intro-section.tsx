import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/shared';
import { Button, Card } from '@/components/ui';
import { OBIMIZ_INTRO } from '@/content';

export function AboutIntroSection() {
  return (
    <Section surface="white" spacing="md" bordered="bottom">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-start gap-5 lg:col-span-6">
            <SectionHeading
              eyebrow={OBIMIZ_INTRO.eyebrow}
              title={OBIMIZ_INTRO.title}
              description={OBIMIZ_INTRO.description}
            />

            <p className="text-muted-foreground text-base leading-relaxed">{OBIMIZ_INTRO.body}</p>

            <Button asChild variant="outline" size="lg" className="mt-1">
              <Link href="/about/">
                Learn More About Obimiz
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-6">
            {OBIMIZ_INTRO.principles.map((principle, index) => (
              <Card key={principle.title} variant="muted" padding="md" className="gap-2.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="text-brand-blue size-4.5 shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-brand-navy text-base font-semibold">
                      {principle.title}
                    </h3>
                  </div>
                  <span className="text-muted-foreground font-mono text-xs">0{index + 1}</span>
                </div>
                <p className="text-muted-foreground pl-7 text-sm leading-relaxed">
                  {principle.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
