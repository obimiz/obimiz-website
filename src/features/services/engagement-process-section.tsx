import { Container, Section, SectionHeading } from '@/components/shared';
import { Card } from '@/components/ui';
import { DEVELOPMENT_PROCESS, ENGAGEMENT_APPROACH } from '@/content';

export function EngagementProcessSection() {
  return (
    <>
      {/* Structured Development Process */}
      <Section
        id="process"
        surface="navy"
        spacing="md"
        bordered="both"
        className="surface-grid-navy"
      >
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Development Process"
            title="Predictable delivery from operational discovery to launch"
            description="Our five-stage process keeps scope transparent, engineering quality high, and stakeholders informed at every step."
            tone="inverse"
          />

          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {DEVELOPMENT_PROCESS.map((item) => (
              <li key={item.step} className="list-none">
                <Card variant="navy" padding="sm" className="h-full gap-3">
                  <span className="inline-flex w-fit rounded-md border border-blue-400/30 bg-blue-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-blue-300">
                    {item.step}
                  </span>
                  <h3 className="font-display text-base leading-snug font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-brand-navy-muted text-xs leading-relaxed">
                    {item.description}
                  </p>
                </Card>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Engagement Approach */}
      <Section surface="white" spacing="md" bordered="bottom">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Engagement Approach"
            title="How we partner with founders and business teams"
            description="Clear scoping, milestone-based collaboration, and direct engineering leadership designed for dependable outcomes."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {ENGAGEMENT_APPROACH.map((item, index) => (
              <Card key={item.title} variant="muted" padding="md" className="justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-brand-navy text-lg font-semibold">
                      {item.title}
                    </h3>
                    <span className="text-brand-blue font-mono text-xs">0{index + 1}</span>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <p className="border-border text-brand-navy border-t pt-3 text-xs font-medium">
                  <span className="text-brand-blue">Best for: </span>
                  {item.bestFor}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
