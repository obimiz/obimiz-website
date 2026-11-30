import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import {
  Container,
  FounderPortrait,
  GitHubIcon,
  LinkedInIcon,
  Reveal,
  Section,
  SectionHeading,
} from '@/components/shared';
import { Button } from '@/components/ui';
import { FOUNDER_PROFILE } from '@/content';

export function FounderSpotlightSection() {
  const { githubUrl, linkedinUrl } = FOUNDER_PROFILE.links;

  return (
    <Section surface="white" spacing="md" aria-labelledby="founder-heading">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <FounderPortrait size="md" />
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col items-start gap-4 lg:col-span-8">
            <SectionHeading
              headingId="founder-heading"
              eyebrow="Founder"
              title={FOUNDER_PROFILE.name}
            />

            <p className="text-brand-blue -mt-1.5 text-sm font-semibold">{FOUNDER_PROFILE.role}</p>

            <p className="text-muted-foreground max-w-2xl text-base leading-relaxed">
              {FOUNDER_PROFILE.shortBio}
            </p>

            <dl className="border-border grid w-full gap-4 border-y py-4 sm:grid-cols-3">
              <div>
                <dt className="text-muted-foreground text-xs">Experience</dt>
                <dd className="text-brand-navy mt-0.5 text-sm font-semibold">
                  {FOUNDER_PROFILE.experienceSummary}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground text-xs">Education</dt>
                <dd className="text-brand-navy mt-0.5 text-sm font-semibold">
                  {FOUNDER_PROFILE.education.degree}
                </dd>
                <dd className="text-muted-foreground text-xs">
                  {FOUNDER_PROFILE.education.institution}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground text-xs">Certification</dt>
                <dd className="text-brand-navy mt-0.5 text-sm font-semibold">
                  {FOUNDER_PROFILE.certification.title}
                </dd>
                <dd className="text-muted-foreground text-xs">
                  {FOUNDER_PROFILE.certification.issuer}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild size="default" className="group">
                <Link href={FOUNDER_PROFILE.portfolioPath}>
                  View Founder Portfolio
                  <ArrowRight
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </Button>

              {linkedinUrl ? (
                <Button asChild size="default" variant="outline">
                  <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
                    <LinkedInIcon className="size-4" />
                    LinkedIn
                    <ExternalLink aria-hidden="true" />
                  </a>
                </Button>
              ) : null}

              {githubUrl ? (
                <Button asChild size="default" variant="outline">
                  <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                    <GitHubIcon className="size-4" />
                    GitHub
                    <ExternalLink aria-hidden="true" />
                  </a>
                </Button>
              ) : null}
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
