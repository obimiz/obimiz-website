import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container, Reveal } from '@/components/shared';
import { Button } from '@/components/ui';

export function FinalCTASection() {
  return (
    <section aria-labelledby="project-enquiry-heading" className="bg-background py-12 sm:py-16">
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
                  <p className="text-sm font-semibold text-sky-300">Start a Conversation</p>
                  <h2
                    id="project-enquiry-heading"
                    className="font-display mt-2 text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl"
                  >
                    Have a project in mind?
                  </h2>
                  <p className="text-brand-navy-muted mt-2 text-base leading-relaxed">
                    Tell us what your business needs and let&apos;s plan a clear, practical software
                    solution.
                  </p>
                </div>

                <Button
                  asChild
                  variant="inverse"
                  size="lg"
                  className="group w-full shrink-0 sm:w-auto"
                >
                  <Link href="/contact/">
                    Start a Project
                    <ArrowRight
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
