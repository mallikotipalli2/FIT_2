'use client';

import { useState, useEffect } from 'react';

/**
 * Prevents Zustand hydration mismatch in Next.js SSR.
 * Wrap store selectors that need client-only rendering.
 */
export function useHydration() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated;
}
