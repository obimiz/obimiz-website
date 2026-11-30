import { Info } from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/shared';
import { PRODUCTS_IN_DEVELOPMENT } from '@/content';
import { ProjectCard } from './project-card';

export function ProductsInDevelopmentSection() {
  return (
    <Section id="products-in-development" surface="white" spacing="md" bordered="bottom">
      <Container className="flex flex-col gap-8">
        <SectionHeading
          eyebrow="Future Products · Active R&D"
          title="Products in Development"
          description="Proprietary Obimiz healthcare applications currently in active internal engineering. These products are not yet completed or commercially launched and are excluded from completed project statistics."
        />

        <div
          role="note"
          className="bg-warning-soft text-brand-navy flex items-start gap-3 rounded-xl border border-amber-200 px-4 py-3 text-xs leading-relaxed sm:text-sm"
        >
          <Info className="text-warning mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>
            Development progress figures are founder-reported estimates. Planned clinical
            capabilities are clearly separated from active development milestones on each project
            page, and no existing healthcare customers are claimed.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {PRODUCTS_IN_DEVELOPMENT.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
