import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SeparatorProps extends React.ComponentProps<'div'> {
  orientation?: 'horizontal' | 'vertical';
  tone?: 'default' | 'strong' | 'navy';
  decorative?: boolean;
}

function Separator({
  className,
  orientation = 'horizontal',
  tone = 'default',
  decorative = true,
  ...props
}: SeparatorProps) {
  const toneClass =
    tone === 'navy' ? 'bg-brand-navy-border' : tone === 'strong' ? 'bg-border-strong' : 'bg-border';

  return (
    <div
      data-slot="separator"
      role={decorative ? 'none' : 'separator'}
      aria-orientation={decorative ? undefined : orientation}
      className={cn(
        'shrink-0',
        toneClass,
        orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px',
        className,
      )}
      {...props}
    />
  );
}

export { Separator };
