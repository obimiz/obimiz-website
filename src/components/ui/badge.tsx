import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex w-fit shrink-0 items-center justify-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide whitespace-nowrap transition-colors [&>svg]:size-3.5 [&>svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-brand-blue text-white',
        soft: 'border-brand-blue-border bg-brand-blue-soft text-brand-blue',
        navy: 'border-transparent bg-brand-navy text-white',
        inverse: 'border-white/20 bg-white/10 text-white',
        outline: 'border-border-strong bg-white text-brand-navy',
        neutral: 'border-border bg-surface-subtle text-muted-foreground',
        success: 'border-emerald-200 bg-success-soft text-success',
        warning: 'border-amber-200 bg-warning-soft text-warning',
      },
    },
    defaultVariants: {
      variant: 'soft',
    },
  },
);

export interface BadgeProps
  extends React.ComponentProps<'span'>, VariantProps<typeof badgeVariants> {
  asChild?: boolean;
}

function Badge({ className, variant, asChild = false, ...props }: BadgeProps) {
  const Comp = asChild ? Slot : 'span';

  return (
    <Comp data-slot="badge" className={cn(badgeVariants({ variant, className }))} {...props} />
  );
}

export { Badge, badgeVariants };
