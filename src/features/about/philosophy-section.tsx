import { Container, Section, SectionHeading } from '@/components/shared';
import { Card } from '@/components/ui';
import { DEVELOPMENT_PHILOSOPHY } from '@/content';

export function PhilosophySection() {
  return (
    <Section surface="navy" spacing="md" bordered="both" className="surface-grid-navy">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow={DEVELOPMENT_PHILOSOPHY.eyebrow}
          title={DEVELOPMENT_PHILOSOPHY.title}
          description={DEVELOPMENT_PHILOSOPHY.description}
          tone="inverse"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DEVELOPMENT_PHILOSOPHY.pillars.map((pillar) => (
            <Card key={pillar.step} variant="navy" padding="md" className="gap-3">
              <span className="inline-flex w-fit rounded-md border border-blue-400/30 bg-blue-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-blue-300">
                {pillar.step}
              </span>
              <h3 className="font-display text-base font-semibold text-white">{pillar.title}</h3>
              <p className="text-brand-navy-muted text-sm leading-relaxed">{pillar.description}</p>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
