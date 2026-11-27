import Link from 'next/link';
import {
  ArrowRight,
  Code2,
  Globe,
  Layers,
  ShoppingBag,
  Smartphone,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/shared';
import { Button, Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui';
import { CORE_OFFERING_PILLARS } from '@/content';
import type { ServiceOffering } from '@/types/content';

const SERVICE_ICONS: Record<ServiceOffering['iconName'], LucideIcon> = {
  'code-2': Code2,
  layers: Layers,
  globe: Globe,
  smartphone: Smartphone,
  'shopping-bag': ShoppingBag,
  workflow: Workflow,
};

export function ServicesSection() {
  return (
    <Section id="services" surface="muted" spacing="md" bordered="bottom">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Core Services"
            title="Software development and business technology solutions"
            description="End-to-end engineering capabilities designed to streamline operations, strengthen customer commerce, and support long-term growth."
          />

          <Button asChild variant="outline" size="default" className="w-fit shrink-0">
            <Link href="/services/">
              Explore All Services
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_OFFERING_PILLARS.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName];

            return (
              <Card key={service.slug} variant="interactive" className="h-full justify-between">
                <CardHeader>
                  <div className="border-brand-blue-border bg-brand-blue-soft text-brand-blue mb-2.5 flex size-11 items-center justify-center rounded-xl border">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-brand-navy">{service.title}</CardTitle>
                  <CardDescription>{service.shortDescription}</CardDescription>
                </CardHeader>

                <CardFooter className="border-border/70 mt-4 border-t pt-4">
                  <span className="text-brand-blue text-xs font-medium">{service.outcome}</span>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
