import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, ExternalLink, Lock } from 'lucide-react';
import {
  Container,
  Reveal,
  Section,
  SectionHeading,
  StaggerGroup,
  StaggerItem,
} from '@/components/shared';
import { Button } from '@/components/ui';
import {
  KIBROO_CUSTOMER_IMPLEMENTATIONS,
  TRACTION_DISCLOSURE_NOTE,
  TRACTION_STATS,
} from '@/content';
import type { ProjectCaseStudy } from '@/types/content';
import { ProjectGallery } from './project-gallery';

export interface KibrooCaseStudyViewProps {
  project: ProjectCaseStudy;
}

const KIBROO_CAPABILITY_GROUPS = [
  {
    title: 'Sales, POS & Storefront',
    summary: 'Unified in-store billing, configured pricing tiers, and connected digital commerce.',
    items: [
      'POS, sales, and fast retail counter billing',
      'Configured price levels for retail, wholesale, and customer tiers',
      'Integrated storefront and online order management',
    ],
  },
  {
    title: 'Inventory, Suppliers & Branch Control',
    summary: 'Real-time stock accountability across multiple branches and warehouse hubs.',
    items: [
      'Multi-branch and warehouse inventory management',
      'Suppliers, procurement, and structured stock taking',
      'Daily trading-day controls and project / job costing',
    ],
  },
  {
    title: 'Accounting, Credit & Expense Management',
    summary: 'Clear financial tracking tied directly to commercial transactions.',
    items: [
      'Integrated accounting and financial management',
      'Credit and debtor management',
      'Expense management, reporting, and operational analytics',
    ],
  },
  {
    title: 'People, Access & Expanding ERP Controls',
    summary: 'Role governance and newly implemented internal team administration.',
    items: [
      'Roles and permissions across cashiers, supervisors, and management',
      'Payroll Management (newly implemented)',
      'Staff Wallet Management (newly implemented)',
    ],
  },
] as const;

export function KibrooCaseStudyView({ project }: KibrooCaseStudyViewProps) {
  return (
    <>
      {/* Project Overview */}
      <section className="bg-navy-mesh relative overflow-hidden border-b border-white/10 py-12 text-white sm:py-16">
        <div
          aria-hidden="true"
          className="bg-dot-grid-navy pointer-events-none absolute inset-0 opacity-70"
        />

        <Container className="relative z-10 flex flex-col gap-7">
          <div>
            <Link
              href="/projects/"
              className="text-brand-navy-muted inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-white"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              All Projects
            </Link>
          </div>

          <Reveal immediate className="grid items-start gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-start gap-4 lg:col-span-8">
              <p className="text-sm font-semibold text-sky-300">
                {project.categoryLabel} · {project.status}
              </p>

              <h1 className="font-display text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-5xl">
                Kibroo — Integrated Business Management &amp; Operations Platform
              </h1>

              <p className="text-brand-navy-muted max-w-2xl text-base leading-relaxed">
                {project.summary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {project.liveUrl ? (
                  <Button asChild size="default" variant="inverse">
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      Visit Website
                      <ExternalLink aria-hidden="true" />
                    </a>
                  </Button>
                ) : null}

                {project.appUrl ? (
                  <Button asChild size="default" variant="inverseOutline">
                    <a href={project.appUrl} target="_blank" rel="noopener noreferrer">
                      Launch Application
                      <ExternalLink aria-hidden="true" />
                    </a>
                  </Button>
                ) : null}

                <Button asChild size="default" variant="inverseOutline">
                  <Link href="/contact/">
                    Request a Demo
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-5 backdrop-blur-xs lg:col-span-4">
              <dl className="flex flex-col gap-3 text-sm">
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                  <dt className="text-brand-navy-muted text-xs">Marketing Website</dt>
                  <dd>
                    <a
                      href="https://kibroo.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-sky-300 hover:text-white hover:underline"
                    >
                      kibroo.com
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                  <dt className="text-brand-navy-muted text-xs">Live Application</dt>
                  <dd>
                    <a
                      href="https://app.kibroo.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-sky-300 hover:text-white hover:underline"
                    >
                      app.kibroo.com
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-brand-navy-muted text-xs">Source Code</dt>
                  <dd className="text-brand-navy-muted inline-flex items-center gap-1 text-xs">
                    <Lock className="size-3" aria-hidden="true" />
                    Proprietary
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>

          {/* Verified Footprint */}
          <div className="grid grid-cols-2 gap-6 border-t border-white/10 pt-6 lg:grid-cols-5">
            {TRACTION_STATS.map((stat) => (
              <div key={stat.id} className="flex flex-col gap-0.5">
                <span className="font-display text-2xl font-bold text-white">{stat.value}</span>
                <span className="text-xs font-medium text-sky-200">{stat.label}</span>
              </div>
            ))}
          </div>

          <p className="text-xs leading-relaxed text-slate-400">
            {TRACTION_DISCLOSURE_NOTE} Scope note: Kibroo is an integrated business management and
            operations platform with expanding ERP-style capabilities; it does not claim full
            enterprise ERP coverage or regulated banking services.
          </p>
        </Container>
      </section>

      {/* Business Challenge & Delivered Solution */}
      <Section surface="white" spacing="md" bordered="bottom">
        <Container className="flex flex-col gap-8">
          <Reveal>
            <SectionHeading
              eyebrow="Challenge & Solution"
              title="Unifying fragmented multi-branch business workflows"
            />
          </Reveal>

          <Reveal delay={0.05} className="grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className="font-display text-brand-navy text-base font-semibold">
                Business Challenge
              </h3>
              <ul className="text-muted-foreground mt-3 flex flex-col gap-2.5 text-sm leading-relaxed">
                {project.businessChallenges.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="bg-brand-blue mt-2 size-1.5 shrink-0 rounded-full"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-brand-navy text-base font-semibold">
                Delivered Solution
              </h3>
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                {project.solutionOverview}
              </p>
              <p className="text-muted-foreground mt-3 text-xs leading-relaxed">
                {project.techStackNote}
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Key Capabilities — 4 Logical Categories */}
      <Section id="capabilities" surface="muted" spacing="md" bordered="bottom">
        <Container className="flex flex-col gap-8">
          <Reveal>
            <SectionHeading
              eyebrow="Key Capabilities"
              title="Connected modules across commercial operations"
            />
          </Reveal>

          <StaggerGroup className="grid gap-5 md:grid-cols-2">
            {KIBROO_CAPABILITY_GROUPS.map((group) => (
              <StaggerItem key={group.title}>
                <div className="card-interactive-premium border-border hover:border-brand-blue/35 flex h-full flex-col gap-3 rounded-2xl border bg-white p-6">
                  <h3 className="font-display text-brand-navy text-base font-semibold">
                    {group.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{group.summary}</p>
                  <ul className="border-border/80 text-brand-navy mt-1 flex flex-col gap-1.5 border-t pt-3 text-sm">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="text-brand-blue mt-0.5 size-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </Section>

      {/* Genuine Screenshots */}
      <Section surface="white" spacing="md" bordered="bottom">
        <Container className="flex flex-col gap-6">
          <Reveal>
            <SectionHeading eyebrow="Interface" title="Product screenshots" />
          </Reveal>
          <Reveal delay={0.05}>
            <ProjectGallery
              projectName={project.name}
              screenshots={project.screenshots}
              pendingMediaAreas={project.pendingMediaAreas}
            />
          </Reveal>
        </Container>
      </Section>

      {/* Five Customer Implementations — Compact Structured List */}
      <Section id="customer-implementations" surface="muted" spacing="md">
        <Container className="flex flex-col gap-7">
          <Reveal>
            <SectionHeading
              eyebrow="Customer Implementations"
              title="Five businesses onboarded across Lagos, Abuja, and Onitsha"
              description="Covering at least nine documented branches and one confirmed warehouse."
            />
          </Reveal>

          <Reveal delay={0.05}>
            <div className="divide-border border-border divide-y overflow-hidden rounded-2xl border bg-white shadow-xs">
              {KIBROO_CUSTOMER_IMPLEMENTATIONS.map((impl) => (
                <div
                  key={impl.slug}
                  className="hover:bg-surface-muted/60 flex flex-col justify-between gap-3 p-5 transition-colors sm:flex-row sm:items-center"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="text-brand-blue font-semibold">{impl.sector}</span>
                      <span className="text-muted-foreground">· {impl.footprintSummary}</span>
                    </div>
                    <h3 className="font-display text-brand-navy text-base font-semibold">
                      {impl.title}
                    </h3>
                    <p className="text-muted-foreground max-w-2xl text-xs leading-relaxed">
                      {impl.verifiedOutcomes[0]}
                    </p>
                  </div>

                  <Link
                    href={`/projects/${impl.slug}/`}
                    className="text-brand-navy hover:text-brand-blue inline-flex shrink-0 items-center gap-1 text-sm font-semibold transition-colors"
                  >
                    View Case Study
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
