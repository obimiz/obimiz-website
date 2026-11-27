import Link from 'next/link';
import { ArrowLeft, ArrowRight, Download, ExternalLink, FileText, Mail } from 'lucide-react';
import { Container, FounderPortrait, Section } from '@/components/shared';
import { Badge, Button } from '@/components/ui';
import { FOUNDER_PROFILE } from '@/content';

export function FounderHeroSection() {
  const { githubUrl, linkedinUrl, email } = FOUNDER_PROFILE.links;

  return (
    <Section surface="white" spacing="md" bordered="bottom" className="surface-grid-light">
      <Container>
        <div className="mb-6">
          <Link
            href="/about/"
            className="text-muted-foreground hover:text-brand-blue inline-flex items-center gap-2 text-sm font-medium transition-colors"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to About Obimiz
          </Link>
        </div>

        <div className="animate-fade-up grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-start gap-5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="soft" className="font-mono text-[11px] uppercase">
                Founder Portfolio
              </Badge>
              <Badge variant="outline">{FOUNDER_PROFILE.companyRole}</Badge>
            </div>

            <div className="flex flex-col gap-2">
              <h1 className="font-display text-brand-navy text-4xl leading-[1.08] font-bold tracking-[-0.03em] sm:text-5xl">
                {FOUNDER_PROFILE.name}
              </h1>
              <p className="font-display text-brand-blue text-lg font-medium sm:text-xl">
                {FOUNDER_PROFILE.role}
              </p>
            </div>

            <div className="text-muted-foreground flex flex-col gap-3.5 text-base leading-relaxed">
              {FOUNDER_PROFILE.fullBio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {FOUNDER_PROFILE.coreCapabilities.map((item) => (
                <Badge key={item} variant="neutral">
                  {item}
                </Badge>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button asChild size="lg">
                <Link href="/contact/">
                  Start a Project With Obimiz
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>

              {FOUNDER_PROFILE.resumePath ? (
                <Button asChild size="lg" variant="outline">
                  <a href={FOUNDER_PROFILE.resumePath} download>
                    <Download aria-hidden="true" />
                    Download Résumé
                  </a>
                </Button>
              ) : (
                <Button asChild size="lg" variant="outline">
                  <Link href="/contact/">
                    <FileText aria-hidden="true" />
                    Request Résumé
                  </Link>
                </Button>
              )}

              {githubUrl ? (
                <Button asChild size="default" variant="ghost">
                  <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                    GitHub
                    <ExternalLink aria-hidden="true" />
                  </a>
                </Button>
              ) : null}

              {linkedinUrl ? (
                <Button asChild size="default" variant="ghost">
                  <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                    <ExternalLink aria-hidden="true" />
                  </a>
                </Button>
              ) : null}

              {email ? (
                <Button asChild size="default" variant="ghost">
                  <a href={`mailto:${email}`}>
                    <Mail aria-hidden="true" />
                    Email
                  </a>
                </Button>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-5">
            <FounderPortrait size="lg" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
