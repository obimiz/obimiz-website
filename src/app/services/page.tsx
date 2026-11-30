import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container, PageHeader, Reveal } from '@/components/shared';
import { Button } from '@/components/ui';
import { EngagementProcessSection, ServicesCatalogueSection } from '@/features/services';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Services',
  description:
    'Custom software development, SaaS development, websites, mobile applications, e-commerce solutions, and business automation by Obimiz.',
  path: '/services/',
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Software development built around business outcomes."
        description="From custom operational systems and SaaS platforms to e-commerce storefronts and workflow automation, we build dependable technology tailored to growing businesses."
      >
        <div>
          <Button asChild size="default" className="group">
            <Link href="/contact/">
              Start a Project
              <ArrowRight
                className="transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </Button>
        </div>
      </PageHeader>

      <ServicesCatalogueSection />
      <EngagementProcessSection />

      {/* Compelling Final Services CTA */}
      <section aria-labelledby="services-cta-heading" className="bg-background py-12 sm:py-16">
        <Container>
          <Reveal>
            <div className="animated-border-glow rounded-2xl p-[1px] shadow-lg">
              <div className="bg-navy-mesh relative overflow-hidden rounded-[15px] px-7 py-10 text-white sm:px-10 sm:py-12">
                <div
                  aria-hidden="true"
                  className="bg-dot-grid-navy pointer-events-none absolute inset-0 opacity-70"
                />

                <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                  <div className="max-w-xl">
                    <p className="text-sm font-semibold text-sky-300">Ready to Get Started?</p>
                    <h2
                      id="services-cta-heading"
                      className="font-display mt-2 text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl"
                    >
                      Have a software project in mind?
                    </h2>
                    <p className="text-brand-navy-muted mt-2 text-base leading-relaxed">
                      Share your business goals and we will recommend a clear, practical software
                      approach tailored to your scope and timeline.
                    </p>
                  </div>

                  <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
                    <Button asChild variant="inverse" size="lg" className="group w-full sm:w-auto">
                      <Link href="/contact/">
                        Discuss Your Project
                        <ArrowRight
                          className="transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </Button>
                    <Button asChild variant="inverseOutline" size="lg" className="w-full sm:w-auto">
                      <Link href="/projects/">Explore Our Work</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
