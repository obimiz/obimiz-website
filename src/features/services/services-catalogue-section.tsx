import Link from 'next/link';
import { ArrowRight, Code2, Globe, Layers, ShoppingBag, Smartphone, Workflow } from 'lucide-react';
import {
  Container,
  Reveal,
  Section,
  SectionHeading,
  SERVICE_ICON_BOX_CLASS,
  StaggerGroup,
  StaggerItem,
} from '@/components/shared';

const CORE_SERVICES_LIST = [
  {
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    description:
      'Replace disconnected spreadsheets and manual workarounds with software tailored to your exact workflows — covering branch management, inventory control, accounting, job costing, and staff permissions across retail, supermarkets, wholesale, hospitality, and distribution.',
    highlight:
      'Proven through multi-branch commercial deployments and Kibroo operational controls.',
    ctaLabel: 'Enquire About Custom Software',
    icon: Code2,
  },
  {
    slug: 'saas-development',
    title: 'SaaS Development',
    description:
      'Launch dependable multi-tenant cloud software engineered for structured customer onboarding, role-based access control, and long-term product scalability — from commercial operations platforms to active internal healthcare software R&D.',
    highlight: 'Grounded in building and operating Kibroo across active businesses.',
    ctaLabel: 'Discuss a SaaS Project',
    icon: Layers,
  },
  {
    slug: 'website-development',
    title: 'Website Development',
    description:
      'Present your company with speed and authority through custom corporate websites, technical product showcases, and structured quotation portals designed to build B2B buyer confidence and convert enquiries.',
    highlight: 'Demonstrated through Image Grant Technology and high-clarity web platforms.',
    ctaLabel: 'Request a Website Quote',
    icon: Globe,
  },
  {
    slug: 'mobile-applications',
    title: 'Mobile Applications',
    description:
      'Keep store teams, field operators, and customers connected anywhere with responsive, dependable mobile applications built for fast access to orders, inventory visibility, and everyday business workflows.',
    highlight: 'Engineered for consistent usability across modern mobile devices.',
    ctaLabel: 'Discuss a Mobile App',
    icon: Smartphone,
  },
  {
    slug: 'e-commerce-solutions',
    title: 'E-Commerce Solutions',
    description:
      'Turn browsers into confident buyers with structured online storefronts, specification-rich product catalogues, and tailored buying journeys — including specialised asset-acquisition and storefront-to-inventory workflows for electronics, cosmetics, and retail.',
    highlight: 'Delivered for Zeller Resources Enterprises and integrated into Kibroo.',
    ctaLabel: 'Plan an E-Commerce Store',
    icon: ShoppingBag,
  },
  {
    slug: 'business-automation',
    title: 'Business Automation',
    description:
      'Eliminate repetitive manual reconciliation by connecting storefronts, stock records, financial workflows, and third-party APIs so your team works faster with fewer errors and cleaner reporting.',
    highlight: 'Clean integration boundaries with realistic, transparent dependency management.',
    ctaLabel: 'Explore Automation',
    icon: Workflow,
  },
] as const;

export function ServicesCatalogueSection() {
  return (
    <Section surface="white" spacing="md" bordered="bottom">
      <Container className="flex flex-col gap-9">
        <Reveal>
          <SectionHeading
            eyebrow="Core Services"
            title="Six focused capabilities built for commercial clarity"
            description="Every engagement is scoped around real operational outcomes, clean architecture, and long-term maintainability."
          />
        </Reveal>

        <StaggerGroup className="grid gap-5 md:grid-cols-2">
          {CORE_SERVICES_LIST.map((service) => {
            const Icon = service.icon;

            return (
              <StaggerItem key={service.slug}>
                <article
                  id={service.slug}
                  className="group card-interactive-premium border-border hover:border-brand-blue/35 flex h-full scroll-mt-24 flex-col justify-between gap-5 rounded-2xl border bg-white p-6"
                >
                  <div className="flex flex-col gap-3.5">
                    <span className={SERVICE_ICON_BOX_CLASS}>
                      <Icon className="size-5" aria-hidden="true" />
                    </span>

                    <h3 className="font-display text-brand-navy text-lg font-semibold tracking-[-0.02em]">
                      {service.title}
                    </h3>

                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="border-border/80 flex flex-col gap-3 border-t pt-4">
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      {service.highlight}
                    </p>

                    <Link
                      href={`/contact/?service=${service.slug}`}
                      className="text-brand-blue hover:text-brand-blue-dark inline-flex w-fit items-center gap-1.5 text-sm font-semibold transition-colors"
                    >
                      {service.ctaLabel}
                      <ArrowRight
                        className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        <Reveal>
          <p className="text-muted-foreground text-sm">
            Looking for ongoing software maintenance, technical consulting, or a Kibroo deployment?{' '}
            <Link
              href="/contact/?service=not-sure"
              className="text-brand-blue font-semibold hover:underline"
            >
              Tell us about your requirements →
            </Link>
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
