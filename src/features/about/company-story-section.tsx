import { CheckCircle2, Compass, Target } from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/shared';
import { Card } from '@/components/ui';
import { COMPANY_STORY, CORE_VALUES, MISSION_VISION } from '@/content';

export function CompanyStorySection() {
  return (
    <>
      {/* Company Background & Story */}
      <Section surface="muted" spacing="md" bordered="bottom">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col gap-5 lg:col-span-7">
              <SectionHeading eyebrow={COMPANY_STORY.eyebrow} title={COMPANY_STORY.title} />

              <div className="text-muted-foreground flex flex-col gap-4 text-base leading-relaxed">
                {COMPANY_STORY.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Mission & Vision */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              <Card variant="default" padding="md" className="gap-3 bg-white">
                <div className="flex items-center gap-2.5">
                  <span className="border-brand-blue-border bg-brand-blue-soft text-brand-blue flex size-9 items-center justify-center rounded-lg border">
                    <Target className="size-4.5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-brand-navy text-lg font-semibold">
                    {MISSION_VISION.mission.label}
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {MISSION_VISION.mission.statement}
                </p>
              </Card>

              <Card variant="navy" padding="md" className="gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 items-center justify-center rounded-lg border border-blue-400/30 bg-blue-500/15 text-blue-300">
                    <Compass className="size-4.5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {MISSION_VISION.vision.label}
                  </h3>
                </div>
                <p className="text-brand-navy-muted text-sm leading-relaxed">
                  {MISSION_VISION.vision.statement}
                </p>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      {/* Core Values */}
      <Section surface="white" spacing="md" bordered="bottom">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Core Values"
            title="Principles that guide every system we build"
            description="Consistent engineering habits and transparent collaboration shape how Obimiz serves growing businesses."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((value, index) => (
              <Card key={value.title} variant="muted" padding="md" className="gap-3">
                <div className="flex items-center justify-between">
                  <CheckCircle2 className="text-brand-blue size-5" aria-hidden="true" />
                  <span className="text-muted-foreground font-mono text-xs">0{index + 1}</span>
                </div>
                <h3 className="font-display text-brand-navy text-base font-semibold">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
