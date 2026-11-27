'use client';

import { useState } from 'react';
import { Info } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PROJECT_CASE_STUDIES, TRACTION_DISCLOSURE_NOTE } from '@/content';
import type { ProjectCategory } from '@/types/content';
import { cn } from '@/lib/utils';
import { ProjectCard } from './project-card';

type FilterValue = 'all' | ProjectCategory;

export function PortfolioBrowser() {
  const [activeCategory, setActiveCategory] = useState<FilterValue>('all');

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECT_CASE_STUDIES
      : PROJECT_CASE_STUDIES.filter((project) => project.category === activeCategory);

  const countForCategory = (categoryId: FilterValue): number => {
    if (categoryId === 'all') {
      return PROJECT_CASE_STUDIES.length;
    }

    return PROJECT_CASE_STUDIES.filter((project) => project.category === categoryId).length;
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-brand-navy text-2xl font-semibold tracking-tight">
          Browse by Category
        </h2>
        <p className="text-muted-foreground text-sm">
          Filter across Obimiz products, completed client platforms, and documented Kibroo business
          implementations.
        </p>
      </div>

      {/* Category Filter Bar */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2.5"
      >
        {PORTFOLIO_CATEGORIES.map((category) => {
          const isActive = activeCategory === category.id;
          const count = countForCategory(category.id);

          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                'focus-visible:outline-ring inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2',
                isActive
                  ? 'border-brand-blue bg-brand-blue text-white shadow-xs'
                  : 'border-border-strong text-brand-navy hover:border-brand-blue/40 hover:bg-brand-blue-soft hover:text-brand-blue bg-white',
              )}
            >
              <span>{category.label}</span>
              <span
                className={cn(
                  'rounded-full px-2 py-0.5 font-mono text-xs',
                  isActive ? 'bg-white/20 text-white' : 'bg-surface-subtle text-muted-foreground',
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Transparency Disclosure for Business Implementation / Kibroo Metrics */}
      {activeCategory === 'all' ||
      activeCategory === 'our-products' ||
      activeCategory === 'business-implementations' ? (
        <div
          role="note"
          className="border-brand-blue-border bg-brand-blue-soft/75 text-brand-navy flex items-start gap-3 rounded-xl border px-4 py-3 text-xs leading-relaxed sm:text-sm"
        >
          <Info className="text-brand-blue mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>{TRACTION_DISCLOSURE_NOTE}</p>
        </div>
      ) : null}

      {/* Project Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
