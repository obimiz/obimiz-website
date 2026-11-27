import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform] duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 active:translate-y-px [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4',
  {
    variants: {
      variant: {
        default: 'bg-brand-blue text-white shadow-xs hover:bg-brand-blue-dark hover:shadow-brand',
        navy: 'bg-brand-navy text-white shadow-xs hover:bg-brand-navy-surface hover:shadow-md',
        secondary:
          'border border-brand-blue-border bg-brand-blue-soft text-brand-blue hover:bg-[#dbeafe]',
        outline:
          'border border-border-strong bg-white text-brand-navy shadow-xs hover:border-brand-blue/40 hover:bg-surface-muted',
        ghost: 'text-brand-navy hover:bg-surface-subtle hover:text-brand-blue',
        link: 'h-auto rounded-sm p-0 text-brand-blue underline-offset-4 hover:text-brand-blue-dark hover:underline active:translate-y-0',
        inverse:
          'bg-white text-brand-navy shadow-xs hover:bg-brand-blue-soft hover:text-brand-blue-dark focus-visible:ring-white focus-visible:ring-offset-brand-navy',
        inverseOutline:
          'border border-white/25 bg-transparent text-white hover:border-white/50 hover:bg-white/10 focus-visible:ring-white focus-visible:ring-offset-brand-navy',
        destructive: 'bg-destructive text-destructive-foreground shadow-xs hover:bg-destructive/90',
      },
      size: {
        sm: 'h-9 px-3.5 text-sm',
        default: 'h-10 px-4.5 text-sm',
        lg: 'h-11 px-6 text-base',
        xl: 'h-12 px-7 text-base',
        icon: 'size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ComponentProps<'button'>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button';

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
