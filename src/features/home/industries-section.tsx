import {
  Briefcase,
  Building2,
  Cpu,
  HardHat,
  Monitor,
  Warehouse,
  type LucideIcon,
} from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/shared';
import { Card } from '@/components/ui';
import { INDUSTRIES_SERVED } from '@/content';
import type { IndustryItem } from '@/types/content';

const INDUSTRY_ICONS: Record<IndustryItem['iconName'], LucideIcon> = {
  'building-2': Building2,
  cpu: Cpu,
  warehouse: Warehouse,
  monitor: Monitor,
  'hard-hat': HardHat,
  briefcase: Briefcase,
};

export function IndustriesSection() {
  return (
    <Section surface="white" spacing="md" bordered="bottom">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow="Industries Served"
          title="Built for operational businesses across key sectors"
          description="Our solutions support retail groups, specialist product distributors, commercial technology providers, and growth-stage enterprises."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES_SERVED.map((industry) => {
            const Icon = INDUSTRY_ICONS[industry.iconName];

            return (
              <Card key={industry.title} variant="muted" padding="md" className="gap-3">
                <div className="flex items-center gap-3">
                  <span className="border-border text-brand-blue flex size-9 shrink-0 items-center justify-center rounded-lg border bg-white shadow-xs">
                    <Icon className="size-4.5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-brand-navy text-base font-semibold">
                    {industry.title}
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {industry.description}
                </p>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
