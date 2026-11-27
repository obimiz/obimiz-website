import { Compass, Layers, MessageSquare, ShieldCheck, type LucideIcon } from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/shared';
import { Card } from '@/components/ui';
import { WHY_CHOOSE_OBIMIZ } from '@/content';
import type { DifferentiatorItem } from '@/types/content';

const DIFFERENTIATOR_ICONS: Record<DifferentiatorItem['iconName'], LucideIcon> = {
  compass: Compass,
  layers: Layers,
  'shield-check': ShieldCheck,
  'message-square': MessageSquare,
};

export function WhyObimizSection() {
  return (
    <Section surface="muted" spacing="md" bordered="bottom">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow="Why Choose Obimiz"
          title="Engineering discipline backed by operational accountability"
          description="Clients choose Obimiz for software that works reliably in real trading environments, backed by direct communication and clean architecture."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {WHY_CHOOSE_OBIMIZ.map((item) => {
            const Icon = DIFFERENTIATOR_ICONS[item.iconName];

            return (
              <Card key={item.title} variant="default" padding="md" className="gap-3.5 bg-white">
                <div className="border-brand-blue-border bg-brand-blue-soft text-brand-blue flex size-10 items-center justify-center rounded-xl border">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-brand-navy text-lg font-semibold">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
