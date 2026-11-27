import Link from 'next/link';
import {
  ArrowRight,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  UserRound,
} from 'lucide-react';
import { Badge, Button, Card, Separator } from '@/components/ui';
import { CONTACT_CONFIG, FOUNDER_PROFILE } from '@/content';

export function ContactChannels() {
  const githubUrl = CONTACT_CONFIG.githubUrl ?? FOUNDER_PROFILE.links.githubUrl;
  const linkedinUrl = CONTACT_CONFIG.linkedinUrl ?? FOUNDER_PROFILE.links.linkedinUrl;
  const email = CONTACT_CONFIG.email ?? FOUNDER_PROFILE.links.email;

  return (
    <div className="flex flex-col gap-5">
      <Card variant="default" padding="md" className="gap-5 bg-white">
        <div className="flex flex-col gap-1.5">
          <Badge variant="soft" className="font-mono text-[11px] uppercase">
            Direct Channels
          </Badge>
          <h2 className="font-display text-brand-navy text-xl font-semibold">
            Connect directly with Obimiz
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Use the structured project enquiry builder or reach out through verified direct channels
            as they are configured.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {/* WhatsApp */}
          <div className="border-border bg-surface-muted/60 flex items-start justify-between gap-3 rounded-xl border p-4">
            <div className="flex items-start gap-3">
              <span className="border-brand-blue-border text-brand-blue flex size-9 shrink-0 items-center justify-center rounded-lg border bg-white">
                <MessageSquare className="size-4.5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="text-brand-navy text-sm font-semibold">WhatsApp</span>
                {CONTACT_CONFIG.whatsappDigits ? (
                  <a
                    href={`https://wa.me/${CONTACT_CONFIG.whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-blue text-sm font-medium hover:underline"
                  >
                    {CONTACT_CONFIG.whatsappDisplay ?? CONTACT_CONFIG.whatsappDigits}
                  </a>
                ) : (
                  <span className="text-muted-foreground text-xs">
                    Verified WhatsApp number pending configuration
                  </span>
                )}
              </div>
            </div>

            {CONTACT_CONFIG.whatsappDigits ? (
              <Button asChild size="sm" variant="outline">
                <a
                  href={`https://wa.me/${CONTACT_CONFIG.whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat
                  <ExternalLink aria-hidden="true" />
                </a>
              </Button>
            ) : (
              <Badge variant="neutral">Pending</Badge>
            )}
          </div>

          {/* Email */}
          <div className="border-border bg-surface-muted/60 flex items-start justify-between gap-3 rounded-xl border p-4">
            <div className="flex items-start gap-3">
              <span className="border-brand-blue-border text-brand-blue flex size-9 shrink-0 items-center justify-center rounded-lg border bg-white">
                <Mail className="size-4.5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="text-brand-navy text-sm font-semibold">Email</span>
                {email ? (
                  <a
                    href={`mailto:${email}`}
                    className="text-brand-blue text-sm font-medium hover:underline"
                  >
                    {email}
                  </a>
                ) : (
                  <span className="text-muted-foreground text-xs">
                    Verified company email pending configuration
                  </span>
                )}
              </div>
            </div>

            {email ? (
              <Button asChild size="sm" variant="outline">
                <a href={`mailto:${email}`}>Email</a>
              </Button>
            ) : (
              <Badge variant="neutral">Pending</Badge>
            )}
          </div>

          {/* Click-to-Call */}
          <div className="border-border bg-surface-muted/60 flex items-start justify-between gap-3 rounded-xl border p-4">
            <div className="flex items-start gap-3">
              <span className="border-brand-blue-border text-brand-blue flex size-9 shrink-0 items-center justify-center rounded-lg border bg-white">
                <Phone className="size-4.5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="text-brand-navy text-sm font-semibold">Phone (Click-to-Call)</span>
                {CONTACT_CONFIG.phoneHref && CONTACT_CONFIG.phoneDisplay ? (
                  <a
                    href={CONTACT_CONFIG.phoneHref}
                    className="text-brand-blue text-sm font-medium hover:underline"
                  >
                    {CONTACT_CONFIG.phoneDisplay}
                  </a>
                ) : (
                  <span className="text-muted-foreground text-xs">
                    Verified phone number pending configuration
                  </span>
                )}
              </div>
            </div>

            {CONTACT_CONFIG.phoneHref ? (
              <Button asChild size="sm" variant="outline">
                <a href={CONTACT_CONFIG.phoneHref}>Call</a>
              </Button>
            ) : (
              <Badge variant="neutral">Pending</Badge>
            )}
          </div>
        </div>

        <Separator />

        {/* Operating Footprint */}
        <div className="flex items-start gap-3">
          <MapPin className="text-brand-blue mt-0.5 size-4.5 shrink-0" aria-hidden="true" />
          <div className="flex flex-col gap-0.5">
            <span className="text-brand-navy text-sm font-semibold">Commercial Footprint</span>
            <p className="text-muted-foreground text-xs leading-relaxed">
              Supporting client operations across {CONTACT_CONFIG.operatingLocations.join(', ')} and
              remote commercial engagements.
            </p>
          </div>
        </div>

        <Separator />

        {/* Professional Profiles */}
        <div className="flex flex-col gap-3">
          <span className="text-muted-foreground font-mono text-[11px] font-semibold tracking-wider uppercase">
            Professional Links
          </span>
          <div className="flex flex-wrap gap-2">
            {githubUrl ? (
              <Button asChild size="sm" variant="outline">
                <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                  GitHub
                  <ExternalLink aria-hidden="true" />
                </a>
              </Button>
            ) : (
              <Badge variant="neutral">GitHub pending verification</Badge>
            )}

            {linkedinUrl ? (
              <Button asChild size="sm" variant="outline">
                <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                  <ExternalLink aria-hidden="true" />
                </a>
              </Button>
            ) : (
              <Badge variant="neutral">LinkedIn pending verification</Badge>
            )}
          </div>
        </div>
      </Card>

      {/* Honest Static Delivery Note */}
      <Card variant="navy" padding="md" className="gap-4">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 size-4.5 shrink-0 text-blue-300" aria-hidden="true" />
          <div className="flex flex-col gap-1.5">
            <h3 className="font-display text-base font-semibold text-white">
              How Project Enquiries Are Sent
            </h3>
            <p className="text-brand-navy-muted text-xs leading-relaxed">
              {CONTACT_CONFIG.responseNote}
            </p>
          </div>
        </div>

        <div className="border-brand-navy-border border-t pt-3.5">
          <Link
            href={FOUNDER_PROFILE.portfolioPath}
            className="inline-flex items-center gap-2 text-xs font-medium text-blue-200 transition-colors hover:text-white"
          >
            <UserRound className="size-4" aria-hidden="true" />
            <span>View Founder Portfolio ({FOUNDER_PROFILE.name})</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </Card>
    </div>
  );
}
