import { Quote } from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/shared';
import { Card } from '@/components/ui';
import { APPROVED_TESTIMONIALS } from '@/content';

export function TestimonialsSection() {
  if (APPROVED_TESTIMONIALS.length === 0) {
    return null;
  }

  return (
    <Section surface="muted" spacing="md" bordered="bottom">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow="Client Perspectives"
          title="Trusted by businesses building with Obimiz"
          description="Verified client reflections from completed engagements and ongoing software deployments."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {APPROVED_TESTIMONIALS.map((item) => (
            <Card key={item.id} variant="default" padding="md" className="justify-between gap-5">
              <div className="flex flex-col gap-3">
                <Quote className="text-brand-blue size-5" aria-hidden="true" />
                <blockquote className="text-brand-navy text-sm leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>
              <div className="border-border border-t pt-3.5">
                <p className="font-display text-brand-navy text-sm font-semibold">{item.author}</p>
                <p className="text-muted-foreground text-xs">
                  {item.role}, {item.company}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
