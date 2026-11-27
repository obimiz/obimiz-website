import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Layers3 } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui';
import type { ProjectCaseStudy } from '@/types/content';

export interface ProjectCardProps {
  project: ProjectCaseStudy;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const statusVariant =
    project.statusTone === 'success'
      ? 'success'
      : project.statusTone === 'warning'
        ? 'warning'
        : 'soft';

  return (
    <Card variant="interactive" className="h-full justify-between overflow-hidden bg-white">
      <div>
        {/* Visual Header or Genuine Cover Image */}
        <div
          className={`relative flex h-44 flex-col justify-between border-b p-5 ${
            project.isKibrooFlagship
              ? 'surface-grid-navy border-brand-navy-border bg-brand-navy text-white'
              : 'surface-grid-light border-border bg-surface-muted text-brand-navy'
          }`}
        >
          {project.coverImagePath ? (
            <Image
              src={project.coverImagePath}
              alt={project.coverImageAlt ?? project.name}
              fill
              className="object-cover"
            />
          ) : (
            <>
              <div className="flex items-center justify-between gap-2">
                <Badge variant={project.isKibrooFlagship ? 'inverse' : 'outline'}>
                  {project.categoryLabel}
                </Badge>
                <Badge variant={project.isKibrooFlagship ? 'inverse' : statusVariant}>
                  {project.status}
                </Badge>
              </div>

              <div className="flex items-end justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <span
                    className={`font-mono text-[11px] tracking-wider uppercase ${
                      project.isKibrooFlagship ? 'text-blue-300' : 'text-brand-blue'
                    }`}
                  >
                    {project.shortCategory}
                  </span>
                  <span className="font-display text-xl font-bold tracking-tight">
                    {project.name}
                  </span>
                </div>
                <span
                  className={`flex size-9 shrink-0 items-center justify-center rounded-lg border ${
                    project.isKibrooFlagship
                      ? 'border-blue-400/30 bg-blue-500/15 text-blue-200'
                      : 'border-brand-blue-border text-brand-blue bg-white'
                  }`}
                >
                  <Layers3 className="size-4.5" aria-hidden="true" />
                </span>
              </div>
            </>
          )}
        </div>

        <CardHeader className="pb-3">
          <div className="flex items-center justify-between gap-2">
            <CardTitle className="text-brand-navy">{project.name}</CardTitle>
            {project.coverImagePath ? (
              <Badge variant={statusVariant}>{project.status}</Badge>
            ) : null}
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">{project.summary}</p>
        </CardHeader>

        <CardContent className="flex flex-col gap-4 pt-0">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 4).map((item) => (
              <Badge key={item} variant="neutral" className="text-[11px]">
                {item}
              </Badge>
            ))}
          </div>
        </CardContent>
      </div>

      <CardFooter className="border-border/80 bg-surface-muted/50 flex flex-wrap items-center justify-between gap-2 border-t py-3.5">
        <Button asChild variant="default" size="sm">
          <Link href={`/projects/${project.slug}/`}>
            View Case Study
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>

        {project.liveUrl ? (
          <Button asChild variant="outline" size="sm">
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Live Site
              <ExternalLink aria-hidden="true" />
            </a>
          </Button>
        ) : null}
      </CardFooter>
    </Card>
  );
}
