import Image from 'next/image';
import { OBIMIZ_BRAND } from '@/content';
import { cn } from '@/lib/utils';

export interface BrandLogoProps {
  /** Optional path to an approved brand logo asset (e.g. '/brand/obimiz-logo.svg'). */
  logoSrc?: string;
  /** Colour theme matched to light or deep navy surfaces. */
  variant?: 'default' | 'inverse' | 'monochrome';
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

const SIZE_CONFIG = {
  sm: { icon: 28, wordmark: 'text-lg', imageHeight: 28, imageWidth: 112 },
  md: { icon: 34, wordmark: 'text-xl', imageHeight: 34, imageWidth: 136 },
  lg: { icon: 42, wordmark: 'text-2xl', imageHeight: 42, imageWidth: 168 },
} as const;

export function BrandLogo({
  logoSrc = OBIMIZ_BRAND.approvedLogoPath,
  variant = 'default',
  size = 'md',
  showWordmark = true,
  className,
}: BrandLogoProps) {
  const dimensions = SIZE_CONFIG[size];

  if (logoSrc) {
    return (
      <span className={cn('inline-flex items-center select-none', className)}>
        <Image
          src={logoSrc}
          alt={OBIMIZ_BRAND.name}
          width={dimensions.imageWidth}
          height={dimensions.imageHeight}
          className="h-auto w-auto object-contain"
          priority
        />
      </span>
    );
  }

  const primaryStroke =
    variant === 'inverse' ? '#FFFFFF' : variant === 'monochrome' ? '#0B1B36' : '#1D4ED8';
  const secondaryFill =
    variant === 'inverse' ? '#60A5FA' : variant === 'monochrome' ? '#475569' : '#0B1B36';
  const wordmarkColor = variant === 'inverse' ? 'text-white' : 'text-brand-navy';
  const accentDotColor = variant === 'inverse' ? 'text-[#60A5FA]' : 'text-brand-blue';

  return (
    <span
      className={cn('inline-flex items-center gap-2.5 select-none', className)}
      aria-label={OBIMIZ_BRAND.name}
    >
      <svg
        width={dimensions.icon}
        height={dimensions.icon}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="3" y="3" width="34" height="34" rx="10" stroke={primaryStroke} strokeWidth="3" />
        <circle cx="20" cy="20" r="8.25" stroke={primaryStroke} strokeWidth="3.2" />
        <circle cx="29.5" cy="10.5" r="2.75" fill={secondaryFill} />
      </svg>

      {showWordmark ? (
        <span
          className={cn(
            'font-display leading-none font-bold tracking-[-0.03em]',
            dimensions.wordmark,
            wordmarkColor,
          )}
        >
          Obimiz<span className={accentDotColor}>.</span>
        </span>
      ) : null}
    </span>
  );
}
