import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Container } from './container';
import { Reveal } from './motion';
import { SectionHeading } from './section-heading';

export interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  surface?: 'white' | 'muted' | 'navy';
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  surface = 'white',
}: PageHeaderProps) {
  const isNavy = surface === 'navy';

  return (
    <section
      className={cn(
        'relative overflow-hidden border-b py-12 sm:py-14 lg:py-16',
        isNavy
          ? 'bg-navy-mesh border-brand-navy-border text-white'
          : 'bg-hero-mesh border-border text-foreground',
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0',
          isNavy ? 'bg-dot-grid-navy opacity-75' : 'bg-line-grid-light opacity-85',
        )}
      />

      <Container className="relative z-10">
        <Reveal immediate className="flex flex-col gap-5">
          <SectionHeading
            as="h1"
            eyebrow={eyebrow}
            title={title}
            description={description}
            tone={isNavy ? 'inverse' : 'default'}
          />
          {children}
        </Reveal>
      </Container>
    </section>
  );
}
