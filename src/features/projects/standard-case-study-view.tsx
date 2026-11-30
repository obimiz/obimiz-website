import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, ExternalLink, Lock, ShieldAlert } from 'lucide-react';
import { Container, Reveal, Section, SectionHeading } from '@/components/shared';
import { Button } from '@/components/ui';
import { getRelatedProjects } from '@/content';
import type { ProjectCaseStudy } from '@/types/content';
import { ProjectGallery } from './project-gallery';

export interface StandardCaseStudyViewProps {
  project: ProjectCaseStudy;
}

export function StandardCaseStudyView({ project }: StandardCaseStudyViewProps) {
  const relatedProjects = getRelatedProjects(project.slug, 3);

  return (
    <>
      {/* Project Overview */}
      <section className="bg-hero-mesh border-border relative overflow-hidden border-b py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="bg-line-grid-light pointer-events-none absolute inset-0"
        />

        <Container className="relative z-10 flex flex-col gap-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/projects/"
              className="text-muted-foreground hover:text-brand-blue inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              All Projects
            </Link>

            {project.category === 'business-implementations' ? (
              <Link
                href="/projects/kibroo/"
                className="text-brand-blue inline-flex items-center gap-1 text-sm font-medium hover:underline"
              >
                Kibroo Platform Overview
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            ) : null}
          </div>

          <Reveal immediate className="grid items-start gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-start gap-4 lg:col-span-8">
              <p className="text-brand-blue text-sm font-semibold">
                {project.categoryLabel} · {project.status}
              </p>

              <h1 className="font-display text-brand-navy text-3xl leading-[1.1] font-bold tracking-[-0.03em] sm:text-4xl lg:text-[2.625rem]">
                {project.name}
              </h1>

              <p className="text-muted-foreground max-w-2xl text-base leading-relaxed">
                {project.summary}
              </p>

              {project.isInDevelopment &&
              project.developmentProgressLabel &&
              typeof project.developmentProgressPercent === 'number' ? (
                <div className="border-border flex w-full max-w-md flex-col gap-2 rounded-xl border bg-white/90 p-3.5 shadow-xs">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-brand-navy font-medium">Estimated Progress</span>
                    <span className="text-warning font-semibold">
                      {project.developmentProgressLabel}
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={`${project.name} founder-reported development progress`}
                    aria-valuenow={project.developmentProgressPercent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="h-2 w-full overflow-hidden rounded-full bg-slate-200"
                  >
                    <div
                      className="bg-brand-blue h-full rounded-full"
                      style={{ width: `${project.developmentProgressPercent}%` }}
                    />
                  </div>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {project.liveUrl ? (
                  <Button asChild size="default">
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      {project.liveUrlLabel ?? 'Visit Website'}
                      <ExternalLink aria-hidden="true" />
                    </a>
                  </Button>
                ) : null}

                {project.publicRepoUrl ? (
                  <Button asChild size="default" variant="outline">
                    <a href={project.publicRepoUrl} target="_blank" rel="noopener noreferrer">
                      View GitHub Repository
                      <ExternalLink aria-hidden="true" />
                    </a>
                  </Button>
                ) : null}

                <Button asChild size="default" variant={project.liveUrl ? 'outline' : 'default'}>
                  <Link href="/contact/">
                    Discuss a Similar Project
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Concise Key Facts */}
            <div className="border-border rounded-2xl border bg-white/95 p-5 shadow-xs lg:col-span-4">
              <h2 className="font-display text-brand-navy text-sm font-semibold">Project Facts</h2>
              <dl className="mt-3 flex flex-col gap-2.5 text-sm">
                {project.keyFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="border-border flex flex-col gap-0.5 border-b pb-2 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-muted-foreground text-xs">{fact.label}</dt>
                    <dd className="text-brand-navy text-sm font-medium">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              {project.sourceCodeNotice ? (
                <p className="text-muted-foreground border-border mt-3 flex items-start gap-2 border-t pt-3 text-xs">
                  <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                  <span>{project.sourceCodeNotice}</span>
                </p>
              ) : null}
            </div>
          </Reveal>

          {project.importantNotices && project.importantNotices.length > 0 ? (
            <div className="flex flex-col gap-2">
              {project.importantNotices.map((notice) => (
                <div
                  key={notice}
                  role="note"
                  className="bg-warning-soft text-brand-navy flex items-start gap-2.5 rounded-xl border border-amber-200 px-4 py-3 text-xs leading-relaxed"
                >
                  <ShieldAlert className="text-warning mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <p>{notice}</p>
                </div>
              ))}
            </div>
          ) : null}
        </Container>
      </section>

      {/* Challenge & Delivered Solution */}
      <Section surface="muted" spacing="md" bordered="bottom">
        <Container>
          <Reveal className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-brand-navy text-xl font-semibold">
                Business Challenge
              </h2>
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
              <h2 className="font-display text-brand-navy text-xl font-semibold">
                Delivered Solution
              </h2>
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                {project.solutionOverview}
              </p>
              {project.techStackNote ? (
                <p className="text-muted-foreground mt-3 text-xs leading-relaxed">
                  {project.techStackNote}
                </p>
              ) : null}
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Key Capabilities & Verified Status */}
      <Section surface="white" spacing="md" bordered="bottom">
        <Container>
          <Reveal className="grid gap-10 lg:grid-cols-12">
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div>
                <h2 className="font-display text-brand-navy text-xl font-semibold">
                  Key Capabilities
                </h2>
                <ul className="text-brand-navy mt-3 flex flex-col gap-2 text-sm leading-relaxed">
                  {project.implementedFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        className="text-brand-blue mt-0.5 size-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.plannedCapabilities && project.plannedCapabilities.length > 0 ? (
                <div className="border-border border-t pt-5">
                  <h3 className="font-display text-brand-navy text-base font-semibold">
                    Planned Capabilities (Upcoming)
                  </h3>
                  <ul className="text-muted-foreground mt-2.5 flex flex-col gap-2 text-sm leading-relaxed">
                    {project.plannedCapabilities.map((planned) => (
                      <li key={planned} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="bg-warning mt-2 size-1.5 shrink-0 rounded-full"
                        />
                        <span>{planned}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            <div className="border-border bg-surface-muted/70 rounded-2xl border p-6 lg:col-span-5">
              <h2 className="font-display text-brand-navy text-base font-semibold">
                {project.isInDevelopment ? 'Development Status' : 'Project Status & Outcomes'}
              </h2>
              <ul className="text-muted-foreground mt-3 flex flex-col gap-2.5 text-sm leading-relaxed">
                {project.verifiedOutcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2">
                    <Check className="text-brand-blue mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Screenshots */}
      <Section surface="muted" spacing="md" bordered="bottom">
        <Container className="flex flex-col gap-5">
          <Reveal>
            <SectionHeading eyebrow="Visuals" title="Project screenshots" />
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

      {/* Compact Related Projects Strip */}
      <Section surface="white" spacing="sm">
        <Container className="flex flex-col gap-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-brand-navy text-lg font-semibold">More Projects</h2>
            <Link href="/projects/" className="text-brand-blue text-sm font-medium hover:underline">
              View All Work
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {relatedProjects.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}/`}
                className="group card-interactive-premium border-border hover:border-brand-blue/40 flex flex-col gap-1 rounded-xl border bg-white p-4"
              >
                <span className="text-brand-blue text-xs font-medium">{item.categoryLabel}</span>
                <span className="font-display text-brand-navy group-hover:text-brand-blue text-sm font-semibold transition-colors">
                  {item.name}
                </span>
                <span className="text-muted-foreground line-clamp-2 text-xs leading-relaxed">
                  {item.tagline}
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
