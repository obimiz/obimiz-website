'use client';

import { useEffect, useId, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BrandLogo, Container } from '@/components/shared';
import { Button } from '@/components/ui';
import { HEADER_CTA, OBIMIZ_BRAND, PRIMARY_NAVIGATION } from '@/content';
import { cn } from '@/lib/utils';

function normalizePath(path: string): string {
  if (!path || path === '/') {
    return '/';
  }

  return path.replace(/\/+$/, '');
}

function isRouteActive(pathname: string, href: string): boolean {
  const current = normalizePath(pathname);
  const target = normalizePath(href);

  if (target === '/') {
    return current === '/';
  }

  return current === target || current.startsWith(`${target}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuId = useId();

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="border-border sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md">
      <Container className="flex h-18 items-center justify-between gap-4">
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="focus-visible:outline-ring inline-flex shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <BrandLogo size="sm" />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {PRIMARY_NAVIGATION.map((item) => {
            const active = isRouteActive(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-brand-blue-soft text-brand-blue'
                    : 'text-muted-foreground hover:bg-surface-muted hover:text-brand-navy',
                )}
              >
                {item.label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="bg-brand-blue absolute inset-x-3.5 -bottom-[1.1875rem] h-0.5 rounded-full"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5">
          <Button asChild size="default" className="hidden sm:inline-flex">
            <Link href={HEADER_CTA.href}>
              {HEADER_CTA.label}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileMenuId}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="border-border text-brand-navy hover:border-brand-blue/35 hover:bg-surface-muted inline-flex size-10 cursor-pointer items-center justify-center rounded-lg border bg-white transition-colors lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Accessible Mobile Navigation Panel */}
      {mobileMenuOpen ? (
        <div className="lg:hidden">
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="bg-brand-navy/35 fixed inset-x-0 top-18 bottom-0 z-40 backdrop-blur-[2px]"
          />

          <div
            id={mobileMenuId}
            role="dialog"
            aria-label="Mobile navigation"
            className="animate-fade-in border-border fixed inset-x-0 top-18 z-50 max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b bg-white shadow-lg"
          >
            <Container className="flex flex-col gap-5 py-6">
              <nav aria-label="Mobile primary navigation" className="flex flex-col gap-1.5">
                {PRIMARY_NAVIGATION.map((item) => {
                  const active = isRouteActive(pathname, item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex flex-col rounded-xl border px-4 py-3 transition-colors',
                        active
                          ? 'border-brand-blue-border bg-brand-blue-soft text-brand-blue'
                          : 'text-brand-navy hover:border-border hover:bg-surface-muted border-transparent bg-white',
                      )}
                    >
                      <span className="text-base font-semibold">{item.label}</span>
                      {item.description ? (
                        <span
                          className={cn(
                            'text-xs',
                            active ? 'text-brand-blue/80' : 'text-muted-foreground',
                          )}
                        >
                          {item.description}
                        </span>
                      ) : null}
                    </Link>
                  );
                })}
              </nav>

              <div className="border-border flex flex-col gap-3 border-t pt-5">
                <Button
                  asChild
                  size="lg"
                  className="w-full"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Link href={HEADER_CTA.href}>
                    {HEADER_CTA.label}
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>

                <p className="text-muted-foreground text-center font-mono text-[11px] tracking-wider uppercase">
                  {OBIMIZ_BRAND.tagline}
                </p>
              </div>
            </Container>
          </div>
        </div>
      ) : null}
    </header>
  );
}
