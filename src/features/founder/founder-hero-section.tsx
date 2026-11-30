import Link from 'next/link';
import { ArrowLeft, Download, ExternalLink, FileText, Mail } from 'lucide-react';
import { Container, FounderPortrait, GitHubIcon, LinkedInIcon, Reveal } from '@/components/shared';
import { Button } from '@/components/ui';
import { FOUNDER_PROFILE } from '@/content';

export function FounderHeroSection() {
  const { githubUrl, linkedinUrl, email } = FOUNDER_PROFILE.links;

  return (
    <section className="bg-hero-mesh border-border relative overflow-hidden border-b py-12 sm:py-16">
      <div aria-hidden="true" className="bg-line-grid-light pointer-events-none absolute inset-0" />

      <Container className="relative z-10">
        <div className="mb-6">
          <Link
            href="/about/"
            className="text-muted-foreground hover:text-brand-blue inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            About Obimiz
          </Link>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal immediate className="flex flex-col items-start gap-4 lg:col-span-8">
            <p className="text-brand-blue text-sm font-semibold">Founder Portfolio</p>

            <div>
              <h1 className="font-display text-brand-navy text-3xl leading-[1.08] font-bold tracking-[-0.03em] sm:text-5xl">
                {FOUNDER_PROFILE.name}
              </h1>
              <p className="text-muted-foreground mt-1.5 text-base font-medium sm:text-lg">
                {FOUNDER_PROFILE.role}
              </p>
            </div>

            <div className="text-muted-foreground flex max-w-2xl flex-col gap-3 text-base leading-relaxed">
              {FOUNDER_PROFILE.fullBio.slice(0, 2).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <dl className="border-border mt-1 grid w-full gap-4 rounded-xl border bg-white/90 p-4 shadow-xs sm:grid-cols-3">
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

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {FOUNDER_PROFILE.resumePath ? (
                <Button asChild size="default">
                  <a
                    href={FOUNDER_PROFILE.resumePath}
                    download={FOUNDER_PROFILE.resumeDownloadFilename}
                  >
                    <Download aria-hidden="true" />
                    Download Résumé
                  </a>
                </Button>
              ) : (
                <Button asChild size="default">
                  <Link href="/contact/">
                    <FileText aria-hidden="true" />
                    Request Résumé
                  </Link>
                </Button>
              )}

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

              {email ? (
                <Button asChild size="default" variant="ghost">
                  <a href={`mailto:${email}`}>
                    <Mail aria-hidden="true" />
                    {email}
                  </a>
                </Button>
              ) : null}
            </div>
          </Reveal>

          <Reveal immediate delay={0.1} className="lg:col-span-4">
            <FounderPortrait size="lg" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
