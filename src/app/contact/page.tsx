import type { Metadata } from 'next';
import { Container, PageHeader, Section } from '@/components/shared';
import { CONTACT_HERO } from '@/content';
import { ContactChannels, ProjectEnquiryForm } from '@/features/contact';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact',
  description:
    'Start a software project enquiry with Obimiz via WhatsApp, email, or telephone for custom software, Kibroo SaaS, e-commerce, or websites.',
  path: '/contact/',
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow={CONTACT_HERO.eyebrow}
        title={CONTACT_HERO.title}
        description={CONTACT_HERO.description}
      />

      <Section surface="muted" spacing="md">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ProjectEnquiryForm />
            </div>
            <div className="lg:sticky lg:top-24 lg:col-span-5">
              <ContactChannels />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
