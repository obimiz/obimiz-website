import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Briefcase,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
} from 'lucide-react';
import {
  Container,
  FounderPortrait,
  GitHubIcon,
  LinkedInIcon,
  Section,
  SectionHeading,
} from '@/components/shared';
import { Badge, Button, Card } from '@/components/ui';
import { FOUNDER_PROFILE } from '@/content';

export function HomeFounderSection() {
  const { githubUrl, linkedinUrl } = FOUNDER_PROFILE.links;

  return (
    <Section surface="muted" spacing="md" bordered="bottom">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow="Founder-Led Engineering"
          title={`Led by ${FOUNDER_PROFILE.name}`}
          description="Obimiz pairs a structured commercial software studio with direct founder-level technical architecture and hands-on engineering."
        />

        <Card variant="default" padding="lg" className="bg-white">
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

              <p className="text-muted-foreground text-sm leading-relaxed sm:text-base">
                {FOUNDER_PROFILE.shortBio}
              </p>

              {/* Verified Experience, Education & Certification */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="border-border bg-surface-muted/70 flex flex-col gap-1 rounded-xl border p-3.5">
                  <span className="text-brand-blue inline-flex items-center gap-1.5 text-xs font-semibold">
                    <Briefcase className="size-3.5" aria-hidden="true" />
                    Experience
                  </span>
                  <span className="text-brand-navy text-xs leading-snug font-medium">
                    {FOUNDER_PROFILE.experienceSummary}
                  </span>
                </div>

                <div className="border-border bg-surface-muted/70 flex flex-col gap-1 rounded-xl border p-3.5">
                  <span className="text-brand-blue inline-flex items-center gap-1.5 text-xs font-semibold">
                    <GraduationCap className="size-3.5" aria-hidden="true" />
                    Education
                  </span>
                  <span className="text-brand-navy text-xs leading-snug font-medium">
                    {FOUNDER_PROFILE.education.degree}
                  </span>
                  <span className="text-muted-foreground text-[11px]">
                    {FOUNDER_PROFILE.education.institution}
                  </span>
                </div>

                <div className="border-border bg-surface-muted/70 flex flex-col gap-1 rounded-xl border p-3.5">
                  <span className="text-brand-blue inline-flex items-center gap-1.5 text-xs font-semibold">
                    <Award className="size-3.5" aria-hidden="true" />
                    Certification
                  </span>
                  <span className="text-brand-navy text-xs leading-snug font-medium">
                    {FOUNDER_PROFILE.certification.title}
                  </span>
                  <span className="text-muted-foreground text-[11px]">
                    {FOUNDER_PROFILE.certification.issuer}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Button asChild size="lg">
                  <Link href={FOUNDER_PROFILE.portfolioPath}>
                    View Founder Portfolio
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>

                {FOUNDER_PROFILE.resumePath ? (
                  <Button asChild size="default" variant="outline">
                    <a
                      href={FOUNDER_PROFILE.resumePath}
                      download={FOUNDER_PROFILE.resumeDownloadFilename}
                    >
                      <Download aria-hidden="true" />
                      Download Résumé
                    </a>
                  </Button>
                ) : (
                  <Button asChild size="default" variant="outline">
                    <Link href="/contact/">
                      <FileText aria-hidden="true" />
                      Request Résumé
                    </Link>
                  </Button>
                )}

                {linkedinUrl ? (
                  <Button asChild size="default" variant="ghost">
                    <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
                      <LinkedInIcon className="size-4" />
                      LinkedIn
                      <ExternalLink aria-hidden="true" />
                    </a>
                  </Button>
                ) : null}

                {githubUrl ? (
                  <Button asChild size="default" variant="ghost">
                    <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                      <GitHubIcon className="size-4" />
                      GitHub
                      <ExternalLink aria-hidden="true" />
                    </a>
                  </Button>
                ) : null}
              </div>
            </div>
          </div>
        </Card>
      </Container>
    </Section>
  );
}
