import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllProjectSlugs, getProjectBySlug } from '@/content';
import { KibrooCaseStudyView, StandardCaseStudyView } from '@/features/projects';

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

  return {
    title: `${project.name} — Case Study`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  if (project.isKibrooFlagship) {
    return <KibrooCaseStudyView project={project} />;
  }

  return <StandardCaseStudyView project={project} />;
}
