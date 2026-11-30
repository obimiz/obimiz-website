import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import {
  GitHubIcon,
  LinkedInIcon,
  Reveal,
  SERVICE_ICON_BOX_CLASS,
  WHATSAPP_ICON_BOX_CLASS,
  WhatsAppIcon,
} from '@/components/shared';
import { CONTACT_CONFIG, FOUNDER_PROFILE } from '@/content';

const NEXT_STEPS = [
  {
    step: '01',
    title: 'Initial Consultation',
    description:
      'We review your enquiry and discuss your business goals, workflows, and priorities.',
  },
  {
    step: '02',
    title: 'Solution & Proposal',
    description:
      'You receive a clear scope, recommended technical approach, and realistic timeline.',
  },
  {
    step: '03',
    title: 'Project Kickoff',
    description:
      'Once approved, we move smoothly into design, milestone-driven development, and launch.',
  },
] as const;

export function ContactChannels() {
  const githubUrl = CONTACT_CONFIG.githubUrl ?? FOUNDER_PROFILE.links.githubUrl;
  const linkedinUrl = CONTACT_CONFIG.linkedinUrl ?? FOUNDER_PROFILE.links.linkedinUrl;
  const email = CONTACT_CONFIG.email ?? FOUNDER_PROFILE.links.email;

  return (
    <Reveal delay={0.08} className="flex flex-col gap-5">
      {/* Direct Contact Card */}
      <div className="border-border flex flex-col gap-5 rounded-2xl border bg-white p-6 shadow-xs">
        <div>
          <h2 className="font-display text-brand-navy text-lg font-semibold">Direct Contact</h2>
          <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
            Prefer to reach out directly? Connect with Obimiz on WhatsApp, email, or phone.
          </p>
        </div>

        <ul className="divide-border flex flex-col divide-y text-sm">
          {CONTACT_CONFIG.whatsappDigits ? (
            <li className="py-3.5 first:pt-0">
              <a
                href={`https://wa.me/${CONTACT_CONFIG.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className={WHATSAPP_ICON_BOX_CLASS}>
                    <WhatsAppIcon className="size-4.5" />
                  </span>
                  <div>
                    <p className="text-brand-navy font-semibold transition-colors group-hover:text-[#15803D]">
                      WhatsApp
                    </p>
                    <p className="text-muted-foreground text-xs">
                      {CONTACT_CONFIG.whatsappDisplay ?? CONTACT_CONFIG.whatsappDigits}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D]">
                  Chat
                  <ExternalLink className="size-3" aria-hidden="true" />
                </span>
              </a>
            </li>
          ) : null}

          {email ? (
            <li className="py-3.5">
              <a
                href={`mailto:${email}`}
                className="group flex items-center justify-between gap-3 rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className={SERVICE_ICON_BOX_CLASS}>
                    <Mail className="size-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-brand-navy group-hover:text-brand-blue font-semibold transition-colors">
                      Email
                    </p>
                    <p className="text-muted-foreground text-xs">{email}</p>
                  </div>
                </div>
                <span className="text-brand-blue text-xs font-semibold">Send Email</span>
              </a>
            </li>
          ) : null}

          {CONTACT_CONFIG.phoneHref && CONTACT_CONFIG.phoneDisplay ? (
            <li className="py-3.5">
              <a
                href={CONTACT_CONFIG.phoneHref}
                className="group flex items-center justify-between gap-3 rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className={SERVICE_ICON_BOX_CLASS}>
                    <Phone className="size-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-brand-navy group-hover:text-brand-blue font-semibold transition-colors">
                      Telephone
                    </p>
                    <p className="text-muted-foreground text-xs">{CONTACT_CONFIG.phoneDisplay}</p>
                  </div>
                </div>
                <span className="text-brand-blue text-xs font-semibold">Call</span>
              </a>
            </li>
          ) : null}

          <li className="group flex items-start gap-3 pt-3.5">
            <span className={SERVICE_ICON_BOX_CLASS}>
              <MapPin className="size-4.5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-brand-navy font-semibold">Operating Footprint</p>
              <p className="text-muted-foreground text-xs leading-relaxed">
                {CONTACT_CONFIG.operatingLocations.join(' · ')}, Nigeria (and remote projects)
              </p>
            </div>
          </li>
        </ul>

        <div className="border-border flex flex-wrap items-center gap-4 border-t pt-4 text-xs font-medium">
          {linkedinUrl ? (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-brand-navy inline-flex items-center gap-1.5 transition-colors"
            >
              <LinkedInIcon className="size-4" />
              LinkedIn
            </a>
          ) : null}

          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-brand-navy inline-flex items-center gap-1.5 transition-colors"
            >
              <GitHubIcon className="size-4" />
              GitHub
            </a>
          ) : null}
        </div>
      </div>

      {/* What Happens Next Card */}
      <div className="bg-navy-mesh border-brand-navy-border relative overflow-hidden rounded-2xl border p-6 text-white shadow-sm">
        <div
          aria-hidden="true"
          className="bg-dot-grid-navy pointer-events-none absolute inset-0 opacity-65"
        />

        <div className="relative z-10 flex flex-col gap-4">
          <div>
            <p className="text-xs font-semibold text-sky-300">Clear Process</p>
            <h2 className="font-display mt-1 text-lg font-semibold text-white">
              What Happens Next?
            </h2>
          </div>

          <ol className="flex flex-col gap-4">
            {NEXT_STEPS.map((item) => (
              <li key={item.title} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 font-mono text-xs font-semibold text-sky-300">
                  {item.step}
                </span>
                <div className="flex flex-col gap-0.5">
                  <p className="font-display text-sm font-semibold text-white">{item.title}</p>
                  <p className="text-brand-navy-muted text-xs leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Reveal>
  );
}
