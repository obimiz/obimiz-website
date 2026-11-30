import Image from 'next/image';
import {
  Activity,
  Building2,
  Cpu,
  Globe,
  Layers,
  Monitor,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  UtensilsCrossed,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export type ProjectVisualTheme =
  'kibroo' | 'zeller' | 'image-grant' | 'healthcare' | 'implementation';

export interface ProjectVisualStageProps {
  /** Genuine screenshot path when available. Never pass fabricated UI mockups. */
  imageSrc?: string;
  imageAlt: string;
  hostLabel?: string;
  categoryLabel: string;
  statusLabel?: string;
  statusTone?: 'success' | 'warning' | 'default';
  theme?: ProjectVisualTheme;
  iconKey?: string;
  aspect?: 'video' | 'card' | 'wide';
  priority?: boolean;
  className?: string;
}

const THEME_STYLES: Record<
  ProjectVisualTheme,
  {
    bg: string;
    glowA: string;
    glowB: string;
    accent: string;
    chromeBg: string;
    chromeText: string;
    labelText: string;
    isDark: boolean;
  }
> = {
  kibroo: {
    bg: 'bg-[#071226]',
    glowA: 'bg-blue-500/30',
    glowB: 'bg-sky-400/20',
    accent: 'text-sky-300 border-sky-400/30 bg-sky-400/10',
    chromeBg: 'bg-[#0b1b36]/90 border-white/10',
    chromeText: 'text-slate-300',
    labelText: 'text-white',
    isDark: true,
  },
  zeller: {
    bg: 'bg-[#0b1b36]',
    glowA: 'bg-blue-600/28',
    glowB: 'bg-indigo-400/20',
    accent: 'text-blue-200 border-blue-400/30 bg-blue-500/15',
    chromeBg: 'bg-[#0f2447]/90 border-white/10',
    chromeText: 'text-slate-300',
    labelText: 'text-white',
    isDark: true,
  },
  'image-grant': {
    bg: 'bg-[#0d1f3d]',
    glowA: 'bg-cyan-400/22',
    glowB: 'bg-blue-500/24',
    accent: 'text-cyan-200 border-cyan-400/30 bg-cyan-400/10',
    chromeBg: 'bg-[#11274d]/90 border-white/10',
    chromeText: 'text-slate-300',
    labelText: 'text-white',
    isDark: true,
  },
  healthcare: {
    bg: 'bg-slate-900',
    glowA: 'bg-sky-500/20',
    glowB: 'bg-blue-500/18',
    accent: 'text-sky-200 border-sky-400/25 bg-sky-400/10',
    chromeBg: 'bg-slate-900/95 border-white/10',
    chromeText: 'text-slate-300',
    labelText: 'text-white',
    isDark: true,
  },
  implementation: {
    bg: 'bg-slate-50',
    glowA: 'bg-blue-500/12',
    glowB: 'bg-sky-400/12',
    accent: 'text-brand-blue border-brand-blue-border bg-white',
    chromeBg: 'bg-white/90 border-border',
    chromeText: 'text-muted-foreground',
    labelText: 'text-brand-navy',
    isDark: false,
  },
};

function StageIcon({ theme, iconKey }: { theme: ProjectVisualTheme; iconKey?: string }) {
  switch (iconKey) {
    case 'cosmetics':
      return <Sparkles className="size-5.5" aria-hidden="true" />;
    case 'security':
      return <ShieldCheck className="size-5.5" aria-hidden="true" />;
    case 'superstore':
      return <ShoppingBag className="size-5.5" aria-hidden="true" />;
    case 'supermarket':
      return <Store className="size-5.5" aria-hidden="true" />;
    case 'hospitality':
      return <UtensilsCrossed className="size-5.5" aria-hidden="true" />;
    default:
      break;
  }

  switch (theme) {
    case 'kibroo':
      return <Layers className="size-5.5" aria-hidden="true" />;
    case 'zeller':
      return <Cpu className="size-5.5" aria-hidden="true" />;
    case 'image-grant':
      return <Monitor className="size-5.5" aria-hidden="true" />;
    case 'healthcare':
      return <Activity className="size-5.5" aria-hidden="true" />;
    case 'implementation':
      return <Building2 className="size-5.5" aria-hidden="true" />;
    default:
      return <Globe className="size-5.5" aria-hidden="true" />;
  }
}

export function ProjectVisualStage({
  imageSrc,
  imageAlt,
  hostLabel,
  categoryLabel,
  statusLabel,
  statusTone = 'default',
  theme = 'kibroo',
  iconKey,
  aspect = 'card',
  priority = false,
  className,
}: ProjectVisualStageProps) {
  const style = THEME_STYLES[theme];
  const aspectClass =
    aspect === 'video' ? 'aspect-video' : aspect === 'wide' ? 'aspect-[16/9]' : 'aspect-[16/10]';

  const statusDotClass =
    statusTone === 'success'
      ? 'bg-emerald-400'
      : statusTone === 'warning'
        ? 'bg-amber-400'
        : 'bg-sky-400';

  return (
    <div
      className={cn(
        'relative flex w-full flex-col overflow-hidden select-none',
        aspectClass,
        style.bg,
        className,
      )}
    >
      {/* Subtle Browser / Application Top Chrome */}
      <div
        className={cn(
          'relative z-20 flex items-center justify-between gap-2 border-b px-3.5 py-2 backdrop-blur-sm',
          style.chromeBg,
        )}
      >
        <div className="flex min-w-0 items-center gap-2">
          <span aria-hidden="true" className="flex shrink-0 items-center gap-1.5">
            <span
              className={cn('size-2 rounded-full', style.isDark ? 'bg-white/20' : 'bg-slate-300')}
            />
            <span
              className={cn('size-2 rounded-full', style.isDark ? 'bg-white/20' : 'bg-slate-300')}
            />
            <span
              className={cn('size-2 rounded-full', style.isDark ? 'bg-white/20' : 'bg-slate-300')}
            />
          </span>
          {hostLabel ? (
            <span className={cn('ml-1 truncate text-[11px] font-medium', style.chromeText)}>
              {hostLabel}
            </span>
          ) : null}
        </div>

        {statusLabel ? (
          <span
            className={cn(
              'inline-flex shrink-0 items-center gap-1.5 text-[11px] font-medium',
              style.isDark ? 'text-slate-200' : 'text-brand-navy',
            )}
          >
            <span aria-hidden="true" className={cn('size-1.5 rounded-full', statusDotClass)} />
            {statusLabel}
          </span>
        ) : null}
      </div>

      {/* Main Visual Stage */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 55vw, 680px"
            priority={priority}
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <>
            {/* Ambient Gradient Orbs + Masked Architectural Grid */}
            <div
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute -top-12 -right-10 h-44 w-44 rounded-full blur-3xl transition-transform duration-700 group-hover:scale-110',
                style.glowA,
              )}
            />
            <div
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute -bottom-14 -left-10 h-44 w-44 rounded-full blur-3xl transition-transform duration-700 group-hover:scale-110',
                style.glowB,
              )}
            />
            <div
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute inset-0',
                style.isDark ? 'bg-dot-grid-navy opacity-75' : 'bg-line-grid-light opacity-90',
              )}
            />

            {/* Pure Architectural Frame Silhouette (Non-Fabricated Visual Stage) */}
            <div className="relative z-10 flex flex-col items-center gap-3 px-6 text-center transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
              <div
                className={cn(
                  'flex size-12 items-center justify-center rounded-2xl border shadow-sm backdrop-blur-md transition-transform duration-500 group-hover:scale-105',
                  style.accent,
                )}
              >
                <StageIcon theme={theme} iconKey={iconKey} />
              </div>

              <div className="flex flex-col items-center gap-1">
                <p className={cn('font-display text-sm font-semibold', style.labelText)}>
                  {categoryLabel}
                </p>
                <p
                  className={cn(
                    'text-[11px]',
                    style.isDark ? 'text-slate-400' : 'text-muted-foreground',
                  )}
                >
                  Visual Preview · Approved Screenshot Pending
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
