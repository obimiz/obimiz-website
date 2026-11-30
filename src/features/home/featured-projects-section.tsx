import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import {
  Container,
  ProjectVisualStage,
  Reveal,
  Section,
  SectionHeading,
  StaggerGroup,
  StaggerItem,
  type ProjectVisualTheme,
} from '@/components/shared';
import { Button } from '@/components/ui';
import { getProjectBySlug } from '@/content';

const CLIENT_SPOTLIGHTS: readonly {
  slug: string;
  name: string;
  category: string;
  hostLabel: string;
  statusLabel: string;
  statusTone: 'success' | 'warning' | 'default';
  theme: ProjectVisualTheme;
  summary: string;
}[] = [
  {
    slug: 'zeller-resources',
    name: 'Zeller Resources Enterprises',
    category: 'E-Commerce Platform',
    hostLabel: 'zeller-resources-electronics-commerce.onrender.com',
    statusLabel: 'Development Completed',
    statusTone: 'warning',
    theme: 'zeller',
    summary:
      'Electronics e-commerce platform built with structured catalogues and a dedicated asset-acquisition financing workflow.',
  },
  {
    slug: 'image-grant-technology',
    name: 'Image Grant Technology',
    category: 'Commercial Corporate Website',
    hostLabel: 'imagegranttech.com',
    statusLabel: 'Completed & Live',
    statusTone: 'success',
    theme: 'image-grant',
    summary:
      'Product showcase, installation portfolio, and B2B quotation platform for commercial LED screen and digital bell systems.',
  },
];

export function FeaturedProjectsSection() {
  const kibroo = getProjectBySlug('kibroo');
  const kibrooImage = kibroo?.coverImagePath ?? kibroo?.screenshots[0]?.src;

  return (
    <Section
      id="featured-work"
      surface="muted"
      spacing="md"
      bordered="bottom"
      aria-labelledby="featured-work-heading"
    >
      <Container className="flex flex-col gap-9">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            headingId="featured-work-heading"
            eyebrow="Selected Work"
            title="Software delivered for real commercial use"
          />

          <Link
            href="/projects/"
            className="group text-brand-blue hover:text-brand-blue-dark inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold transition-colors"
          >
            View All Work
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        {/* Flagship Visual Spotlight: Kibroo */}
        <Reveal>
          <article className="group card-interactive-premium border-border hover:border-brand-blue/35 grid overflow-hidden rounded-2xl border bg-white lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ProjectVisualStage
                imageSrc={kibrooImage}
                imageAlt={
                  kibroo?.coverImageAlt ??
                  'Kibroo integrated business management platform landing page'
                }
                hostLabel="app.kibroo.com"
                categoryLabel="Kibroo · Flagship Commercial SaaS"
                statusLabel="Live & Operational"
                statusTone="success"
                theme="kibroo"
                aspect="video"
                className="h-full"
              />
            </div>

            <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5">
              <div className="flex flex-col gap-3">
                <p className="text-brand-blue text-xs font-semibold">
                  Flagship Proprietary Product
                </p>
                <h3 className="font-display text-brand-navy text-2xl font-bold tracking-[-0.025em]">
                  Kibroo
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Integrated business management and operations platform unifying POS, inventory,
                  accounting, storefront commerce, multi-branch controls, and payroll across five
                  onboarded businesses.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button asChild size="default" className="group/btn">
                  <Link href="/projects/kibroo/">
                    View Project
                    <ArrowRight
                      className="transition-transform duration-200 group-hover/btn:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>

                {kibroo?.liveUrl ? (
                  <a
                    href={kibroo.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-brand-blue inline-flex items-center gap-1 text-xs font-medium transition-colors"
                  >
                    kibroo.com
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                ) : null}

                {kibroo?.appUrl ? (
                  <a
                    href={kibroo.appUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-brand-blue inline-flex items-center gap-1 text-xs font-medium transition-colors"
                  >
                    Launch App
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </article>
        </Reveal>

        {/* Image-Led Client Showcase Row */}
        <StaggerGroup className="grid gap-6 md:grid-cols-2">
          {CLIENT_SPOTLIGHTS.map((item) => {
            const project = getProjectBySlug(item.slug);
            const cover = project?.coverImagePath ?? project?.screenshots[0]?.src;

            return (
              <StaggerItem key={item.slug}>
                <article className="group card-interactive-premium border-border hover:border-brand-blue/35 flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-white">
                  <div>
                    <ProjectVisualStage
                      imageSrc={cover}
                      imageAlt={project?.coverImageAlt ?? item.name}
                      hostLabel={item.hostLabel}
                      categoryLabel={item.category}
                      statusLabel={item.statusLabel}
                      statusTone={item.statusTone}
                      theme={item.theme}
                      aspect="video"
                    />

                    <div className="flex flex-col gap-2 p-6">
                      <p className="text-brand-blue text-xs font-semibold">{item.category}</p>
                      <h3 className="font-display text-brand-navy text-xl font-semibold">
                        {item.name}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  <div className="border-border/80 flex items-center justify-between gap-4 border-t px-6 py-4">
                    <Link
                      href={`/projects/${item.slug}/`}
                      className="text-brand-navy hover:text-brand-blue inline-flex items-center gap-1.5 text-sm font-semibold transition-colors"
                    >
                      View Project
                      <ArrowRight
                        className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>

                    {project?.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-brand-blue inline-flex items-center gap-1 text-xs font-medium transition-colors"
                      >
                        Visit Website
                        <ExternalLink className="size-3" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </Section>
  );
}
