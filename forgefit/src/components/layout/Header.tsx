import React from 'react';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  title?: string;
  subtitle?: string;
  leftAction?: React.ReactNode;
  rightAction?: React.ReactNode;
  hideThemeToggle?: boolean;
}

export function Header({ title, subtitle, leftAction, rightAction, hideThemeToggle = false }: HeaderProps) {
  const resolvedRight = rightAction ?? (hideThemeToggle ? null : <ThemeToggle />);

  return (
    <header className="sticky top-0 z-30 bg-bg-primary/80 backdrop-blur-xl border-b border-border/70">
      <div className="flex items-center justify-between h-14 px-4 max-w-md mx-auto">
        <div className="flex items-center gap-3 min-w-0">
          {leftAction}
          <div className="min-w-0">
            {title && (
              <h1 className="text-base font-semibold text-fg-primary truncate">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="text-xs text-fg-secondary truncate">{subtitle}</p>
            )}
          </div>
        </div>
        {resolvedRight && <div className="flex-shrink-0">{resolvedRight}</div>}
      </div>
    </header>
  );
}
