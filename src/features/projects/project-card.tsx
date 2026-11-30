import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { ProjectVisualStage, type ProjectVisualTheme } from '@/components/shared';
import type { ProjectCaseStudy } from '@/types/content';

export interface ProjectCardProps {
  project: ProjectCaseStudy;
}

function getTheme(project: ProjectCaseStudy): ProjectVisualTheme {
  if (project.slug === 'kibroo') return 'kibroo';
  if (project.slug === 'zeller-resources') return 'zeller';
  if (project.slug === 'image-grant-technology') return 'image-grant';
  if (project.isInDevelopment) return 'healthcare';
  return 'implementation';
}

export function ProjectCard({ project }: ProjectCardProps) {
  const coverImage = project.coverImagePath ?? project.screenshots[0]?.src;
  const hostLabel = project.appUrl
    ? new URL(project.appUrl).host
    : project.liveUrl
      ? new URL(project.liveUrl).host
      : project.shortCategory;

  return (
    <article className="group card-interactive-premium border-border hover:border-brand-blue/35 flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-white">
      <div>
        <ProjectVisualStage
          imageSrc={coverImage}
          imageAlt={project.coverImageAlt ?? project.name}
          hostLabel={hostLabel}
          categoryLabel={project.shortCategory}
          statusLabel={project.isInDevelopment ? 'In Development' : project.status}
          statusTone={project.statusTone === 'default' ? 'default' : project.statusTone}
          theme={getTheme(project)}
          aspect="video"
        />

        <div className="flex flex-col gap-2 p-6">
          <p className="text-brand-blue text-xs font-semibold">{project.categoryLabel}</p>
          <h3 className="font-display text-brand-navy text-xl font-semibold tracking-[-0.02em]">
            {project.name}
          </h3>
          <p className="text-muted-foreground line-clamp-3 text-sm leading-relaxed">
            {project.tagline}
          </p>
        </div>
      </div>

      <div className="border-border/80 flex items-center justify-between gap-4 border-t px-6 py-4">
        <Link
          href={`/projects/${project.slug}/`}
          className="text-brand-navy hover:text-brand-blue inline-flex items-center gap-1.5 text-sm font-semibold transition-colors"
        >
          View Project
          <ArrowRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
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
            Visit Website
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>
        ) : project.publicRepoUrl ? (
          <a
            href={project.publicRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-brand-blue inline-flex items-center gap-1 text-xs font-medium transition-colors"
          >
            GitHub
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </article>
  );
}
