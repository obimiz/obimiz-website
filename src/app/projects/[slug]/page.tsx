import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/shared';
import { getAllProjectSlugs, getProjectBySlug } from '@/content';
import { KibrooCaseStudyView, StandardCaseStudyView } from '@/features/projects';
import { buildPageMetadata } from '@/lib/seo';
import { buildProjectJsonLd } from '@/lib/structured-data';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return buildPageMetadata({
    title: `${project.name} — Case Study`,
    description: project.summary,
    path: `/projects/${project.slug}/`,
    type: 'article',
  });
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <JsonLd data={buildProjectJsonLd(project)} />
      {project.isKibrooFlagship ? (
        <KibrooCaseStudyView project={project} />
      ) : (
        <StandardCaseStudyView project={project} />
      )}
    </>
  );
}
