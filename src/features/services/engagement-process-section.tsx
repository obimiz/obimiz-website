import { Container, Reveal, SectionHeading, StaggerGroup, StaggerItem } from '@/components/shared';

const PROCESS_STAGES = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'Map your business workflows, priorities, and technical requirements before writing code.',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'Structure clear user journeys, clean interfaces, and dependable system architecture.',
  },
  {
    number: '03',
    title: 'Development',
    description:
      'Build in verifiable milestones with working software reviews and transparent progress.',
  },
  {
    number: '04',
    title: 'Launch & Support',
    description:
      'Deploy cleanly to production with documentation and practical post-launch continuity.',
  },
] as const;

export function EngagementProcessSection() {
  return (
    <section className="bg-navy-mesh relative overflow-hidden border-b border-white/10 py-14 text-white sm:py-16">
      <div
        aria-hidden="true"
        className="bg-dot-grid-navy pointer-events-none absolute inset-0 opacity-70"
      />

      <Container className="relative z-10 flex flex-col gap-10">
        <Reveal>
          <SectionHeading
            eyebrow="Process"
            title="From discovery to reliable launch"
            description="A straightforward four-stage engineering rhythm built for clarity and dependable execution."
            tone="inverse"
          />
        </Reveal>

        <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STAGES.map((stage) => (
            <StaggerItem key={stage.title}>
              <div className="flex h-full flex-col gap-3 rounded-2xl border border-white/12 bg-white/[0.04] p-5 backdrop-blur-xs transition-colors hover:border-blue-400/40 hover:bg-white/[0.06]">
                <span className="font-mono text-xs font-semibold text-sky-300">{stage.number}</span>
                <h3 className="font-display text-base font-semibold text-white">{stage.title}</h3>
                <p className="text-brand-navy-muted text-sm leading-relaxed">{stage.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
