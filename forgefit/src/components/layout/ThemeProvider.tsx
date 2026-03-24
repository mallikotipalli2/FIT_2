'use client';

import { useEffect, useRef } from 'react';
import { useUserStore } from '@/store/useUserStore';
import { useHydration } from '@/hooks/useHydration';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const hydrated = useHydration();
  const profile = useUserStore((s) => s.profile);
  const prevThemeRef = useRef<string | null>(null);

  useEffect(() => {
    if (!hydrated) return;

    const root = document.documentElement;
    const nextTheme = profile?.settings.theme ?? 'dark';
    const isInitial = prevThemeRef.current === null;
    const changed = prevThemeRef.current !== null && prevThemeRef.current !== nextTheme;
    prevThemeRef.current = nextTheme;

    if (changed) {
      root.classList.add('theme-transition');
    }

    if (nextTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    if (changed) {
      const id = window.setTimeout(() => {
        root.classList.remove('theme-transition');
      }, 220);
      return () => window.clearTimeout(id);
    }
  }, [profile?.settings.theme, hydrated]);

  return <>{children}</>;
}

