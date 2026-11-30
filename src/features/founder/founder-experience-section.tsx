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
import { FOUNDER_PROFILE, PRODUCTS_IN_DEVELOPMENT, getProjectBySlug } from '@/content';

const PROJECT_THEME_MAP: Record<string, ProjectVisualTheme> = {
  kibroo: 'kibroo',
  'zeller-resources': 'zeller',
  'image-grant-technology': 'image-grant',
};

export function FounderExperienceSection() {
  return (
    <Section id="selected-projects" surface="white" spacing="md">
      <Container className="flex flex-col gap-9">
        <Reveal>
          <SectionHeading
            eyebrow="Selected Projects"
            title="Commercial platforms and active product engineering"
          />
        </Reveal>

        <StaggerGroup className="grid gap-6 lg:grid-cols-3">
          {FOUNDER_PROFILE.selectedProjects.map((project) => {
            const fullProject = getProjectBySlug(project.slug);
            const cover = fullProject?.coverImagePath ?? fullProject?.screenshots[0]?.src;
            const host = project.appUrl
              ? new URL(project.appUrl).host
              : project.liveUrl
                ? new URL(project.liveUrl).host
                : project.category;

            return (
              <StaggerItem key={project.slug}>
                <article className="group card-interactive-premium border-border hover:border-brand-blue/35 flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-white">
                  <div>
                    <ProjectVisualStage
                      imageSrc={cover}
                      imageAlt={project.name}
                      hostLabel={host}
                      categoryLabel={project.name}
                      statusLabel={project.status}
                      statusTone={project.statusTone}
                      theme={PROJECT_THEME_MAP[project.slug] ?? 'kibroo'}
                      aspect="card"
                    />

                    <div className="flex flex-col gap-2 p-5">
                      <p className="text-brand-blue text-xs font-semibold">{project.category}</p>
                      <h3 className="font-display text-brand-navy text-lg font-semibold">
                        {project.name}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {project.engineeringFocus}
                      </p>
                      {project.note ? (
                        <p className="text-muted-foreground text-xs leading-relaxed">
                          {project.note}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="border-border/80 flex flex-wrap items-center gap-4 border-t px-5 py-3.5 text-sm">
                    <Link
                      href={`/projects/${project.slug}/`}
                      className="text-brand-navy hover:text-brand-blue inline-flex items-center gap-1 font-semibold transition-colors"
                    >
                      View Project
                      <ArrowRight
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-brand-blue inline-flex items-center gap-1 text-xs font-medium transition-colors"
                      >
                        Website
                        <ExternalLink className="size-3" aria-hidden="true" />
                      </a>
                    ) : null}

                    {project.appUrl ? (
                      <a
                        href={project.appUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-brand-blue inline-flex items-center gap-1 text-xs font-medium transition-colors"
                      >
                        App
                        <ExternalLink className="size-3" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Concise Healthcare R&D Note */}
        <Reveal>
          <div className="border-border bg-surface-muted/70 rounded-2xl border p-6">
            <div>
              <h3 className="font-display text-brand-navy text-base font-semibold">
                Products in Development (Healthcare R&amp;D)
              </h3>
              <p className="text-muted-foreground mt-0.5 text-xs">
                Proprietary internal products under active engineering — not yet commercially
                launched; detailed progress estimates are documented inside each project page.
              </p>
            </div>

            <div className="border-border mt-4 grid gap-4 border-t pt-4 sm:grid-cols-2">
              {PRODUCTS_IN_DEVELOPMENT.map((product) => (
                <div key={product.slug} className="flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      href={`/projects/${product.slug}/`}
                      className="font-display text-brand-navy hover:text-brand-blue text-sm font-semibold transition-colors"
                    >
                      {product.name}
                    </Link>
                    <span className="text-warning inline-flex items-center gap-1.5 text-xs font-medium">
                      <span aria-hidden="true" className="bg-warning size-1.5 rounded-full" />
                      In Development
                    </span>
                  </div>
                  <p className="text-muted-foreground text-xs leading-relaxed">{product.tagline}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
