import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { BrandLogo, Container } from '@/components/shared';
import { Button, Separator } from '@/components/ui';
import { FOOTER_SOLUTIONS, HEADER_CTA, OBIMIZ_BRAND, PRIMARY_NAVIGATION } from '@/content';

const CURRENT_YEAR = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className="border-brand-navy-border bg-brand-navy border-t text-white">
      <Container className="py-14 sm:py-16 lg:py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <Link
              href="/"
              className="inline-flex w-fit items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <BrandLogo variant="inverse" size="md" />
            </Link>

            <p className="font-display text-sm font-medium text-blue-200">{OBIMIZ_BRAND.tagline}</p>

            <p className="text-brand-navy-muted max-w-sm text-sm leading-relaxed">
              {OBIMIZ_BRAND.summary}
            </p>

            <div className="text-brand-navy-muted flex items-center gap-2 pt-1 text-xs">
              <MapPin className="size-3.5 shrink-0 text-blue-400" aria-hidden="true" />
              <span>Customer operations across {OBIMIZ_BRAND.operatingLocations.join(', ')}</span>
            </div>
          </div>

          {/* Navigation Column */}
          <nav aria-label="Company footer navigation" className="flex flex-col gap-4 lg:col-span-2">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-blue-300 uppercase">
              Company
            </h2>
            <ul className="flex flex-col gap-2.5 text-sm">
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
                  href="/titus-mbanu/"
                  className="text-brand-navy-muted transition-colors hover:text-white"
                >
                  Founder Profile
                </Link>
              </li>
            </ul>
          </nav>

          {/* Solutions Column */}
          <nav
            aria-label="Solutions footer navigation"
            className="flex flex-col gap-4 lg:col-span-3"
          >
            <h2 className="font-mono text-xs font-semibold tracking-wider text-blue-300 uppercase">
              Solutions
            </h2>
            <ul className="flex flex-col gap-2.5 text-sm">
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

          {/* Enquiry Column */}
          <div className="flex flex-col gap-4 lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-blue-300 uppercase">
              Project Enquiries
            </h2>
            <p className="text-brand-navy-muted text-sm leading-relaxed">
              Planning a custom software platform, e-commerce store, corporate website, or Kibroo
              deployment? Start a conversation with our team.
            </p>
            <div className="flex flex-col gap-2.5 pt-1 sm:flex-row lg:flex-col">
              <Button
                asChild
                variant="inverse"
                size="default"
                className="w-full sm:w-auto lg:w-full"
              >
                <Link href={HEADER_CTA.href}>
                  {HEADER_CTA.label}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="inverseOutline"
                size="default"
                className="w-full sm:w-auto lg:w-full"
              >
                <Link href="/projects/">View Our Work</Link>
              </Button>
            </div>
          </div>
        </div>

        <Separator tone="navy" className="my-10" />

        <div className="text-brand-navy-muted flex flex-col items-start justify-between gap-3 text-xs sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} {OBIMIZ_BRAND.legalName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] tracking-wider text-blue-200/80 uppercase">
            {OBIMIZ_BRAND.tagline}
          </p>
        </div>
      </Container>
    </footer>
  );
}
