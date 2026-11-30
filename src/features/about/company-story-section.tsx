import { Compass, MessageSquareCheck, ShieldCheck } from 'lucide-react';
import {
  Container,
  Reveal,
  Section,
  SectionHeading,
  StaggerGroup,
  StaggerItem,
} from '@/components/shared';
import { COMPANY_STORY, CORE_VALUES, MISSION_VISION } from '@/content';

const VALUE_ICONS = [Compass, ShieldCheck, MessageSquareCheck] as const;

export function CompanyStorySection() {
  return (
    <>
      {/* Who We Are, Mission & Business Approach */}
      <Section surface="white" spacing="md" bordered="bottom">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="flex flex-col gap-4 lg:col-span-7">
              <SectionHeading eyebrow={COMPANY_STORY.eyebrow} title={COMPANY_STORY.title} />
              <div className="text-muted-foreground flex flex-col gap-3.5 text-base leading-relaxed">
                {COMPANY_STORY.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="flex flex-col gap-4 lg:col-span-5">
              <div className="border-border bg-surface-muted/70 rounded-2xl border p-6">
                <div className="border-brand-blue border-l-2 pl-4">
                  <h3 className="font-display text-brand-navy text-base font-semibold">
                    {MISSION_VISION.mission.label}
                  </h3>
                  <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                    {MISSION_VISION.mission.statement}
                  </p>
                </div>
              </div>

              <div className="bg-navy-mesh border-brand-navy-border rounded-2xl border p-6 text-white">
                <div className="border-l-2 border-sky-400 pl-4">
                  <h3 className="font-display text-base font-semibold text-white">
                    {MISSION_VISION.vision.label}
                  </h3>
                  <p className="text-brand-navy-muted mt-1.5 text-sm leading-relaxed">
                    {MISSION_VISION.vision.statement}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Three Core Company Values */}
      <Section surface="muted" spacing="md" bordered="bottom">
        <Container className="flex flex-col gap-8">
          <Reveal>
            <SectionHeading eyebrow="Core Values" title="How we approach every engagement" />
          </Reveal>

          <StaggerGroup className="grid gap-5 md:grid-cols-3">
            {CORE_VALUES.map((value, index) => {
              const Icon = VALUE_ICONS[index] ?? Compass;

              return (
                <StaggerItem key={value.title}>
                  <div className="card-interactive-premium border-border hover:border-brand-blue/35 flex h-full flex-col gap-3 rounded-2xl border bg-white p-6">
                    <span className="border-brand-blue-border bg-brand-blue-soft text-brand-blue flex size-10 items-center justify-center rounded-xl border">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-brand-navy text-base font-semibold">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </Container>
      </Section>
    </>
  );
}
