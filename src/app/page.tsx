import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Globe,
  Layers,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Separator,
} from '@/components/ui';
import { BrandLogo, Container, CTABanner, Section, SectionHeading } from '@/components/shared';
import { BRAND_COLOR_SWATCHES, TYPOGRAPHY_SAMPLES } from '@/constants/design-tokens';
import { CORE_OFFERING_PILLARS, OBIMIZ_BRAND, PLANNED_NAVIGATION } from '@/content';
import type { ServiceOffering } from '@/types/content';

const OFFERING_ICONS: Record<ServiceOffering['iconName'], LucideIcon> = {
  'code-2': Code2,
  layers: Layers,
  globe: Globe,
  smartphone: Smartphone,
  'shopping-bag': ShoppingBag,
  workflow: Workflow,
};

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Minimal Phase 1 Masthead — Full Global Header ships in Phase 2 / Module 3 */}
      <header className="border-border sticky top-0 z-40 border-b bg-white/95 backdrop-blur-sm">
        <Container className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="focus-visible:outline-ring inline-flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <BrandLogo size="sm" />
          </Link>

          <nav aria-label="Design system sections" className="hidden items-center gap-6 md:flex">
            <a
              href="#identity"
              className="text-muted-foreground hover:text-brand-blue text-sm font-medium transition-colors"
            >
              Brand Identity
            </a>
            <a
              href="#colours"
              className="text-muted-foreground hover:text-brand-blue text-sm font-medium transition-colors"
            >
              Colours
            </a>
            <a
              href="#typography"
              className="text-muted-foreground hover:text-brand-blue text-sm font-medium transition-colors"
            >
              Typography
            </a>
            <a
              href="#components"
              className="text-muted-foreground hover:text-brand-blue text-sm font-medium transition-colors"
            >
              Components
            </a>
          </nav>

          <Badge variant="soft" className="font-mono text-[11px]">
            Phase 1 · Design System
          </Badge>
        </Container>
      </header>

      <main className="flex-1">
        {/* Hero / Foundation Overview */}
        <Section surface="white" spacing="lg" bordered="bottom" className="surface-grid-light">
          <Container>
            <div className="animate-fade-up grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col gap-6 lg:col-span-7">
                <SectionHeading
                  as="h1"
                  eyebrow="Obimiz · Phase 1 Foundation"
                  title="Software engineering, structured around clarity and reliability."
                  description={OBIMIZ_BRAND.summary}
                />

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button asChild size="lg">
                    <a href="#components">
                      Explore Design System
                      <ArrowRight aria-hidden="true" />
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <a href="#identity">View Brand Tokens</a>
                  </Button>
                </div>

                <div className="text-muted-foreground flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm">
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="text-brand-blue size-4" aria-hidden="true" />
                    Next.js Static Export
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="text-brand-blue size-4" aria-hidden="true" />
                    Tailwind CSS v4 &amp; shadcn/ui
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="text-brand-blue size-4" aria-hidden="true" />
                    Strict TypeScript Content Layer
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <Card variant="elevated" className="overflow-hidden">
                  <div className="border-brand-navy-border bg-brand-navy border-b px-6 py-5 text-white">
                    <div className="flex items-center justify-between gap-3">
                      <BrandLogo variant="inverse" size="sm" />
                      <Badge variant="inverse" className="font-mono text-[11px]">
                        v1.0 Tokens
                      </Badge>
                    </div>
                    <p className="text-brand-navy-muted mt-3 text-sm leading-relaxed">
                      Frontend-only architecture configured with{' '}
                      <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">
                        output: &apos;export&apos;
                      </code>{' '}
                      and typed local content modules.
                    </p>
                  </div>

                  <CardContent className="flex flex-col gap-4">
                    <div className="text-muted-foreground flex items-center justify-between text-xs font-medium tracking-wider uppercase">
                      <span>Planned Site Architecture</span>
                      <span className="text-brand-blue font-mono">6 Routes</span>
                    </div>

                    <ul className="grid grid-cols-2 gap-2.5">
                      {PLANNED_NAVIGATION.map((item) => (
                        <li
                          key={item.href}
                          className="border-border bg-surface-muted flex items-center justify-between rounded-lg border px-3 py-2 text-sm"
                        >
                          <span className="text-brand-navy font-medium">{item.label}</span>
                          <span className="text-muted-foreground font-mono text-[11px]">
                            P{item.phase}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </Container>
        </Section>

        {/* Brand Identity & Logo Surfaces */}
        <Section id="identity" surface="muted" spacing="md" bordered="bottom">
          <Container className="flex flex-col gap-10">
            <SectionHeading
              eyebrow="Brand Identity"
              title="Obimiz mark and surface contrast"
              description="Crisp blue and white anchors every light surface, supported by deep navy for high-contrast brand anchors and editorial depth."
            />

            <div className="grid gap-6 md:grid-cols-2">
              <Card variant="default" padding="lg" className="justify-between gap-6">
                <div className="flex items-center justify-between">
                  <Badge variant="outline">Primary Light Surface</Badge>
                  <span className="text-muted-foreground font-mono text-xs">#FFFFFF</span>
                </div>
                <div className="border-border flex items-center justify-center rounded-xl border bg-white py-10">
                  <BrandLogo variant="default" size="lg" />
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Default lockup for headers, white editorial sections, and documentation. Ready to
                  render an approved SVG/PNG logo via{' '}
                  <code className="text-brand-navy font-mono text-xs">approvedLogoPath</code>.
                </p>
              </Card>

              <Card variant="navy" padding="lg" className="justify-between gap-6">
                <div className="flex items-center justify-between">
                  <Badge variant="inverse">Deep Navy Surface</Badge>
                  <span className="text-brand-navy-muted font-mono text-xs">#0B1B36</span>
                </div>
                <div className="border-brand-navy-border bg-brand-navy flex items-center justify-center rounded-xl border py-10">
                  <BrandLogo variant="inverse" size="lg" />
                </div>
                <p className="text-brand-navy-muted text-sm leading-relaxed">
                  Inverse lockup calibrated for dark navy sections, high-emphasis banners, and the
                  global footer shell.
                </p>
              </Card>
            </div>
          </Container>
        </Section>

        {/* Colour Tokens */}
        <Section id="colours" surface="white" spacing="md" bordered="bottom">
          <Container className="flex flex-col gap-10">
            <SectionHeading
              eyebrow="Colour Tokens"
              title="Blue, white, deep navy, and cool neutrals"
              description="Semantic CSS custom properties configured in globals.css ensure accessible contrast and consistent token reuse across all components."
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {BRAND_COLOR_SWATCHES.map((swatch) => (
                <Card key={swatch.token} variant="default" className="overflow-hidden">
                  <div
                    className={`flex h-24 items-end justify-between p-4 ${swatch.surfaceClass} ${swatch.textClass} ${swatch.borderClass ?? ''}`}
                  >
                    <span className="font-mono text-xs font-medium">{swatch.hex}</span>
                  </div>
                  <div className="flex flex-1 flex-col gap-1.5 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-brand-navy text-sm font-semibold">
                        {swatch.name}
                      </h3>
                    </div>
                    <code className="text-brand-blue font-mono text-[11px]">{swatch.token}</code>
                    <p className="text-muted-foreground pt-1 text-xs leading-relaxed">
                      {swatch.role}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        {/* Typography System */}
        <Section id="typography" surface="muted" spacing="md" bordered="bottom">
          <Container className="flex flex-col gap-10">
            <SectionHeading
              eyebrow="Typography"
              title="Plus Jakarta Sans, Inter, and JetBrains Mono"
              description="Display headings pair geometric clarity with readable body typography and monospaced technical metadata."
            />

            <Card variant="default" className="divide-border divide-y overflow-hidden">
              {TYPOGRAPHY_SAMPLES.map((item) => (
                <div
                  key={item.label}
                  className="grid gap-3 p-6 sm:p-7 lg:grid-cols-12 lg:items-baseline lg:gap-8"
                >
                  <div className="flex flex-col gap-1 lg:col-span-4">
                    <span className="text-brand-navy text-sm font-semibold">{item.label}</span>
                    <span className="text-brand-blue font-mono text-xs">{item.token}</span>
                    <span className="text-muted-foreground text-xs">{item.specs}</span>
                  </div>
                  <div className="lg:col-span-8">
                    <p className={item.className}>{item.sample}</p>
                  </div>
                </div>
              ))}
            </Card>
          </Container>
        </Section>

        {/* Reusable UI Components & Capability Cards */}
        <Section id="components" surface="white" spacing="md" bordered="bottom">
          <Container className="flex flex-col gap-12">
            <SectionHeading
              eyebrow="Component Library"
              title="Accessible primitives and composable patterns"
              description="Built on shadcn/ui, class-variance-authority, and Lucide React with clear keyboard focus states and restrained interaction feedback."
            />

            {/* Buttons & Badges */}
            <div className="grid gap-6 lg:grid-cols-12">
              <Card variant="default" className="lg:col-span-7">
                <CardHeader>
                  <CardTitle>Button Variants &amp; Sizes</CardTitle>
                  <CardDescription>
                    Accessible keyboard focus rings, crisp hover elevation, and clear disabled
                    states.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant="default">
                      Primary Blue
                      <ArrowRight aria-hidden="true" />
                    </Button>
                    <Button variant="navy">Deep Navy</Button>
                    <Button variant="secondary">Secondary Soft</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="link">Text Link</Button>
                    <Button variant="default" disabled>
                      Disabled
                    </Button>
                  </div>

                  <Separator />

                  <div className="flex flex-wrap items-center gap-3">
                    <Button size="sm" variant="outline">
                      Small
                    </Button>
                    <Button size="default" variant="outline">
                      Default
                    </Button>
                    <Button size="lg" variant="outline">
                      Large
                    </Button>
                    <Button size="icon" variant="secondary" aria-label="Verified quality">
                      <ShieldCheck aria-hidden="true" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card variant="default" className="lg:col-span-5">
                <CardHeader>
                  <CardTitle>Badges &amp; Status Indicators</CardTitle>
                  <CardDescription>
                    Compact tags for categories, engineering stack labels, and status cues.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-5">
                  <div className="flex flex-wrap gap-2.5">
                    <Badge variant="default">Primary</Badge>
                    <Badge variant="soft">Soft Blue</Badge>
                    <Badge variant="navy">Deep Navy</Badge>
                    <Badge variant="outline">Outline</Badge>
                    <Badge variant="neutral">Neutral</Badge>
                    <Badge variant="success">Static Ready</Badge>
                    <Badge variant="warning">Pending Asset</Badge>
                  </div>

                  <div className="border-brand-navy-border bg-brand-navy rounded-xl border p-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <Badge variant="inverse">Inverse Badge</Badge>
                      <Button size="sm" variant="inverse">
                        Inverse CTA
                      </Button>
                      <Button size="sm" variant="inverseOutline">
                        Inverse Outline
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Interactive Capability Cards */}
            <div className="flex flex-col gap-5">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <h3 className="font-display text-brand-navy text-xl font-semibold">
                    Card Composition — Core Offering Pillars
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Typed local content from{' '}
                    <code className="text-brand-blue font-mono text-xs">src/content/brand.ts</code>{' '}
                    rendered with interactive cards and Lucide icons.
                  </p>
                </div>
                <Badge variant="neutral" className="font-mono text-[11px]">
                  6 Verified Pillars
                </Badge>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {CORE_OFFERING_PILLARS.map((pillar) => {
                  const Icon = OFFERING_ICONS[pillar.iconName];

                  return (
                    <Card
                      key={pillar.slug}
                      variant="interactive"
                      className="h-full justify-between"
                    >
                      <CardHeader>
                        <div className="border-brand-blue-border bg-brand-blue-soft text-brand-blue mb-2 flex size-10 items-center justify-center rounded-lg border">
                          <Icon className="size-5" aria-hidden="true" />
                        </div>
                        <CardTitle>{pillar.title}</CardTitle>
                        <CardDescription>{pillar.shortDescription}</CardDescription>
                      </CardHeader>
                      <CardFooter className="pt-4">
                        <span className="text-muted-foreground font-mono text-xs">
                          /{pillar.slug}
                        </span>
                      </CardFooter>
                    </Card>
                  );
                })}
              </div>
            </div>
          </Container>
        </Section>

        {/* Reusable CTA Component */}
        <Section id="cta" surface="muted" spacing="md">
          <Container className="flex flex-col gap-8">
            <SectionHeading
              eyebrow="Call-To-Action Pattern"
              title="Reusable conversion banners"
              description="Designed for clean alignment across mobile, tablet, and desktop breakpoints without visual clutter."
            />

            <CTABanner
              variant="navy"
              eyebrow="Ready for Phase 2"
              title="Foundation complete. Ready to build the Obimiz site shell and core pages."
              description="All Phase 1 architectural constraints, design tokens, and core UI primitives are verified for static export."
              primaryAction={{ label: 'Review Component Primitives', href: '#components' }}
              secondaryAction={{ label: 'Inspect Brand Tokens', href: '#colours' }}
            />
          </Container>
        </Section>
      </main>

      {/* Minimal Phase 1 Footer */}
      <footer className="border-brand-navy-border bg-brand-navy border-t py-8 text-white">
        <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <BrandLogo variant="inverse" size="sm" />
          <p className="text-brand-navy-muted text-xs">
            Obimiz Website &amp; Professional Portfolio — Phase 1 Design System Foundation (Static
            Export)
          </p>
        </Container>
      </footer>
    </div>
  );
}
