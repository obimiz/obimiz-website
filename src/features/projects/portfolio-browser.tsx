'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  ExternalLink,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  UtensilsCrossed,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ProjectVisualStage, STANDARD_EASE } from '@/components/shared';
import { Button } from '@/components/ui';
import {
  KIBROO_CUSTOMER_IMPLEMENTATIONS,
  PORTFOLIO_CATEGORIES,
  PROJECT_CASE_STUDIES,
} from '@/content';
import type { ProjectCaseStudy, ProjectCategory } from '@/types/content';
import { cn } from '@/lib/utils';
import { ProjectCard } from './project-card';

type FilterValue = 'all' | ProjectCategory;

const IMPLEMENTATION_ICONS: Record<string, typeof Building2> = {
  'kibroo-cosmetics-business': Sparkles,
  'kibroo-security-surveillance': ShieldCheck,
  'kibroo-kiddies-superstore': ShoppingBag,
  'kibroo-reedit-supermarket': Store,
  'kibroo-lounge-restaurant': UtensilsCrossed,
};

function KibrooFlagshipCard({ project }: { project: ProjectCaseStudy }) {
  const coverImage = project.coverImagePath ?? project.screenshots[0]?.src;

  return (
    <article className="group card-interactive-premium border-border hover:border-brand-blue/35 overflow-hidden rounded-2xl border bg-white shadow-sm">
      <div className="grid lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ProjectVisualStage
            imageSrc={coverImage}
            imageAlt={
              project.coverImageAlt ?? 'Kibroo integrated business management platform landing page'
            }
            hostLabel="app.kibroo.com"
            categoryLabel="Kibroo · Integrated Business Operations SaaS"
            statusLabel="Live & Operational"
            statusTone="success"
            theme="kibroo"
            aspect="video"
            priority
            className="h-full"
          />
        </div>

        <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5">
          <div className="flex flex-col gap-3">
            <p className="text-brand-blue text-xs font-semibold">Flagship Proprietary Product</p>
            <h3 className="font-display text-brand-navy text-2xl font-bold tracking-[-0.025em] sm:text-[1.75rem]">
              {project.name}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Multi-tenant business management and operations platform unifying POS, inventory,
              accounting, online storefront, branch controls, and newly implemented payroll and
              staff wallet administration.
            </p>

            {/* Inline Footprint Metrics with Quiet Metric-Scoped Note */}
            <div className="border-border mt-2 border-t pt-4">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <p className="font-display text-brand-navy text-lg font-bold">5</p>
                  <p className="text-muted-foreground text-[11px]">Businesses</p>
                </div>
                <div>
                  <p className="font-display text-brand-navy text-lg font-bold">9+</p>
                  <p className="text-muted-foreground text-[11px]">Branches</p>
                </div>
                <div>
                  <p className="font-display text-brand-navy text-lg font-bold">40+*</p>
                  <p className="text-muted-foreground text-[11px]">Reported Staff</p>
                </div>
              </div>
              <p className="text-muted-foreground mt-2 text-[11px] leading-relaxed">
                *Reported staff and users across onboarded businesses, not verified individual
                software accounts.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 border-t border-slate-100 pt-4">
            <Button asChild size="default" className="group/btn">
              <Link href="/projects/kibroo/">
                View Case Study
                <ArrowRight
                  className="transition-transform duration-200 group-hover/btn:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </Button>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-brand-blue inline-flex items-center gap-1 text-xs font-medium transition-colors"
              >
                kibroo.com
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
            ) : null}

            {project.appUrl ? (
              <a
                href={project.appUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-brand-blue inline-flex items-center gap-1 text-xs font-medium transition-colors"
              >
                Launch App
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

function ImplementationCardGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {KIBROO_CUSTOMER_IMPLEMENTATIONS.map((impl) => {
        const Icon = IMPLEMENTATION_ICONS[impl.slug] ?? Building2;

        return (
          <article
            key={impl.slug}
            className="group card-interactive-premium border-border hover:border-brand-blue/35 flex h-full flex-col justify-between gap-4 rounded-xl border bg-white p-5"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <span className="border-brand-blue-border bg-brand-blue-soft text-brand-blue flex size-9 items-center justify-center rounded-lg border">
                  <Icon className="size-4.5" aria-hidden="true" />
                </span>
                <span className="text-muted-foreground text-xs font-medium">{impl.sector}</span>
              </div>

              <h3 className="font-display text-brand-navy text-base font-semibold tracking-[-0.015em]">
                {impl.title}
              </h3>

              <p className="text-muted-foreground line-clamp-2 text-xs leading-relaxed">
                {impl.verifiedOutcomes[0]}
              </p>
            </div>

            <div className="border-border/80 flex items-center justify-between gap-2 border-t pt-3.5">
              <span className="text-muted-foreground truncate text-[11px]">
                {impl.footprintSummary}
              </span>
              <Link
                href={`/projects/${impl.slug}/`}
                className="text-brand-navy hover:text-brand-blue inline-flex shrink-0 items-center gap-1 text-xs font-semibold transition-colors"
              >
                Case Study
                <ArrowRight
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function PortfolioBrowser() {
  const [activeCategory, setActiveCategory] = useState<FilterValue>('all');

  const kibroo = PROJECT_CASE_STUDIES.find((p) => p.slug === 'kibroo');
  const clientProjects = PROJECT_CASE_STUDIES.filter(
    (p) => p.category === 'completed-client-projects',
  );
  const devProjects = PROJECT_CASE_STUDIES.filter((p) => p.category === 'products-in-development');

  const showProprietary =
    activeCategory === 'all' || activeCategory === 'live-proprietary-products';
  const showClients = activeCategory === 'all' || activeCategory === 'completed-client-projects';
  const showInDevelopment =
    activeCategory === 'all' || activeCategory === 'products-in-development';
  const showImplementations =
    activeCategory === 'all' || activeCategory === 'business-implementations';

  return (
    <div className="flex flex-col gap-10">
      {/* Animated Category Filter Tabs */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="border-border flex flex-wrap items-center gap-1.5 border-b pb-4"
      >
        {PORTFOLIO_CATEGORIES.map((category) => {
          const isActive = activeCategory === category.id;

          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                'focus-visible:outline-ring relative cursor-pointer rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2',
                isActive ? 'text-white' : 'text-muted-foreground hover:text-brand-navy',
              )}
            >
              {isActive ? (
                <motion.span
                  layoutId="portfolio-filter-tab"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  aria-hidden="true"
                  className="bg-brand-navy absolute inset-0 rounded-lg"
                />
              ) : null}
              <span className="relative z-10">{category.label}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Filtered Portfolio Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: STANDARD_EASE }}
          className="flex flex-col gap-12"
        >
          {/* 1. Flagship Proprietary Product */}
          {showProprietary && kibroo ? (
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-brand-navy text-xl font-semibold sm:text-2xl">
                  Flagship Commercial Product
                </h2>
                <p className="text-muted-foreground text-sm">
                  Proprietary commercial SaaS built and operated by Obimiz.
                </p>
              </div>
              <KibrooFlagshipCard project={kibroo} />
            </div>
          ) : null}

          {/* 2. Completed Client Projects */}
          {showClients && clientProjects.length > 0 ? (
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-brand-navy text-xl font-semibold sm:text-2xl">
                  Completed Client Projects
                </h2>
                <p className="text-muted-foreground text-sm">
                  Production e-commerce and commercial web platforms delivered for specialist
                  businesses.
                </p>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {clientProjects.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          ) : null}

          {/* 3. Products in Development */}
          {showInDevelopment && devProjects.length > 0 ? (
            <div id="products-in-development" className="flex scroll-mt-24 flex-col gap-5">
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-brand-navy text-xl font-semibold sm:text-2xl">
                  Products in Development
                </h2>
                <p className="text-muted-foreground text-sm">
                  Internal healthcare software under active engineering — not yet commercially
                  launched, with detailed estimates documented inside each project page.
                </p>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {devProjects.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          ) : null}

          {/* 4. Business Implementation Case Studies */}
          {showImplementations ? (
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-brand-navy text-xl font-semibold sm:text-2xl">
                  Business Implementation Case Studies
                </h2>
                <p className="text-muted-foreground text-sm">
                  Five commercial businesses onboarded on Kibroo across Lagos, Abuja, and Onitsha.
                </p>
              </div>
              <ImplementationCardGrid />
            </div>
          ) : null}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
