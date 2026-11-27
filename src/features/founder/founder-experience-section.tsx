import { Check, CheckCircle2 } from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/shared';
import { Badge, Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui';
import { FOUNDER_PROFILE } from '@/content';

export function FounderExperienceSection() {
  return (
    <>
      {/* Software Development Experience */}
      <Section surface="white" spacing="md" bordered="bottom">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Software Development Experience"
            title="Leadership rooted in shipped commercial platforms"
            description="Focused experience building and implementing multi-branch business software, e-commerce systems, and commercial technology platforms through Obimiz."
          />

          <div className="grid gap-6 lg:grid-cols-2">
            {FOUNDER_PROFILE.experienceTracks.map((track) => (
              <Card key={track.title} variant="muted" padding="md" className="gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-brand-blue font-mono text-xs tracking-wider uppercase">
                    {track.context}
                  </span>
                  <h3 className="font-display text-brand-navy text-lg font-semibold">
                    {track.title}
                  </h3>
                  <p className="text-muted-foreground pt-1 text-sm leading-relaxed">
                    {track.summary}
                  </p>
                </div>

                <ul className="border-border flex flex-col gap-2.5 border-t pt-4">
                  {track.focusPoints.map((point) => (
                    <li
                      key={point}
                      className="text-brand-navy flex items-start gap-2.5 text-sm leading-relaxed"
                    >
                      <CheckCircle2
                        className="text-brand-blue mt-0.5 size-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* Selected Projects */}
      <Section
        id="selected-projects"
        surface="navy"
        spacing="md"
        bordered="both"
        className="surface-grid-navy"
      >
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Selected Projects"
            title="Key platforms architected and delivered"
            description="Production software projects led through Obimiz — covering multi-branch SaaS, electronics e-commerce, and commercial technology platforms."
            tone="inverse"
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {FOUNDER_PROFILE.selectedProjects.map((project) => (
              <Card key={project.slug} variant="navy" className="h-full justify-between">
                <div>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-blue-300 uppercase">
                        {project.category}
                      </span>
                      <Badge variant="inverse">{project.status}</Badge>
                    </div>
                    <CardTitle className="pt-1 text-white">{project.name}</CardTitle>
                  </CardHeader>

                  <CardContent className="flex flex-col gap-4 pt-0">
                    <p className="text-brand-navy-muted text-sm leading-relaxed">
                      {project.engineeringFocus}
                    </p>

                    <ul className="border-brand-navy-border flex flex-col gap-2 border-t pt-3.5">
                      {project.technicalScope.map((scope) => (
                        <li
                          key={scope}
                          className="flex items-start gap-2 text-xs leading-relaxed text-white/90"
                        >
                          <Check
                            className="mt-0.5 size-3.5 shrink-0 text-blue-300"
                            aria-hidden="true"
                          />
                          <span>{scope}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>

                {project.note ? (
                  <CardFooter className="border-brand-navy-border bg-brand-navy/60 border-t py-3.5">
                    <p className="text-brand-navy-muted text-xs leading-relaxed">{project.note}</p>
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
