import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container, Reveal, Section, SectionHeading } from '@/components/shared';
import { FOUNDER_PROFILE } from '@/content';

export function AboutIntroSection() {
  return (
    <Section surface="white" spacing="md" bordered="bottom" aria-labelledby="about-obimiz-heading">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="flex flex-col items-start gap-4 lg:col-span-7">
            <SectionHeading
              headingId="about-obimiz-heading"
              eyebrow="About Obimiz"
              title="Practical engineering built around everyday business workflows"
            />

            <p className="text-muted-foreground max-w-2xl text-base leading-relaxed">
              Obimiz partners with growing organisations to replace fragmented spreadsheets and
              manual bottlenecks with dependable software. From our flagship Kibroo platform to
              bespoke client systems, we focus on clarity, reliability, and maintainable delivery.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <Link
                href="/about/"
                className="group text-brand-blue hover:text-brand-blue-dark inline-flex items-center gap-1.5 text-sm font-semibold transition-colors"
              >
                Learn More About Obimiz
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href={FOUNDER_PROFILE.portfolioPath}
                className="text-muted-foreground hover:text-brand-navy text-sm font-medium transition-colors"
              >
                Founder Portfolio →
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="border-border bg-surface-muted/70 relative overflow-hidden rounded-2xl border p-5 shadow-xs">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 size-36 rounded-full bg-blue-500/10 blur-2xl"
              />

              <div className="relative z-10 flex items-center gap-4">
                <div className="border-brand-blue-border relative size-20 shrink-0 overflow-hidden rounded-2xl border bg-white shadow-xs">
                  <Image
                    src={FOUNDER_PROFILE.photoPath}
                    alt={FOUNDER_PROFILE.photoAlt}
                    width={160}
                    height={180}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <p className="text-brand-blue text-xs font-semibold">Founder-Led Engineering</p>
                  <p className="font-display text-brand-navy text-lg font-semibold">
                    {FOUNDER_PROFILE.name}
                  </p>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {FOUNDER_PROFILE.role} · {FOUNDER_PROFILE.experienceSummary}.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
