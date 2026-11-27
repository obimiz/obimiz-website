import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const sectionVariants = cva('relative', {
  variants: {
    surface: {
      white: 'bg-background text-foreground',
      muted: 'bg-surface-muted text-foreground',
      tint: 'bg-brand-blue-soft/60 text-foreground',
      navy: 'bg-brand-navy text-white',
    },
    spacing: {
      none: '',
      sm: 'py-12 sm:py-16',
      md: 'py-16 sm:py-20 lg:py-24',
      lg: 'py-20 sm:py-24 lg:py-32',
    },
    bordered: {
      none: '',
      top: 'border-t border-border',
      bottom: 'border-b border-border',
      both: 'border-y border-border',
    },
  },
  defaultVariants: {
    surface: 'white',
    spacing: 'md',
    bordered: 'none',
  },
});

export interface SectionProps
  extends React.ComponentProps<'section'>, VariantProps<typeof sectionVariants> {}

export function Section({ surface, spacing, bordered, className, ...props }: SectionProps) {
  return (
    <section
      className={cn(
        sectionVariants({ surface, spacing, bordered }),
        surface === 'navy' && bordered !== 'none' && 'border-brand-navy-border',
        className,
      )}
      {...props}
    />
  );
}

export { sectionVariants };
