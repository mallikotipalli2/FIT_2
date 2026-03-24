'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';

interface StreakCounterProps {
  streak: number;
}

export function StreakCounter({ streak }: StreakCounterProps) {
  const getMessage = () => {
    if (streak === 0) return 'Start your streak today!';
    if (streak < 3) return 'Building momentum...';
    if (streak < 7) return 'Keep the fire going!';
    if (streak < 14) return 'Unstoppable!';
    if (streak < 30) return 'Beast mode activated!';
    return 'Legendary consistency!';
  };

  return (
    <Card
      className={streak > 0 ? 'animate-streak-pulse' : ''}
      padding="md"
    >
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20">
          <span className="text-2xl">🔥</span>
        </div>
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-bold text-fg-primary">
              {streak}
            </span>
            <span className="text-sm text-fg-secondary">
              day{streak !== 1 ? 's' : ''}
            </span>
          </div>
          <p className="text-xs text-fg-secondary mt-0.5">{getMessage()}</p>
        </div>
      </div>
    </Card>
  );
}
