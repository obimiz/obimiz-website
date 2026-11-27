import Image from 'next/image';
import { Badge } from '@/components/ui';
import { FOUNDER_PROFILE } from '@/content';
import { cn } from '@/lib/utils';

export interface FounderPortraitProps {
  size?: 'md' | 'lg';
  className?: string;
}

export function FounderPortrait({ size = 'md', className }: FounderPortraitProps) {
  const heightClass = size === 'lg' ? 'min-h-80 sm:min-h-96' : 'min-h-72';

  if (FOUNDER_PROFILE.photoPath) {
    return (
      <div
        className={cn(
          'border-border bg-surface-muted relative overflow-hidden rounded-2xl border shadow-md',
          heightClass,
          className,
        )}
      >
        <Image
          src={FOUNDER_PROFILE.photoPath}
          alt={FOUNDER_PROFILE.photoAlt}
          fill
          className="object-cover object-top"
          priority={size === 'lg'}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        'surface-grid-navy border-brand-navy-border bg-brand-navy relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 text-white shadow-lg sm:p-8',
        heightClass,
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <Badge variant="inverse" className="font-mono text-[11px] uppercase">
          Founder Profile
        </Badge>
        <span className="font-mono text-xs text-blue-300">Obimiz</span>
      </div>

      <div className="my-6 flex flex-col items-center justify-center gap-3 text-center">
        <div className="bg-brand-navy-surface font-display flex size-24 items-center justify-center rounded-2xl border border-blue-400/35 text-3xl font-bold tracking-tight text-white shadow-md">
          {FOUNDER_PROFILE.initials}
        </div>
        <div>
          <p className="font-display text-xl font-semibold text-white">{FOUNDER_PROFILE.name}</p>
          <p className="text-brand-navy-muted text-sm">{FOUNDER_PROFILE.role}</p>
        </div>
      </div>

      <div className="text-brand-navy-muted rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-center text-xs">
        Approved founder portrait pending upload
      </div>
    </div>
  );
}
