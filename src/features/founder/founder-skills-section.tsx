import { Check, Code2, Database, Layers, Plug, Server, type LucideIcon } from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/shared';
import { Card } from '@/components/ui';
import { FOUNDER_PROFILE } from '@/content';
import type { FounderSkillGroup } from '@/types/content';

const SKILL_ICONS: Record<FounderSkillGroup['iconName'], LucideIcon> = {
  layers: Layers,
  'code-2': Code2,
  database: Database,
  plug: Plug,
  server: Server,
};

export function FounderSkillsSection() {
  return (
    <Section surface="muted" spacing="md" bordered="bottom">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow="Engineering Capabilities"
          title="Technical skills across architecture, data, and deployment"
          description="Hands-on software engineering capabilities spanning SaaS architecture, full-stack development, relational database design, third-party integrations, and production deployment."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FOUNDER_PROFILE.skillGroups.map((group) => {
            const Icon = SKILL_ICONS[group.iconName];

            return (
              <Card key={group.category} variant="default" padding="md" className="gap-4 bg-white">
                <div className="flex items-center gap-3">
                  <span className="border-brand-blue-border bg-brand-blue-soft text-brand-blue flex size-10 shrink-0 items-center justify-center rounded-xl border">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-brand-navy text-base font-semibold">
                    {group.category}
                  </h3>
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed">{group.description}</p>

                <ul className="border-border flex flex-col gap-2 border-t pt-3.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="text-brand-navy flex items-start gap-2 text-xs leading-relaxed"
                    >
                      <Check
                        className="text-brand-blue mt-0.5 size-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
