import Link from 'next/link';
import { ArrowRight, ExternalLink, Mail } from 'lucide-react';
import { Container, FounderPortrait, Section, SectionHeading } from '@/components/shared';
import { Badge, Button, Card } from '@/components/ui';
import { FOUNDER_PROFILE } from '@/content';

export function FounderSpotlightSection() {
  const { githubUrl, linkedinUrl, email } = FOUNDER_PROFILE.links;

  return (
    <Section id="founder" surface="white" spacing="md" bordered="bottom">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow="Founder & Technical Leadership"
          title={`Meet ${FOUNDER_PROFILE.name}`}
          description="Obimiz operates as a dedicated commercial software company backed by direct founder-led architecture and hands-on engineering."
        />

        <Card variant="default" padding="lg" className="bg-surface-muted/50">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <FounderPortrait size="md" />
            </div>

            <div className="flex flex-col gap-5 lg:col-span-8">
              <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-display text-brand-navy text-2xl font-bold tracking-tight">
                    {FOUNDER_PROFILE.name}
                  </h3>
                  <Badge variant="soft">{FOUNDER_PROFILE.companyRole}</Badge>
                </div>
                <p className="text-brand-blue text-sm font-medium">{FOUNDER_PROFILE.role}</p>
              </div>

              <div className="text-muted-foreground flex flex-col gap-3 text-sm leading-relaxed sm:text-base">
                <p>{FOUNDER_PROFILE.shortBio}</p>
                <p>{FOUNDER_PROFILE.fullBio[1]}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {FOUNDER_PROFILE.coreCapabilities.map((capability) => (
                  <Badge key={capability} variant="outline">
                    {capability}
                  </Badge>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button asChild size="lg">
                  <Link href={FOUNDER_PROFILE.portfolioPath}>
                    View Founder Portfolio
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>

                {githubUrl ? (
                  <Button asChild size="default" variant="outline">
                    <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                      GitHub
                      <ExternalLink aria-hidden="true" />
                    </a>
                  </Button>
                ) : null}

                {linkedinUrl ? (
                  <Button asChild size="default" variant="outline">
                    <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
                      LinkedIn
                      <ExternalLink aria-hidden="true" />
                    </a>
                  </Button>
                ) : null}

                {email ? (
                  <Button asChild size="default" variant="outline">
                    <a href={`mailto:${email}`}>
                      <Mail aria-hidden="true" />
                      Email
                    </a>
                  </Button>
                ) : (
                  <Button asChild size="lg" variant="outline">
                    <Link href="/contact/">Contact via Obimiz</Link>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Card>
      </Container>
    </Section>
  );
}
