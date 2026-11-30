import { AnimatedCounter, Container, Reveal } from '@/components/shared';
import { HERO_CONTENT } from '@/content';

const ANIMATED_METRICS = [
  {
    value: 4,
    suffix: ' Years',
    label: 'Founder Engineering Experience',
    detail: 'Titus Obinna Mbanu',
  },
  {
    value: 5,
    suffix: ' Businesses',
    label: 'Onboarded Through Kibroo',
    detail: 'Active commercial onboarding',
  },
  {
    value: 9,
    suffix: '+ Branches',
    label: 'Documented Business Branches',
    detail: 'Multi-branch retail operations',
  },
  {
    value: 3,
    suffix: ' Cities',
    label: 'Customer Operations Reach',
    detail: 'Lagos, Abuja & Onitsha',
  },
] as const;

export function TractionSection() {
  return (
    <section
      aria-label="Key credibility metrics"
      className="bg-navy-mesh relative overflow-hidden border-b border-white/10 py-6 text-white sm:py-7"
    >
      <div
        aria-hidden="true"
        className="bg-dot-grid-navy pointer-events-none absolute inset-0 opacity-60"
      />

      <Container className="relative z-10">
        <Reveal immediate>
          <div className="grid grid-cols-2 gap-x-6 gap-y-4 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/10">
            {ANIMATED_METRICS.map((stat, idx) => (
              <div
                key={stat.label}
                className={
                  idx === 0
                    ? 'flex flex-col gap-0.5 lg:pr-6'
                    : idx === ANIMATED_METRICS.length - 1
                      ? 'flex flex-col gap-0.5 lg:pl-6'
                      : 'flex flex-col gap-0.5 lg:px-6'
                }
              >
                <p className="font-display text-2xl leading-tight font-bold tracking-[-0.03em] text-white sm:text-[1.75rem]">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-sm leading-snug font-medium text-sky-200">{stat.label}</p>
                <p className="text-xs leading-snug text-slate-400">{stat.detail}</p>
              </div>
            ))}
          </div>

          <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-slate-400">
            {HERO_CONTENT.credibilityNote}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
