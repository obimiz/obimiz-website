import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, Layers3 } from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/shared';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui';
import { FEATURED_PROJECTS } from '@/content';

export function FeaturedProjectsSection() {
  return (
    <Section id="featured-work" surface="white" spacing="md" bordered="bottom">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected platforms built for real commercial use"
            description="A transparent look at our flagship SaaS product and completed client platforms — including exact delivery status and integration notes."
          />

          <Button asChild variant="outline" size="default" className="w-fit shrink-0">
            <Link href="/projects/">
              View Full Portfolio
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((project) => (
            <Card
              key={project.slug}
              variant="interactive"
              className="h-full justify-between overflow-hidden"
            >
              <div>
                {/* Genuine Project Image Slot or Clean Architectural Visual Header */}
                <div className="border-border bg-surface-muted relative flex h-44 flex-col justify-between border-b p-5">
                  {project.imagePath ? (
                    <Image
                      src={project.imagePath}
                      alt={project.imageAlt ?? project.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <>
                      <div className="flex items-center justify-between gap-2">
                        <span className="border-brand-blue-border text-brand-blue inline-flex size-9 items-center justify-center rounded-lg border bg-white shadow-xs">
                          <Layers3 className="size-4.5" aria-hidden="true" />
                        </span>
                        <Badge
                          variant={
                            project.statusTone === 'success'
                              ? 'success'
                              : project.statusTone === 'warning'
                                ? 'warning'
                                : 'soft'
                          }
                        >
                          {project.status}
                        </Badge>
                      </div>

                      <div className="flex flex-col gap-1">
                        <span className="text-brand-blue font-mono text-[11px] tracking-wider uppercase">
                          {project.category}
                        </span>
                        <span className="font-display text-brand-navy text-2xl font-bold tracking-tight">
                          {project.name}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-brand-navy">{project.name}</CardTitle>
                    {project.imagePath ? (
                      <Badge
                        variant={
                          project.statusTone === 'success'
                            ? 'success'
                            : project.statusTone === 'warning'
                              ? 'warning'
                              : 'soft'
                        }
                      >
                        {project.status}
                      </Badge>
                    ) : null}
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">{project.summary}</p>
                </CardHeader>

                <CardContent className="pt-0">
                  <ul className="flex flex-col gap-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="text-brand-navy flex items-start gap-2 text-xs leading-relaxed"
                      >
                        <Check
                          className="text-brand-blue mt-0.5 size-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </div>

              <CardFooter className="border-border/80 bg-surface-muted/60 flex flex-col items-start gap-3 border-t py-4">
                {project.technicalNote ? (
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {project.technicalNote}
                  </p>
                ) : null}
                <Button asChild variant="link" size="sm" className="px-0">
                  <Link href={`/projects/${project.slug}/`}>
                    Read Case Study
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
