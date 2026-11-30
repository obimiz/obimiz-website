import Link from 'next/link';
import {
  ArrowRight,
  Download,
  ExternalLink,
  FileText,
  Globe,
  Mail,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { Container, GitHubIcon, LinkedInIcon, Section } from '@/components/shared';
import { Badge, Button, Card } from '@/components/ui';
import { CONTACT_CONFIG, FOUNDER_PROFILE } from '@/content';

export function FounderContactSection() {
  const { githubUrl, linkedinUrl, email } = FOUNDER_PROFILE.links;

  return (
    <Section surface="muted" spacing="md">
      <Container>
        <Card variant="default" padding="lg" className="bg-white">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="flex flex-col gap-3 lg:col-span-7">
              <Badge variant="soft" className="font-mono text-[11px] uppercase">
                Professional Links &amp; Commercial Enquiries
              </Badge>
              <h2 className="font-display text-brand-navy text-2xl font-semibold tracking-tight sm:text-3xl">
                Connect regarding software architecture or Obimiz engagements
              </h2>
              <p className="text-muted-foreground text-base leading-relaxed">
                Commercial software projects, SaaS engagements, and Kibroo deployments are delivered
                through Obimiz. Connect directly via LinkedIn, GitHub, email, WhatsApp, or start a
                structured enquiry.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                {linkedinUrl ? (
                  <Button asChild size="sm" variant="outline">
                    <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
                      <LinkedInIcon className="size-4" />
                      LinkedIn
                      <ExternalLink aria-hidden="true" />
                    </a>
                  </Button>
                ) : null}

                {githubUrl ? (
                  <Button asChild size="sm" variant="outline">
                    <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                      <GitHubIcon className="size-4" />
                      GitHub
                      <ExternalLink aria-hidden="true" />
                    </a>
                  </Button>
                ) : null}

                {email ? (
                  <Button asChild size="sm" variant="outline">
                    <a href={`mailto:${email}`}>
                      <Mail aria-hidden="true" />
                      {email}
                    </a>
                  </Button>
                ) : null}

                {CONTACT_CONFIG.whatsappDigits ? (
                  <Button asChild size="sm" variant="outline">
                    <a
                      href={`https://wa.me/${CONTACT_CONFIG.whatsappDigits}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageSquare aria-hidden="true" />
                      WhatsApp
                      <ExternalLink aria-hidden="true" />
                    </a>
                  </Button>
                ) : null}

                {CONTACT_CONFIG.phoneHref && CONTACT_CONFIG.phoneDisplay ? (
                  <Button asChild size="sm" variant="outline">
                    <a href={CONTACT_CONFIG.phoneHref}>
                      <Phone aria-hidden="true" />
                      {CONTACT_CONFIG.phoneDisplay}
                    </a>
                  </Button>
                ) : null}

                <Button asChild size="sm" variant="ghost">
                  <Link href="/about/">
                    <Globe aria-hidden="true" />
                    About Obimiz
                  </Link>
                </Button>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
              <Button asChild size="lg" className="w-full sm:w-auto lg:w-full">
                <Link href="/contact/">
                  Start a Project With Obimiz
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>

              {FOUNDER_PROFILE.resumePath ? (
                <Button asChild size="lg" variant="outline" className="w-full sm:w-auto lg:w-full">
                  <a
                    href={FOUNDER_PROFILE.resumePath}
                    download={FOUNDER_PROFILE.resumeDownloadFilename}
                  >
                    <Download aria-hidden="true" />
                    Download Résumé (PDF)
                  </a>
                </Button>
              ) : (
                <Button asChild size="lg" variant="outline" className="w-full sm:w-auto lg:w-full">
                  <Link href="/contact/">
                    <FileText aria-hidden="true" />
                    Request Résumé via Contact
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </Card>
      </Container>
    </Section>
  );
}
