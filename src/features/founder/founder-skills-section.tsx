import { Code2, Database, Layers, Plug, Server } from 'lucide-react';
import {
  Container,
  Reveal,
  Section,
  SectionHeading,
  StaggerGroup,
  StaggerItem,
} from '@/components/shared';
import { FOUNDER_PROFILE } from '@/content';

const SKILL_ICONS = {
  layers: Layers,
  'code-2': Code2,
  database: Database,
  plug: Plug,
  server: Server,
} as const;

export function FounderSkillsSection() {
  return (
    <Section surface="muted" spacing="md" bordered="bottom">
      <Container className="flex flex-col gap-8">
        <Reveal>
          <SectionHeading eyebrow="Technical Skills" title="Core engineering capabilities" />
        </Reveal>

        <StaggerGroup className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FOUNDER_PROFILE.skillGroups.map((group) => {
            const Icon = SKILL_ICONS[group.iconName] ?? Layers;

            return (
              <StaggerItem key={group.category}>
                <div className="card-interactive-premium border-border hover:border-brand-blue/35 flex h-full flex-col gap-3 rounded-2xl border bg-white p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="border-brand-blue-border bg-brand-blue-soft text-brand-blue flex size-9 items-center justify-center rounded-lg border">
                      <Icon className="size-4.5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-brand-navy text-base font-semibold">
                      {group.category}
                    </h3>
                  </div>

                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {group.description}
                  </p>

                  <ul className="border-border/80 text-brand-navy mt-auto flex flex-col gap-1 border-t pt-3 text-xs">
                    {group.skills.map((skill) => (
                      <li key={skill}>· {skill}</li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </Section>
  );
}
