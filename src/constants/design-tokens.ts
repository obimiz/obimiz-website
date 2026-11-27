import type { ColorTokenSwatch, TypographySample } from '@/types/content';

export const BRAND_COLOR_SWATCHES: readonly ColorTokenSwatch[] = [
  {
    name: 'Obimiz Blue',
    token: '--brand-blue',
    hex: '#1D4ED8',
    role: 'Primary brand actions, active indicators, key emphasis',
    surfaceClass: 'bg-brand-blue',
    textClass: 'text-white',
  },
  {
    name: 'Obimiz Blue Hover',
    token: '--brand-blue-dark',
    hex: '#1E40AF',
    role: 'Primary hover & pressed states',
    surfaceClass: 'bg-brand-blue-dark',
    textClass: 'text-white',
  },
  {
    name: 'Obimiz Blue Tint',
    token: '--brand-blue-soft',
    hex: '#EFF6FF',
    role: 'Soft highlights, active badges, subtle icon wells',
    surfaceClass: 'bg-brand-blue-soft',
    textClass: 'text-brand-navy',
    borderClass: 'border border-brand-blue-border',
  },
  {
    name: 'Deep Navy',
    token: '--brand-navy',
    hex: '#0B1B36',
    role: 'Primary headings, dark contrast sections, footer shell',
    surfaceClass: 'bg-brand-navy',
    textClass: 'text-white',
  },
  {
    name: 'Navy Elevated',
    token: '--brand-navy-surface',
    hex: '#11254A',
    role: 'Cards and elevated surfaces inside navy sections',
    surfaceClass: 'bg-brand-navy-surface',
    textClass: 'text-white',
  },
  {
    name: 'Pure White',
    token: '--background',
    hex: '#FFFFFF',
    role: 'Primary canvas and crisp card backgrounds',
    surfaceClass: 'bg-white',
    textClass: 'text-brand-navy',
    borderClass: 'border border-border',
  },
  {
    name: 'Cool Canvas',
    token: '--surface-muted',
    hex: '#F8FAFC',
    role: 'Alternating editorial sections and subtle panels',
    surfaceClass: 'bg-surface-muted',
    textClass: 'text-brand-navy',
    borderClass: 'border border-border',
  },
  {
    name: 'Slate Body',
    token: '--muted-foreground',
    hex: '#475569',
    role: 'Secondary copy, captions, and supporting metadata',
    surfaceClass: 'bg-[#475569]',
    textClass: 'text-white',
  },
];

export const TYPOGRAPHY_SAMPLES: readonly TypographySample[] = [
  {
    label: 'Display / H1',
    token: 'font-display · 40px–56px',
    specs: 'Plus Jakarta Sans · Bold · -0.03em tracking · 1.08 leading',
    sample: 'Precision software built for lasting business value.',
    className:
      'font-display text-3xl font-bold tracking-[-0.03em] leading-[1.1] text-brand-navy sm:text-5xl',
  },
  {
    label: 'Section Heading / H2',
    token: 'font-display · 28px–36px',
    specs: 'Plus Jakarta Sans · Semibold · -0.025em tracking · 1.2 leading',
    sample: 'Structured architecture and dependable delivery.',
    className:
      'font-display text-2xl font-semibold tracking-[-0.025em] leading-[1.2] text-brand-navy sm:text-4xl',
  },
  {
    label: 'Card Title / H3',
    token: 'font-display · 20px–22px',
    specs: 'Plus Jakarta Sans · Semibold · -0.015em tracking · 1.3 leading',
    sample: 'Custom Software & SaaS Engineering',
    className:
      'font-display text-xl font-semibold tracking-[-0.015em] leading-[1.3] text-brand-navy',
  },
  {
    label: 'Body Lead',
    token: 'font-sans · 17px–18px',
    specs: 'Inter · Regular · 1.65 leading',
    sample:
      'Clear hierarchy, generous spacing, and high contrast keep technical information easy to evaluate across every viewport.',
    className: 'font-sans text-base leading-[1.65] text-muted-foreground sm:text-lg',
  },
  {
    label: 'Technical / Mono Label',
    token: 'font-mono · 12px–13px',
    specs: 'JetBrains Mono · Medium · 0.04em tracking',
    sample: 'OUTPUT=EXPORT · PHASE_01 · MODULE_02 · WCAG_AA',
    className: 'font-mono text-xs font-medium tracking-[0.04em] text-brand-blue',
  },
];
