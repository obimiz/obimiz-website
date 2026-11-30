import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo, Container, GitHubIcon, LinkedInIcon, WhatsAppIcon } from '@/components/shared';
import { CONTACT_CONFIG, FOOTER_SOLUTIONS, OBIMIZ_BRAND, PRIMARY_NAVIGATION } from '@/content';

const CURRENT_YEAR = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className="bg-brand-navy-deep relative overflow-hidden border-t border-white/10 text-white">
      {/* Subtle luminous hairline & ambient glow */}
      <div aria-hidden="true" className="section-divider-glow absolute inset-x-0 top-0 h-px" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[44rem] -translate-x-1/2 rounded-full bg-blue-600/12 blur-3xl"
      />

      <Container className="relative z-10 py-11 sm:py-13">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand Identity, One-Sentence Summary & Social Links */}
          <div className="flex flex-col gap-3.5 lg:col-span-4">
            <Link
              href="/"
              className="inline-flex w-fit items-center rounded-md transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <BrandLogo variant="inverse" size="md" />
            </Link>

            <p className="text-brand-navy-muted max-w-xs text-sm leading-relaxed">
              Software engineering company building custom applications, SaaS platforms, e-commerce
              systems, and business automation.
            </p>

            <div className="flex items-center gap-2 pt-1">
              {CONTACT_CONFIG.whatsappDigits ? (
                <a
                  href={`https://wa.me/${CONTACT_CONFIG.whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message Obimiz on WhatsApp"
                  className="inline-flex size-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/50 hover:bg-blue-500/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <WhatsAppIcon className="size-4.5" />
                </a>
              ) : null}

              {CONTACT_CONFIG.linkedinUrl ? (
                <a
                  href={CONTACT_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Titus Obinna Mbanu on LinkedIn"
                  className="inline-flex size-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/50 hover:bg-blue-500/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <LinkedInIcon className="size-4.5" />
                </a>
              ) : null}

              {CONTACT_CONFIG.githubUrl ? (
                <a
                  href={CONTACT_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Obimiz GitHub organisation"
                  className="inline-flex size-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/50 hover:bg-blue-500/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <GitHubIcon className="size-4.5" />
                </a>
              ) : null}
            </div>
          </div>

          {/* Column 2: Essential Navigation */}
          <nav aria-label="Company footer navigation" className="flex flex-col gap-3 lg:col-span-2">
            <h2 className="font-display text-sm font-semibold text-white">Company</h2>
            <ul className="flex flex-col gap-2 text-sm">
              {PRIMARY_NAVIGATION.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-brand-navy-muted transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/titus-obinna-mbanu/"
                  className="text-brand-navy-muted transition-colors hover:text-white"
                >
                  Founder Profile
                </Link>
              </li>
            </ul>
          </nav>

          {/* Column 3: Core Services */}
          <nav
            aria-label="Services footer navigation"
            className="flex flex-col gap-3 lg:col-span-3"
          >
            <h2 className="font-display text-sm font-semibold text-white">Services</h2>
            <ul className="flex flex-col gap-2 text-sm">
              {FOOTER_SOLUTIONS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-brand-navy-muted transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4: Contact Information */}
          <div className="flex flex-col gap-3 lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white">Contact</h2>
            <ul className="text-brand-navy-muted flex flex-col gap-2.5 text-sm">
              {CONTACT_CONFIG.email ? (
                <li>
                  <a
                    href={`mailto:${CONTACT_CONFIG.email}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <Mail className="size-4 shrink-0 text-sky-400" aria-hidden="true" />
                    <span>{CONTACT_CONFIG.email}</span>
                  </a>
                </li>
              ) : null}

              {CONTACT_CONFIG.phoneHref && CONTACT_CONFIG.phoneDisplay ? (
                <li>
                  <a
                    href={CONTACT_CONFIG.phoneHref}
                    className="inline-flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <Phone className="size-4 shrink-0 text-sky-400" aria-hidden="true" />
                    <span>{CONTACT_CONFIG.phoneDisplay}</span>
                  </a>
                </li>
              ) : null}

              {CONTACT_CONFIG.whatsappDigits ? (
                <li>
                  <a
                    href={`https://wa.me/${CONTACT_CONFIG.whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <WhatsAppIcon className="size-4 shrink-0 text-sky-400" />
                    <span>WhatsApp</span>
                  </a>
                </li>
              ) : null}

              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span>{OBIMIZ_BRAND.operatingLocations.join(' · ')}, Nigeria</span>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      <div className="relative z-10 border-t border-white/10">
        <Container className="py-4">
          <p className="text-brand-navy-muted text-xs">
            &copy; {CURRENT_YEAR} {OBIMIZ_BRAND.legalName}. All rights reserved.
          </p>
        </Container>
      </div>
    </footer>
  );
}
