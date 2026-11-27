import Link from 'next/link';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Code2,
  Compass,
  Layers,
  PackageCheck,
  ShoppingBag,
  Smartphone,
  Workflow,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/shared';
import { Badge, Button, Card } from '@/components/ui';
import { DETAILED_SERVICES } from '@/content';
import type { DetailedService } from '@/types/content';

const DETAILED_SERVICE_ICONS: Record<DetailedService['iconName'], LucideIcon> = {
  'building-2': Building2,
  layers: Layers,
  'shopping-bag': ShoppingBag,
  'code-2': Code2,
  smartphone: Smartphone,
  workflow: Workflow,
  wrench: Wrench,
  compass: Compass,
};

export function ServicesCatalogueSection() {
  return (
    <Section id="service-catalogue" surface="muted" spacing="md" bordered="bottom">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow="8 Core Practice Areas"
          title="Structured software services built around business outcomes"
          description="Every engagement is scoped clearly around real operational challenges, pragmatic architecture, and verifiable deliverables."
        />

        <div className="flex flex-col gap-6">
          {DETAILED_SERVICES.map((service) => {
            const Icon = DETAILED_SERVICE_ICONS[service.iconName];

            return (
              <Card
                key={service.slug}
                id={service.slug}
                variant="default"
                className="scroll-mt-24 overflow-hidden bg-white"
              >
                {/* Service Header */}
                <div className="border-border flex flex-col justify-between gap-4 border-b p-6 sm:p-7 lg:flex-row lg:items-start">
                  <div className="flex items-start gap-4">
                    <span className="border-brand-blue-border bg-brand-blue-soft text-brand-blue flex size-12 shrink-0 items-center justify-center rounded-xl border">
                      <Icon className="size-5.5" aria-hidden="true" />
                    </span>

                    <div className="flex flex-col gap-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <Badge variant="soft" className="font-mono text-[11px]">
                          Service {service.number}
                        </Badge>
                        <span className="text-brand-blue text-xs font-medium">
                          {service.tagline}
                        </span>
                      </div>
                      <h3 className="font-display text-brand-navy text-xl font-semibold tracking-tight sm:text-2xl">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground max-w-3xl text-sm leading-relaxed sm:text-base">
                        {service.summary}
                      </p>
                    </div>
                  </div>

                  <Button asChild size="sm" variant="outline" className="w-fit shrink-0">
                    <Link href="/contact/">
                      Enquire
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                </div>

                {/* 3-Column Breakdown: Challenges, Solutions, Deliverables */}
                <div className="divide-border grid divide-y lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                  <div className="flex flex-col gap-3 p-6">
                    <div className="text-brand-navy flex items-center gap-2 text-xs font-semibold tracking-wider uppercase">
                      <AlertCircle className="text-brand-blue size-4" aria-hidden="true" />
                      Business Challenges Addressed
                    </div>
                    <ul className="flex flex-col gap-2.5">
                      {service.challenges.map((challenge) => (
                        <li
                          key={challenge}
                          className="text-muted-foreground flex items-start gap-2 text-sm leading-relaxed"
                        >
                          <span
                            aria-hidden="true"
                            className="bg-brand-blue/60 mt-2 size-1.5 shrink-0 rounded-full"
                          />
                          <span>{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-3 p-6">
                    <div className="text-brand-navy flex items-center gap-2 text-xs font-semibold tracking-wider uppercase">
                      <CheckCircle2 className="text-brand-blue size-4" aria-hidden="true" />
                      Proposed Solutions
                    </div>
                    <ul className="flex flex-col gap-2.5">
                      {service.solutions.map((solution) => (
                        <li
                          key={solution}
                          className="text-brand-navy flex items-start gap-2 text-sm leading-relaxed"
                        >
                          <Check
                            className="text-brand-blue mt-0.5 size-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{solution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-surface-muted/40 flex flex-col gap-3 p-6">
                    <div className="text-brand-navy flex items-center gap-2 text-xs font-semibold tracking-wider uppercase">
                      <PackageCheck className="text-brand-blue size-4" aria-hidden="true" />
                      Key Deliverables
                    </div>
                    <ul className="flex flex-col gap-2.5">
                      {service.deliverables.map((deliverable) => (
                        <li
                          key={deliverable}
                          className="text-brand-navy flex items-start gap-2 text-sm leading-relaxed"
                        >
                          <Check
                            className="text-brand-blue mt-0.5 size-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Relevant Project Experience Footer */}
                <div className="border-border bg-brand-blue-soft/55 border-t px-6 py-4">
                  <p className="text-brand-navy text-xs leading-relaxed sm:text-sm">
                    <span className="text-brand-blue font-semibold">
                      Relevant Project Experience:{' '}
                    </span>
                    {service.relevantExperience}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
