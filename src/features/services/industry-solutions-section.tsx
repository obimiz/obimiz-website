import {
  Boxes,
  Check,
  ConciergeBell,
  Cpu,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Store,
  Truck,
  type LucideIcon,
} from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/shared';
import { Card } from '@/components/ui';
import { SECTOR_EXPERIENCE } from '@/content';
import type { SectorExperienceItem } from '@/types/content';

const SECTOR_ICONS: Record<SectorExperienceItem['iconName'], LucideIcon> = {
  store: Store,
  'shopping-cart': ShoppingCart,
  sparkles: Sparkles,
  'shield-check': ShieldCheck,
  cpu: Cpu,
  'concierge-bell': ConciergeBell,
  boxes: Boxes,
  truck: Truck,
};

export function IndustrySolutionsSection() {
  return (
    <Section id="industries" surface="white" spacing="md" bordered="bottom">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow="Industry Experience"
          title="Demonstrated capability across commercial sectors"
          description="Practical software solutions informed by real operational needs across retail, supermarkets, cosmetics, security and surveillance, electronics, hospitality, wholesale, and distribution."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SECTOR_EXPERIENCE.map((sector) => {
            const Icon = SECTOR_ICONS[sector.iconName];

            return (
              <Card
                key={sector.slug}
                variant="interactive"
                padding="md"
                className="h-full justify-between gap-4"
              >
                <div className="flex flex-col gap-3">
                  <span className="border-brand-blue-border bg-brand-blue-soft text-brand-blue flex size-10 items-center justify-center rounded-xl border">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-brand-navy text-base font-semibold">
                    {sector.name}
                  </h3>
                  <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
                    {sector.focus}
                  </p>
                </div>

                <ul className="border-border flex flex-col gap-1.5 border-t pt-3.5">
                  {sector.workflows.map((workflow) => (
                    <li
                      key={workflow}
                      className="text-brand-navy flex items-start gap-2 text-xs leading-relaxed"
                    >
                      <Check
                        className="text-brand-blue mt-0.5 size-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{workflow}</span>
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
