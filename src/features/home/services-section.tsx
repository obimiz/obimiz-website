import Link from 'next/link';
import { ArrowRight, Code2, Globe, Layers, ShoppingBag, Smartphone, Workflow } from 'lucide-react';
import {
  Container,
  Reveal,
  Section,
  SectionHeading,
  SERVICE_ICON_BOX_CLASS,
  StaggerGroup,
  StaggerItem,
} from '@/components/shared';
import { CORE_OFFERING_PILLARS } from '@/content';
import type { ServiceOffering } from '@/types/content';
import { cn } from '@/lib/utils';

const SERVICE_ICONS: Record<ServiceOffering['iconName'], typeof Code2> = {
  'code-2': Code2,
  layers: Layers,
  globe: Globe,
  smartphone: Smartphone,
  'shopping-bag': ShoppingBag,
  workflow: Workflow,
};

const BENTO_LAYOUT: Record<string, { span: string; tone: 'white' | 'navy' | 'tint' }> = {
  'custom-software-development': { span: 'lg:col-span-7', tone: 'white' },
  'saas-development': { span: 'lg:col-span-5', tone: 'navy' },
  'e-commerce-solutions': { span: 'lg:col-span-5', tone: 'white' },
  'business-automation': { span: 'lg:col-span-7', tone: 'tint' },
  'website-development': { span: 'lg:col-span-6', tone: 'white' },
  'mobile-applications': { span: 'lg:col-span-6', tone: 'white' },
};

// Arrange services in Bento visual order while keeping all 6 core offerings
const BENTO_ORDER = [
  'custom-software-development',
  'saas-development',
  'e-commerce-solutions',
  'business-automation',
  'website-development',
  'mobile-applications',
];

export function ServicesSection() {
  const orderedServices = BENTO_ORDER.map((slug) =>
    CORE_OFFERING_PILLARS.find((item) => item.slug === slug),
  ).filter((item): item is ServiceOffering => Boolean(item));

  return (
    <Section surface="white" spacing="md" bordered="bottom" aria-labelledby="services-heading">
      <Container className="flex flex-col gap-10">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            headingId="services-heading"
            eyebrow="Services"
            title="Software engineered around how your business operates"
          />

          <Link
            href="/services/"
            className="group text-brand-blue hover:text-brand-blue-dark inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold transition-colors"
          >
            Explore All Services
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        <StaggerGroup className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {orderedServices.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName];
            const layout = BENTO_LAYOUT[service.slug] ?? {
              span: 'lg:col-span-6',
              tone: 'white',
            };
            const isNavy = layout.tone === 'navy';
            const isTint = layout.tone === 'tint';

            return (
              <StaggerItem key={service.slug} className={layout.span}>
                <Link
                  href={`/services/#${service.slug}`}
                  className={cn(
                    'group card-interactive-premium relative flex h-full flex-col justify-between gap-5 overflow-hidden rounded-2xl border p-6',
                    isNavy
                      ? 'bg-navy-mesh border-brand-navy-border text-white'
                      : isTint
                        ? 'border-brand-blue-border/80 bg-brand-blue-soft/55 hover:border-brand-blue/40 text-brand-navy'
                        : 'border-border hover:border-brand-blue/35 text-brand-navy bg-white',
                  )}
                >
                  {isNavy ? (
                    <div
                      aria-hidden="true"
                      className="bg-dot-grid-navy pointer-events-none absolute inset-0 opacity-60"
                    />
                  ) : null}

                  <div className="relative z-10 flex flex-col gap-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className={SERVICE_ICON_BOX_CLASS}>
                        <Icon className="size-5" aria-hidden="true" />
                      </span>

                      <ArrowRight
                        className={cn(
                          'size-4 transition-transform duration-200 group-hover:translate-x-0.5',
                          isNavy
                            ? 'text-sky-300'
                            : 'text-muted-foreground group-hover:text-brand-blue',
                        )}
                        aria-hidden="true"
                      />
                    </div>

                    <h3
                      className={cn(
                        'font-display text-lg font-semibold tracking-[-0.02em]',
                        isNavy ? 'text-white' : 'text-brand-navy',
                      )}
                    >
                      {service.title}
                    </h3>

                    <p
                      className={cn(
                        'text-sm leading-relaxed',
                        isNavy ? 'text-slate-300' : 'text-muted-foreground',
                      )}
                    >
                      {service.shortDescription}
                    </p>
                  </div>

                  <p
                    className={cn(
                      'relative z-10 text-xs font-medium',
                      isNavy ? 'text-sky-300' : 'text-brand-blue',
                    )}
                  >
                    {service.outcome}
                  </p>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </Section>
  );
}
