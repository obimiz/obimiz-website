import { cn } from '@/lib/utils';

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  headingId?: string;
  as?: 'h1' | 'h2' | 'h3';
  align?: 'left' | 'center';
  tone?: 'default' | 'inverse';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  headingId,
  as: HeadingTag = 'h2',
  align = 'left',
  tone = 'default',
  className,
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  const isInverse = tone === 'inverse';

  const headingSizeClass =
    HeadingTag === 'h1'
      ? 'text-3xl font-bold tracking-[-0.03em] leading-[1.12] sm:text-4xl lg:text-[2.625rem]'
      : HeadingTag === 'h2'
        ? 'text-2xl font-semibold tracking-[-0.025em] leading-[1.2] sm:text-3xl'
        : 'text-xl font-semibold tracking-[-0.02em] leading-[1.25]';

  return (
    <div
      className={cn(
        'flex flex-col gap-2.5',
        isCentered ? 'mx-auto max-w-2xl items-center text-center' : 'max-w-2xl items-start',
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            'text-sm font-semibold tracking-[-0.01em]',
            isInverse ? 'text-blue-300' : 'text-brand-blue',
          )}
        >
          {eyebrow}
        </p>
      ) : null}

      <HeadingTag
        id={headingId}
        className={cn(
          'font-display text-balance',
          headingSizeClass,
          isInverse ? 'text-white' : 'text-brand-navy',
        )}
      >
        {title}
      </HeadingTag>

      {description ? (
        <p
          className={cn(
            'text-base leading-relaxed text-pretty',
            isInverse ? 'text-brand-navy-muted' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
