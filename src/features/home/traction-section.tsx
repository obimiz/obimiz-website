import { Info } from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/shared';
import { Badge, Card } from '@/components/ui';
import { TRACTION_DISCLOSURE_NOTE, TRACTION_STATS } from '@/content';

export function TractionSection() {
  return (
    <Section surface="muted" spacing="md" bordered="bottom" aria-labelledby="traction-heading">
      <Container className="flex flex-col gap-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            headingId="traction-heading"
            eyebrow="Operational Traction"
            title="Verified deployment footprint across Nigerian commerce"
            description="Grounded metrics from active Kibroo business onboarding and multi-branch retail operations."
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {TRACTION_STATS.map((stat) => (
            <Card
              key={stat.id}
              variant="default"
              padding="sm"
              className="justify-between gap-4 bg-white"
            >
              <div className="flex items-center justify-between gap-2">
                {stat.badge ? (
                  <Badge variant="soft" className="font-mono text-[10px] uppercase">
                    {stat.badge}
                  </Badge>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <p className="font-display text-brand-navy text-3xl font-bold tracking-[-0.03em]">
                  {stat.value}
                </p>
                <h3 className="font-display text-brand-navy text-sm font-semibold">{stat.label}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">{stat.detail}</p>
              </div>
            </Card>
          ))}
        </div>

        <div
          role="note"
          className="border-brand-blue-border bg-brand-blue-soft/75 text-brand-navy flex items-start gap-3 rounded-xl border px-4 py-3.5 text-xs leading-relaxed sm:text-sm"
        >
          <Info className="text-brand-blue mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>{TRACTION_DISCLOSURE_NOTE}</p>
        </div>
      </Container>
    </Section>
  );
}
