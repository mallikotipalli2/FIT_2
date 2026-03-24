'use client';

import React from 'react';
import { BottomNav } from './BottomNav';
import { useServiceWorker } from '@/hooks/useServiceWorker';

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  useServiceWorker();

  return (
    <div className="min-h-screen bg-bg-primary text-fg-primary">
      <main className="max-w-md mx-auto pb-20">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
