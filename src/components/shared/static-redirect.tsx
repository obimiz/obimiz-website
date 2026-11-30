'use client';

import { useEffect } from 'react';

export interface StaticRedirectProps {
  to: string;
}

export function StaticRedirect({ to }: StaticRedirectProps) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);

  return null;
}
