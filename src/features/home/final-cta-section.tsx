import { Container, CTABanner, Section } from '@/components/shared';
import { FINAL_CTA_CONTENT } from '@/content';

export function FinalCTASection() {
  return (
    <Section surface="muted" spacing="md">
      <Container>
        <CTABanner
          variant="navy"
          eyebrow={FINAL_CTA_CONTENT.eyebrow}
          title={FINAL_CTA_CONTENT.title}
          description={FINAL_CTA_CONTENT.description}
          primaryAction={FINAL_CTA_CONTENT.primaryAction}
          secondaryAction={FINAL_CTA_CONTENT.secondaryAction}
        />
      </Container>
    </Section>
  );
}
