import Link from 'next/link';
import { ArrowRight, Building2, CheckCircle2, Layers, MapPin } from 'lucide-react';
import { Container, Section } from '@/components/shared';
import { Badge, Button, Card, CardContent, Separator } from '@/components/ui';
import { FEATURED_PROJECTS, HEADER_CTA, OBIMIZ_BRAND } from '@/content';

export function HeroSection() {
  return (
    <Section surface="white" spacing="lg" bordered="bottom" className="surface-grid-light">
      <Container>
        <div className="animate-fade-up grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary Value Proposition */}
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <Badge variant="soft" className="font-mono text-[11px] uppercase">
              {OBIMIZ_BRAND.tagline}
            </Badge>

            <h1 className="font-display text-brand-navy text-4xl leading-[1.06] font-bold tracking-[-0.03em] text-balance sm:text-5xl lg:text-[3.5rem]">
              {OBIMIZ_BRAND.headline}
            </h1>

            <p className="text-muted-foreground max-w-2xl text-base leading-relaxed text-pretty sm:text-lg">
              {OBIMIZ_BRAND.summary}
            </p>

            <div className="flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row sm:items-center">
              <Button asChild size="xl" className="w-full sm:w-auto">
                <Link href={HEADER_CTA.href}>
                  {HEADER_CTA.label}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="xl" variant="outline" className="w-full sm:w-auto">
                <a href="#featured-work">Explore Our Work</a>
              </Button>
            </div>

            <div className="text-muted-foreground flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-sm">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="text-brand-blue size-4 shrink-0" aria-hidden="true" />
                Custom Business Software &amp; SaaS
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="text-brand-blue size-4 shrink-0" aria-hidden="true" />
                E-Commerce &amp; Corporate Platforms
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="text-brand-blue size-4 shrink-0" aria-hidden="true" />
                Multi-Branch Operational Systems
              </span>
            </div>
          </div>

          {/* Executive Proof & Portfolio Snapshot Panel */}
          <div className="lg:col-span-5">
            <Card variant="elevated" className="border-brand-navy/10 overflow-hidden">
              <div className="surface-grid-navy border-brand-navy-border bg-brand-navy border-b p-6 text-white">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-blue-300 uppercase">
                    <Layers className="size-4" aria-hidden="true" />
                    Production Delivery
                  </span>
                  <Badge variant="inverse" className="font-mono text-[11px]">
                    3 Core Platforms
                  </Badge>
                </div>

                <p className="font-display mt-3 text-xl font-semibold tracking-tight text-white">
                  Software engineered for real commercial workflows.
                </p>

                <div className="text-brand-navy-muted mt-4 flex flex-wrap items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-3.5 text-blue-400" aria-hidden="true" />
                    {OBIMIZ_BRAND.operatingLocations.join(' · ')}
                  </span>
                  <span aria-hidden="true" className="text-brand-navy-border">
                    |
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="size-3.5 text-blue-400" aria-hidden="true" />5 Kibroo
                    Businesses · 9+ Branches
                  </span>
                </div>
              </div>

              <CardContent className="flex flex-col gap-3.5 bg-white p-6">
                {FEATURED_PROJECTS.map((project, index) => (
                  <div key={project.slug} className="flex flex-col gap-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-display text-brand-navy text-sm font-semibold">
                          {project.name}
                        </span>
                        <span className="text-muted-foreground text-xs">{project.category}</span>
                      </div>
                      <Badge
                        variant={
                          project.statusTone === 'success'
                            ? 'success'
                            : project.statusTone === 'warning'
                              ? 'warning'
                              : 'soft'
                        }
                        className="text-[11px]"
                      >
                        {project.status}
                      </Badge>
                    </div>
                    {index < FEATURED_PROJECTS.length - 1 ? <Separator /> : null}
                  </div>
                ))}

                <div className="pt-2">
                  <Button asChild variant="secondary" size="sm" className="w-full justify-between">
                    <a href="#kibroo">
                      <span>Explore Kibroo Flagship SaaS</span>
                      <ArrowRight aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>
    </Section>
  );
}
