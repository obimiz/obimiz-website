import Link from 'next/link';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ExternalLink,
  Info,
  Layers,
} from 'lucide-react';
import { Container, CTABanner, Section, SectionHeading } from '@/components/shared';
import { Badge, Button, Card } from '@/components/ui';
import {
  KIBROO_CAPABILITY_PILLARS,
  KIBROO_CUSTOMER_IMPLEMENTATIONS,
  TRACTION_DISCLOSURE_NOTE,
  TRACTION_STATS,
} from '@/content';
import type { ProjectCaseStudy } from '@/types/content';
import { ProjectGallery } from './project-gallery';

export interface KibrooCaseStudyViewProps {
  project: ProjectCaseStudy;
}

export function KibrooCaseStudyView({ project }: KibrooCaseStudyViewProps) {
  return (
    <>
      {/* Hero */}
      <Section surface="navy" spacing="md" bordered="bottom" className="surface-grid-navy">
        <Container className="flex flex-col gap-8">
          <div>
            <Link
              href="/projects/"
              className="text-brand-navy-muted inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-white"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to All Projects
            </Link>
          </div>

          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-start gap-4 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="inverse" className="font-mono text-[11px] uppercase">
                  {project.categoryLabel}
                </Badge>
                <Badge variant="inverse">{project.status}</Badge>
              </div>

              <h1 className="font-display text-4xl leading-[1.08] font-bold tracking-[-0.03em] text-balance text-white sm:text-5xl">
                {project.name} — Multi-Tenant Business Management SaaS
              </h1>

              <p className="text-brand-navy-muted max-w-3xl text-base leading-relaxed text-pretty sm:text-lg">
                {project.summary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button asChild size="lg" variant="inverse">
                  <Link href="/contact/">
                    Request a Kibroo Demo
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="inverseOutline">
                  <a href="#customer-implementations">View 5 Customer Implementations</a>
                </Button>
                {project.liveUrl ? (
                  <Button asChild size="lg" variant="inverseOutline">
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      {project.liveUrlLabel ?? 'Visit Product Site'}
                      <ExternalLink aria-hidden="true" />
                    </a>
                  </Button>
                ) : null}
              </div>
            </div>

            <div className="lg:col-span-4">
              <Card variant="navy" padding="md" className="gap-3">
                <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-blue-300 uppercase">
                  <Layers className="size-4" aria-hidden="true" />
                  Product Status &amp; Links
                </div>
                <p className="text-brand-navy-muted text-sm leading-relaxed">
                  Active multi-tenant deployment built and maintained by Obimiz across Lagos, Abuja,
                  and Onitsha.
                </p>
                <div className="text-brand-navy-muted rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs">
                  {project.liveUrl
                    ? project.liveUrl
                    : 'Dedicated public Kibroo product URL pending verification.'}
                </div>
              </Card>
            </div>
          </div>

          {/* Verified Footprint Grid */}
          <div className="grid gap-3.5 pt-2 sm:grid-cols-2 lg:grid-cols-5">
            {TRACTION_STATS.map((stat) => (
              <div
                key={stat.id}
                className="border-brand-navy-border bg-brand-navy-surface/90 flex flex-col gap-1 rounded-xl border p-4"
              >
                <span className="font-display text-2xl font-bold text-white">{stat.value}</span>
                <span className="text-xs font-semibold text-blue-200">{stat.label}</span>
                <span className="text-brand-navy-muted text-xs leading-relaxed">{stat.detail}</span>
              </div>
            ))}
          </div>

          <div
            role="note"
            className="flex items-start gap-3 rounded-xl border border-blue-400/25 bg-blue-500/10 px-4 py-3 text-xs leading-relaxed text-blue-100 sm:text-sm"
          >
            <Info className="mt-0.5 size-4 shrink-0 text-blue-300" aria-hidden="true" />
            <p>{TRACTION_DISCLOSURE_NOTE}</p>
          </div>
        </Container>
      </Section>

      {/* Challenges & Solution */}
      <Section surface="white" spacing="md" bordered="bottom">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Product Context"
            title="Business challenges addressed and architectural approach"
            description={project.solutionOverview}
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <Card variant="muted" padding="md" className="gap-4">
              <div className="text-brand-navy flex items-center gap-2 text-xs font-semibold tracking-wider uppercase">
                <AlertCircle className="text-brand-blue size-4" aria-hidden="true" />
                Business Challenges Addressed
              </div>
              <ul className="flex flex-col gap-3">
                {project.businessChallenges.map((item) => (
                  <li
                    key={item}
                    className="text-muted-foreground flex items-start gap-2.5 text-sm leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="bg-brand-blue mt-2 size-1.5 shrink-0 rounded-full"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card variant="default" padding="md" className="gap-4 bg-white">
              <div className="text-brand-navy flex items-center gap-2 text-xs font-semibold tracking-wider uppercase">
                <CheckCircle2 className="text-brand-blue size-4" aria-hidden="true" />
                Core Implemented Platform Scope
              </div>
              <ul className="flex flex-col gap-2.5">
                {project.implementedFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="text-brand-navy flex items-start gap-2.5 text-sm leading-relaxed"
                  >
                    <Check className="text-brand-blue mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Comprehensive Kibroo Functional & Architectural Pillars */}
      <Section id="capabilities" surface="muted" spacing="md" bordered="bottom">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Architecture & Core Modules"
            title="Ten integrated capabilities built for daily commercial control"
            description="Every module in Kibroo is engineered to work together — eliminating disconnected POS tools, stock spreadsheets, and end-of-day blind spots."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {KIBROO_CAPABILITY_PILLARS.map((pillar, index) => (
              <Card key={pillar.id} variant="default" padding="md" className="gap-4 bg-white">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <span className="text-brand-blue font-mono text-xs font-semibold">
                      Module {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-brand-navy text-lg font-semibold">
                      {pillar.title}
                    </h3>
                  </div>
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed">{pillar.summary}</p>

                <ul className="border-border flex flex-col gap-2 border-t pt-3.5">
                  {pillar.details.map((detail) => (
                    <li
                      key={detail}
                      className="text-brand-navy flex items-start gap-2 text-xs leading-relaxed sm:text-sm"
                    >
                      <Check
                        className="text-brand-blue mt-0.5 size-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* Screenshots & Architecture Summary */}
      <Section surface="white" spacing="md" bordered="bottom">
        <Container className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Application Visuals & Architecture"
            title="Platform interface overview"
            description={project.techStackNote}
          />

          <div className="flex flex-wrap gap-2">
            {project.techStack.map((item) => (
              <Badge key={item} variant="soft">
                {item}
              </Badge>
            ))}
          </div>

          <ProjectGallery
            projectName={project.name}
            screenshots={project.screenshots}
            pendingMediaAreas={project.pendingMediaAreas}
          />
        </Container>
      </Section>

      {/* Five Customer Implementations */}
      <Section id="customer-implementations" surface="muted" spacing="md" bordered="bottom">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Customer Implementations"
            title="Five onboarded businesses across diverse commercial sectors"
            description="Representing at least nine documented branches, one confirmed warehouse, and over 40 combined reported staff and users across Lagos, Abuja, and Onitsha."
          />

          <div
            role="note"
            className="border-brand-blue-border bg-brand-blue-soft/75 text-brand-navy flex items-start gap-3 rounded-xl border px-4 py-3 text-xs leading-relaxed sm:text-sm"
          >
            <Info className="text-brand-blue mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <p>{TRACTION_DISCLOSURE_NOTE}</p>
          </div>

          <div className="flex flex-col gap-6">
            {KIBROO_CUSTOMER_IMPLEMENTATIONS.map((impl, index) => (
              <Card key={impl.slug} variant="default" className="overflow-hidden bg-white">
                <div className="border-border flex flex-col justify-between gap-4 border-b p-6 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-3.5">
                    <span className="border-brand-blue-border bg-brand-blue-soft text-brand-blue flex size-10 shrink-0 items-center justify-center rounded-xl border">
                      <Building2 className="size-5" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col gap-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="soft" className="font-mono text-[11px]">
                          Implementation 0{index + 1}
                        </Badge>
                        <Badge variant="outline">{impl.sector}</Badge>
                      </div>
                      <h3 className="font-display text-brand-navy text-xl font-semibold">
                        {impl.title}
                      </h3>
                      <p className="text-brand-blue text-sm font-medium">{impl.footprintSummary}</p>
                    </div>
                  </div>

                  <Button asChild size="sm" variant="outline" className="w-fit shrink-0">
                    <Link href={`/projects/${impl.slug}/`}>
                      Full Implementation View
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                </div>

                <div className="divide-border grid divide-y md:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
                  <div className="flex flex-col gap-2.5 p-5">
                    <h4 className="text-brand-blue font-mono text-[11px] font-semibold tracking-wider uppercase">
                      Business Challenges
                    </h4>
                    <ul className="flex flex-col gap-2">
                      {impl.businessChallenges.map((item) => (
                        <li key={item} className="text-muted-foreground text-xs leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-2.5 p-5">
                    <h4 className="text-brand-blue font-mono text-[11px] font-semibold tracking-wider uppercase">
                      Operational Requirements
                    </h4>
                    <ul className="flex flex-col gap-2">
                      {impl.operationalRequirements.map((item) => (
                        <li key={item} className="text-brand-navy text-xs leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-2.5 p-5">
                    <h4 className="text-brand-blue font-mono text-[11px] font-semibold tracking-wider uppercase">
                      Implemented Solutions
                    </h4>
                    <ul className="flex flex-col gap-2">
                      {impl.implementedSolutions.map((item) => (
                        <li key={item} className="text-brand-navy text-xs leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-surface-muted/50 flex flex-col gap-2.5 p-5">
                    <h4 className="text-brand-blue font-mono text-[11px] font-semibold tracking-wider uppercase">
                      Verified Outcomes
                    </h4>
                    <ul className="flex flex-col gap-2">
                      {impl.verifiedOutcomes.map((item) => (
                        <li
                          key={item}
                          className="text-brand-navy flex items-start gap-2 text-xs leading-relaxed"
                        >
                          <Check
                            className="text-brand-blue mt-0.5 size-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section surface="white" spacing="md">
        <Container>
          <CTABanner
            variant="navy"
            eyebrow="Deploy Kibroo"
            title="Bring multi-branch control and operational clarity to your business."
            description="Discuss how Kibroo can be configured for your branches, warehouse, inventory, accounting, and staff access controls."
            primaryAction={{ label: 'Request a Kibroo Consultation', href: '/contact/' }}
            secondaryAction={{ label: 'Explore Other Projects', href: '/projects/' }}
          />
        </Container>
      </Section>
    </>
  );
}
