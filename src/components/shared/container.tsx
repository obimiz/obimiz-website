import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const containerVariants = cva('mx-auto w-full px-5 sm:px-6 lg:px-8', {
  variants: {
    size: {
      narrow: 'max-w-3xl',
      default: 'max-w-6xl',
      wide: 'max-w-7xl',
      full: 'max-w-none',
    },
  },
  defaultVariants: {
    size: 'default',
  },
});

export interface ContainerProps
  extends React.ComponentProps<'div'>, VariantProps<typeof containerVariants> {
  as?: 'div' | 'section' | 'main' | 'header' | 'footer';
}

export function Container({ as: Component = 'div', size, className, ...props }: ContainerProps) {
  return <Component className={cn(containerVariants({ size, className }))} {...props} />;
}

export { containerVariants };
