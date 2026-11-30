import type { ReactNode } from 'react';
import { MotionProvider, PageTransition } from '@/components/shared';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';

export interface SiteShellProps {
  children: ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="focus:bg-brand-blue sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white focus:shadow-md"
        >
          Skip to main content
        </a>

        <SiteHeader />

        <main id="main-content" className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>

        <SiteFooter />
      </div>
    </MotionProvider>
  );
}
