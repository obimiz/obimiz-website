import Link from 'next/link';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ExternalLink,
  Info,
  ShieldAlert,
} from 'lucide-react';
import { Container, CTABanner, Section, SectionHeading } from '@/components/shared';
import { Badge, Button, Card } from '@/components/ui';
import { getRelatedProjects } from '@/content';
import type { ProjectCaseStudy } from '@/types/content';
import { ProjectCard } from './project-card';
import { ProjectGallery } from './project-gallery';

export interface StandardCaseStudyViewProps {
  project: ProjectCaseStudy;
}

export function StandardCaseStudyView({ project }: StandardCaseStudyViewProps) {
  const relatedProjects = getRelatedProjects(project.slug, 3);
  const statusVariant =
    project.statusTone === 'success'
      ? 'success'
      : project.statusTone === 'warning'
        ? 'warning'
        : 'soft';

  return (
    <>
      {/* Hero */}
      <Section surface="white" spacing="md" bordered="bottom" className="surface-grid-light">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/projects/"
              className="text-muted-foreground hover:text-brand-blue inline-flex items-center gap-2 text-sm font-medium transition-colors"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to All Projects
            </Link>

            {project.category === 'business-implementations' ? (
              <Link
                href="/projects/kibroo/"
                className="text-brand-blue inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
              >
                View Kibroo Product Case Study
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            ) : null}
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-start gap-4 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline">{project.categoryLabel}</Badge>
                <Badge variant={statusVariant}>{project.status}</Badge>
              </div>

              <h1 className="font-display text-brand-navy text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-balance sm:text-5xl">
                {project.name}
              </h1>

              <p className="font-display text-brand-blue text-lg font-medium">{project.tagline}</p>

              <p className="text-muted-foreground max-w-3xl text-base leading-relaxed sm:text-lg">
                {project.summary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {project.liveUrl ? (
                  <Button asChild size="lg">
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      {project.liveUrlLabel ?? 'Visit Live Website'}
                      <ExternalLink aria-hidden="true" />
                    </a>
                  </Button>
                ) : null}

                <Button asChild size="lg" variant={project.liveUrl ? 'outline' : 'default'}>
                  <Link href="/contact/">
                    Discuss a Similar Project
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Key Facts Card */}
            <div className="lg:col-span-4">
              <Card variant="elevated" padding="md" className="gap-4 bg-white">
                <h2 className="text-brand-blue font-mono text-xs font-semibold tracking-wider uppercase">
                  Project Snapshot
                </h2>
                <dl className="flex flex-col gap-3">
                  {project.keyFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="border-border flex flex-col gap-0.5 border-b pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <dt className="text-muted-foreground text-xs">{fact.label}</dt>
                      <dd className="text-brand-navy text-sm font-semibold">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </Card>
            </div>
          </div>

          {project.importantNotices && project.importantNotices.length > 0 ? (
            <div className="flex flex-col gap-2.5">
              {project.importantNotices.map((notice) => (
                <div
                  key={notice}
                  role="note"
                  className="bg-warning-soft text-brand-navy flex items-start gap-3 rounded-xl border border-amber-200 px-4 py-3 text-xs leading-relaxed sm:text-sm"
                >
                  <ShieldAlert className="text-warning mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <p>{notice}</p>
                </div>
              ))}
            </div>
          ) : null}
        </Container>
      </Section>

      {/* Challenges, Requirements & Solution */}
      <Section surface="muted" spacing="md" bordered="bottom">
        <Container className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Challenge & Solution"
            title="Understanding the operational need and engineered solution"
            description={project.solutionOverview}
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <Card variant="default" padding="md" className="gap-4 bg-white">
              <div className="text-brand-navy flex items-center gap-2 text-xs font-semibold tracking-wider uppercase">
                <AlertCircle className="text-brand-blue size-4" aria-hidden="true" />
                Business Challenges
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

            {project.operationalRequirements && project.operationalRequirements.length > 0 ? (
              <Card variant="default" padding="md" className="gap-4 bg-white">
                <div className="text-brand-navy flex items-center gap-2 text-xs font-semibold tracking-wider uppercase">
                  <Info className="text-brand-blue size-4" aria-hidden="true" />
                  Operational Requirements
                </div>
                <ul className="flex flex-col gap-3">
                  {project.operationalRequirements.map((item) => (
                    <li
                      key={item}
                      className="text-brand-navy flex items-start gap-2.5 text-sm leading-relaxed"
                    >
                      <Check
                        className="text-brand-blue mt-0.5 size-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ) : null}
          </div>
        </Container>
      </Section>

      {/* Implemented Features & Verified Outcomes */}
      <Section surface="white" spacing="md" bordered="bottom">
        <Container className="grid gap-6 lg:grid-cols-12">
          <Card variant="default" padding="md" className="gap-4 bg-white lg:col-span-7">
            <div className="text-brand-navy flex items-center gap-2 text-xs font-semibold tracking-wider uppercase">
              <CheckCircle2 className="text-brand-blue size-4" aria-hidden="true" />
              Implemented Features &amp; Capabilities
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

          <Card variant="navy" padding="md" className="justify-between gap-5 lg:col-span-5">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold tracking-wider text-blue-300 uppercase">
                  Verified Status &amp; Outcomes
                </span>
                <Badge variant="inverse">{project.status}</Badge>
              </div>
              <ul className="flex flex-col gap-3">
                {project.verifiedOutcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-white/90"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-blue-300" aria-hidden="true" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-brand-navy-border border-t pt-4">
              <p className="font-mono text-[11px] tracking-wider text-blue-300 uppercase">
                Verified Architecture &amp; Capabilities
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {project.techStack.map((item) => (
                  <Badge key={item} variant="inverse" className="text-[11px]">
                    {item}
                  </Badge>
                ))}
              </div>
              {project.techStackNote ? (
                <p className="text-brand-navy-muted mt-3 text-xs leading-relaxed">
                  {project.techStackNote}
                </p>
              ) : null}
            </div>
          </Card>
        </Container>
      </Section>

      {/* Screenshots / Visual Gallery */}
      <Section surface="muted" spacing="md" bordered="bottom">
        <Container className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Project Visuals"
            title="Screenshots & interface showcase"
            description="Verified platform imagery is presented where approved visual assets are available."
          />

          <ProjectGallery
            projectName={project.name}
            screenshots={project.screenshots}
            pendingMediaAreas={project.pendingMediaAreas}
          />
        </Container>
      </Section>

      {/* Related Projects */}
      <Section surface="white" spacing="md" bordered="bottom">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="More From Obimiz" title="Explore additional case studies" />
            <Button asChild variant="outline" size="sm" className="w-fit">
              <Link href="/projects/">
                View All Work
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {relatedProjects.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </Container>
      </Section>

      {/* Conversion CTA */}
      <Section surface="muted" spacing="md">
        <Container>
          <CTABanner
            variant="navy"
            eyebrow="Start a Project"
            title="Need a software platform built around your commercial workflows?"
            description="Share your operational goals with Obimiz to discuss custom software, e-commerce, business web platforms, or Kibroo deployment."
            primaryAction={{ label: 'Start a Project Enquiry', href: '/contact/' }}
            secondaryAction={{ label: 'Explore Services', href: '/services/' }}
          />
        </Container>
      </Section>
    </>
  );
}
