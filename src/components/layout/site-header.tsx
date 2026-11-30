'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Mail, Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BrandLogo,
  Container,
  GitHubIcon,
  LinkedInIcon,
  STANDARD_EASE,
  WhatsAppIcon,
} from '@/components/shared';
import { Button } from '@/components/ui';
import { CONTACT_CONFIG, HEADER_CTA, PRIMARY_NAVIGATION } from '@/content';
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
  const [trackedPathname, setTrackedPathname] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);
  const mobileMenuId = useId();
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Synchronise mobile drawer state cleanly when route changes (e.g. browser Back/Forward)
  if (trackedPathname !== pathname) {
    setTrackedPathname(pathname);
    if (mobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  }

  const closeMobileMenu = useCallback((restoreFocus = false) => {
    setMobileMenuOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        toggleButtonRef.current?.focus();
      });
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    drawerRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMobileMenu(true);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen, closeMobileMenu]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300',
        scrolled
          ? 'border-border/80 bg-white/85 shadow-[0_6px_24px_-12px_rgba(11,27,54,0.12)] backdrop-blur-xl'
          : 'border-border/60 bg-white/95 backdrop-blur-md',
      )}
    >
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          onClick={() => closeMobileMenu(false)}
          className="focus-visible:outline-ring inline-flex shrink-0 items-center rounded-md py-1 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <BrandLogo size="md" />
        </Link>

        {/* Desktop Navigation with Animated Active Indicator */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {PRIMARY_NAVIGATION.map((item) => {
            const active = isRouteActive(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative rounded-lg px-4 py-2 text-[15px] tracking-[-0.01em] transition-colors',
                  active
                    ? 'text-brand-blue font-semibold'
                    : 'text-brand-navy/75 hover:text-brand-navy font-medium',
                )}
              >
                <span className="relative z-10">{item.label}</span>
                {active ? (
                  <motion.span
                    layoutId="header-active-nav"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                    className="bg-brand-blue absolute inset-x-4 bottom-0.5 h-[2px] rounded-full"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Primary CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Button asChild size="default" className="group hidden px-5 sm:inline-flex">
            <Link href={HEADER_CTA.href}>
              {HEADER_CTA.label}
              <ArrowRight
                className="transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </Button>

          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => {
              if (mobileMenuOpen) {
                closeMobileMenu(true);
              } else {
                setMobileMenuOpen(true);
              }
            }}
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileMenuId}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="border-border text-brand-navy hover:border-brand-navy/25 hover:bg-surface-muted inline-flex size-10 cursor-pointer items-center justify-center rounded-lg border bg-white transition-colors lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Accessible Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <div className="lg:hidden">
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              aria-hidden="true"
              onClick={() => closeMobileMenu(true)}
              className="bg-brand-navy-deep/40 fixed inset-x-0 top-20 bottom-0 z-40 backdrop-blur-xs"
            />

            <motion.div
              key="mobile-drawer"
              ref={drawerRef}
              id={mobileMenuId}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              tabIndex={-1}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: STANDARD_EASE }}
              className="border-border fixed inset-x-0 top-20 z-50 max-h-[calc(100dvh-5rem)] overflow-y-auto border-b bg-white shadow-lg focus:outline-none"
            >
              <Container className="flex flex-col gap-6 py-6">
                <nav aria-label="Mobile primary navigation" className="divide-border/70 divide-y">
                  {PRIMARY_NAVIGATION.map((item) => {
                    const active = isRouteActive(pathname, item.href);

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => closeMobileMenu(false)}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex items-center justify-between gap-4 py-3.5 transition-colors',
                          active ? 'text-brand-blue' : 'text-brand-navy hover:text-brand-blue',
                        )}
                      >
                        <span className="flex flex-col gap-0.5">
                          <span
                            className={cn(
                              'text-base tracking-[-0.01em]',
                              active ? 'font-semibold' : 'font-medium',
                            )}
                          >
                            {item.label}
                          </span>
                          {item.description ? (
                            <span className="text-muted-foreground text-xs font-normal">
                              {item.description}
                            </span>
                          ) : null}
                        </span>
                        {active ? (
                          <span
                            aria-hidden="true"
                            className="bg-brand-blue size-1.5 shrink-0 rounded-full"
                          />
                        ) : null}
                      </Link>
                    );
                  })}
                </nav>

                <div className="border-border flex flex-col gap-4 border-t pt-5">
                  <Button
                    asChild
                    size="lg"
                    className="w-full"
                    onClick={() => closeMobileMenu(false)}
                  >
                    <Link href={HEADER_CTA.href}>
                      {HEADER_CTA.label}
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      {CONTACT_CONFIG.email ? (
                        <a
                          href={`mailto:${CONTACT_CONFIG.email}`}
                          className="text-muted-foreground hover:text-brand-navy inline-flex items-center gap-1.5 transition-colors"
                        >
                          <Mail className="size-4" aria-hidden="true" />
                          <span>Email</span>
                        </a>
                      ) : null}

                      {CONTACT_CONFIG.phoneHref ? (
                        <a
                          href={CONTACT_CONFIG.phoneHref}
                          className="text-muted-foreground hover:text-brand-navy inline-flex items-center gap-1.5 transition-colors"
                        >
                          <Phone className="size-4" aria-hidden="true" />
                          <span>Call</span>
                        </a>
                      ) : null}
                    </div>

                    <div className="flex items-center gap-1.5">
                      {CONTACT_CONFIG.whatsappDigits ? (
                        <a
                          href={`https://wa.me/${CONTACT_CONFIG.whatsappDigits}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Message Obimiz on WhatsApp"
                          className="text-muted-foreground hover:bg-surface-muted hover:text-brand-navy inline-flex size-9 items-center justify-center rounded-md transition-colors"
                        >
                          <WhatsAppIcon className="size-4.5" />
                        </a>
                      ) : null}

                      {CONTACT_CONFIG.linkedinUrl ? (
                        <a
                          href={CONTACT_CONFIG.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Titus Obinna Mbanu on LinkedIn"
                          className="text-muted-foreground hover:bg-surface-muted hover:text-brand-navy inline-flex size-9 items-center justify-center rounded-md transition-colors"
                        >
                          <LinkedInIcon className="size-4.5" />
                        </a>
                      ) : null}

                      {CONTACT_CONFIG.githubUrl ? (
                        <a
                          href={CONTACT_CONFIG.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Obimiz on GitHub"
                          className="text-muted-foreground hover:bg-surface-muted hover:text-brand-navy inline-flex size-9 items-center justify-center rounded-md transition-colors"
                        >
                          <GitHubIcon className="size-4.5" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </Container>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
