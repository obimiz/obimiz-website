import type { ReactNode } from 'react';
import { Container } from './container';
import { Section } from './section';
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
    <Section
      surface={surface}
      spacing="md"
      bordered="bottom"
      className={isNavy ? 'surface-grid-navy' : 'surface-grid-light'}
    >
      <Container className="flex flex-col gap-6">
        <SectionHeading
          as="h1"
          eyebrow={eyebrow}
          title={title}
          description={description}
          tone={isNavy ? 'inverse' : 'default'}
        />
        {children}
      </Container>
    </Section>
  );
}
