import Link from 'next/link';
import { ArrowRight, Check, Info } from 'lucide-react';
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
import {
  ENGINEERING_EXPERTISE,
  FEATURED_PROJECTS,
  TRACTION_DISCLOSURE_NOTE,
  TRACTION_STATS,
} from '@/content';

export function ExpertiseExperienceSection() {
  return (
    <>
      {/* Software Engineering & Business Technology Expertise */}
      <Section surface="muted" spacing="md" bordered="bottom">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Technical Expertise"
              title="Software engineering and business technology capabilities"
              description="We combine commercial workflow analysis with modern full-stack software engineering to build reliable operational platforms."
            />

            <Button asChild variant="outline" className="w-fit shrink-0">
              <Link href="/services/">
                Explore Full Service Catalogue
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {ENGINEERING_EXPERTISE.map((domain) => (
              <Card key={domain.title} variant="default" padding="md" className="gap-4 bg-white">
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-brand-navy text-lg font-semibold">
                    {domain.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {domain.description}
                  </p>
                </div>

                <ul className="border-border flex flex-col gap-2 border-t pt-4">
                  {domain.capabilities.map((item) => (
                    <li
                      key={item}
                      className="text-brand-navy flex items-start gap-2 text-xs leading-relaxed sm:text-sm"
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
            ))}
          </div>
        </Container>
      </Section>

      {/* Real-World Project & Customer Implementation Experience */}
      <Section surface="white" spacing="md" bordered="bottom">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Implementation Experience"
            title="Real-world software deployed in commercial environments"
            description="Our credibility is grounded in genuine product engineering and completed client platforms — reported transparently."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TRACTION_STATS.map((stat) => (
              <Card key={stat.id} variant="muted" padding="sm" className="gap-1.5">
                <span className="font-display text-brand-navy text-2xl font-bold tracking-tight">
                  {stat.value}
                </span>
                <span className="text-brand-navy text-xs font-semibold">{stat.label}</span>
                <span className="text-muted-foreground text-xs leading-relaxed">{stat.detail}</span>
              </Card>
            ))}
          </div>

          <div
            role="note"
            className="border-brand-blue-border bg-brand-blue-soft/75 text-brand-navy flex items-start gap-3 rounded-xl border px-4 py-3 text-xs leading-relaxed sm:text-sm"
          >
            <Info className="text-brand-blue mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <p>{TRACTION_DISCLOSURE_NOTE}</p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {FEATURED_PROJECTS.map((project) => (
              <Card key={project.slug} variant="default" className="h-full justify-between">
                <div>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-brand-blue font-mono text-[11px] uppercase">
                        {project.category}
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
                    <CardTitle className="text-brand-navy pt-1">{project.name}</CardTitle>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {project.summary}
                    </p>
                  </CardContent>
                </div>

                {project.technicalNote ? (
                  <CardFooter className="border-border/80 bg-surface-muted/60 border-t py-3">
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      {project.technicalNote}
                    </p>
                  </CardFooter>
                ) : null}
              </Card>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
