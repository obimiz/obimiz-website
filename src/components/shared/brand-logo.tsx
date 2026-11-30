import Image from 'next/image';
import { OBIMIZ_BRAND } from '@/content';
import { cn } from '@/lib/utils';

export interface BrandLogoProps {
  /** Colour context matched to light or deep navy surfaces. */
  variant?: 'default' | 'inverse';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'h-9 sm:h-10',
  md: 'h-10 sm:h-12',
  lg: 'h-11 sm:h-12',
} as const;

export function BrandLogo({ variant = 'default', size = 'md', className }: BrandLogoProps) {
  const logoSrc =
    variant === 'inverse'
      ? (OBIMIZ_BRAND.approvedInverseLogoPath ?? '/brand/obimiz-logo-light.png')
      : (OBIMIZ_BRAND.approvedLogoPath ?? '/brand/obimiz-logo.png');

  return (
    <span className={cn('inline-flex items-center select-none', className)}>
      <Image
        src={logoSrc}
        alt="Obimiz Software Solutions"
        width={900}
        height={285}
        className={cn(SIZE_CLASSES[size], 'w-auto object-contain')}
        priority
      />
    </span>
  );
}
