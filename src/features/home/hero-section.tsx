import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Container, ProjectVisualStage, Reveal } from '@/components/shared';
import { Button } from '@/components/ui';
import { HERO_CONTENT, getProjectBySlug } from '@/content';

const LAYERED_CLIENT_PREVIEWS = [
  {
    slug: 'zeller-resources',
    name: 'Zeller Resources Enterprises',
    domain: 'zeller-resources-electronics-commerce.onrender.com',
    category: 'E-Commerce Platform',
    href: '/projects/zeller-resources/',
  },
  {
    slug: 'image-grant-technology',
    name: 'Image Grant Technology',
    domain: 'imagegranttech.com',
    category: 'Corporate Web Platform',
    href: '/projects/image-grant-technology/',
  },
] as const;

export function HeroSection() {
  const kibroo = getProjectBySlug('kibroo');
  const kibrooImage = kibroo?.coverImagePath ?? kibroo?.screenshots[0]?.src;

  return (
    <section className="bg-hero-mesh border-border relative overflow-hidden border-b py-8 sm:py-10 lg:py-11">
      {/* Subtle architectural line grid & ambient electric-blue bloom */}
      <div aria-hidden="true" className="bg-line-grid-light pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="animate-mesh-drift pointer-events-none absolute -top-24 right-[8%] h-80 w-80 rounded-full bg-blue-500/10 blur-3xl"
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Typography & Conversion CTAs */}
          <Reveal immediate className="flex flex-col items-start lg:col-span-6">
            <div className="inline-flex items-center gap-2.5">
              <span aria-hidden="true" className="bg-brand-blue h-0.5 w-6 rounded-full" />
              <p className="text-brand-blue text-sm font-semibold tracking-[-0.01em]">
                {HERO_CONTENT.positioningLabel}
              </p>
            </div>

            <h1 className="font-display text-brand-navy mt-4 text-4xl leading-[1.06] font-bold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[3.35rem]">
              Software Built for <span className="text-brand-blue">Business Growth.</span>
            </h1>

            <p className="text-muted-foreground mt-4 max-w-lg text-base leading-relaxed text-pretty sm:text-[1.0625rem]">
              {HERO_CONTENT.supportingText}
            </p>

            <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <Button asChild size="lg" className="group shadow-brand w-full sm:w-auto">
                <Link href={HERO_CONTENT.primaryCta.href}>
                  {HERO_CONTENT.primaryCta.label}
                  <ArrowRight
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </Button>

              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
                <Link href={HERO_CONTENT.secondaryCta.href}>{HERO_CONTENT.secondaryCta.label}</Link>
              </Button>
            </div>
          </Reveal>

          {/* Right Column — Layered Software Product Previews */}
          <Reveal
            immediate
            delay={0.1}
            className="relative flex min-w-0 flex-col gap-3.5 lg:col-span-6"
          >
            {/* Ambient halo behind primary software frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-3xl bg-blue-500/10 blur-2xl"
            />

            {/* Primary Flagship Software Preview (Kibroo) */}
            <div className="animated-border-glow relative rounded-2xl p-[1px] shadow-lg">
              <div className="group overflow-hidden rounded-[15px] bg-[#071226]">
                <ProjectVisualStage
                  imageSrc={kibrooImage}
                  imageAlt="Kibroo — Integrated Business Management & Operations Platform"
                  hostLabel="app.kibroo.com"
                  categoryLabel="Kibroo · Business Operations SaaS"
                  statusLabel="Live Platform"
                  statusTone="success"
                  theme="kibroo"
                  aspect="video"
                  priority
                />

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0b1b36] px-4 py-3 text-xs">
                  <div className="flex items-center gap-2 text-slate-300">
                    <span className="font-semibold text-white">Kibroo</span>
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                    <span>POS, Inventory, Accounting &amp; Multi-Branch</span>
                  </div>
                  <Link
                    href="/projects/kibroo/"
                    className="inline-flex items-center gap-1 font-semibold text-sky-300 transition-colors hover:text-white"
                  >
                    View Project
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Layered Secondary Client Preview Strip */}
            <div className="animate-float-slow relative z-10 grid gap-3 sm:grid-cols-2">
              {LAYERED_CLIENT_PREVIEWS.map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  className="group card-interactive-premium border-border/90 hover:border-brand-blue/40 flex min-w-0 items-center justify-between gap-3 rounded-xl border bg-white/95 px-4 py-3 shadow-sm backdrop-blur-md"
                >
                  <div className="min-w-0">
                    <p className="text-brand-blue text-[11px] font-semibold">{item.category}</p>
                    <p className="font-display text-brand-navy group-hover:text-brand-blue truncate text-sm font-semibold transition-colors">
                      {item.name}
                    </p>
                    <p className="text-muted-foreground truncate text-[11px]">{item.domain}</p>
                  </div>
                  <span className="border-border bg-surface-muted text-muted-foreground group-hover:border-brand-blue/30 group-hover:bg-brand-blue-soft group-hover:text-brand-blue flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
