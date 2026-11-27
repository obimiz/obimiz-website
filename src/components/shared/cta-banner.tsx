import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface CTAAction {
  label: string;
  href: string;
}

export interface CTABannerProps {
  eyebrow?: string;
  title: string;
  description: string;
  primaryAction: CTAAction;
  secondaryAction?: CTAAction;
  variant?: 'navy' | 'blue' | 'light';
  className?: string;
}

export function CTABanner({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  variant = 'navy',
  className,
}: CTABannerProps) {
  const isLight = variant === 'light';
  const isBlue = variant === 'blue';

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl border p-7 sm:p-10 lg:p-12',
        variant === 'navy' &&
          'surface-grid-navy border-brand-navy-border bg-brand-navy text-white shadow-lg',
        isBlue && 'surface-grid-navy border-brand-blue-dark bg-brand-blue shadow-brand text-white',
        isLight && 'surface-grid-light border-border bg-surface-muted text-brand-navy shadow-sm',
        className,
      )}
    >
      <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div className="flex max-w-2xl flex-col gap-3">
          {eyebrow ? (
            <Badge
              variant={isLight ? 'soft' : 'inverse'}
              className="font-mono text-[11px] uppercase"
            >
              {eyebrow}
            </Badge>
          ) : null}

          <h2
            className={cn(
              'font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance sm:text-3xl',
              isLight ? 'text-brand-navy' : 'text-white',
            )}
          >
            {title}
          </h2>

          <p
            className={cn(
              'text-base leading-relaxed text-pretty',
              isLight
                ? 'text-muted-foreground'
                : isBlue
                  ? 'text-blue-100'
                  : 'text-brand-navy-muted',
            )}
          >
            {description}
          </p>
        </div>

        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
          <Button asChild size="lg" variant={isLight ? 'default' : 'inverse'}>
            <Link href={primaryAction.href}>
              {primaryAction.label}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>

          {secondaryAction ? (
            <Button asChild size="lg" variant={isLight ? 'outline' : 'inverseOutline'}>
              <Link href={secondaryAction.href}>{secondaryAction.label}</Link>
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
