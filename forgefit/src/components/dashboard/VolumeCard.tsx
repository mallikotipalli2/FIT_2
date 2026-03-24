'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { formatVolume } from '@/lib/calculations';

interface VolumeCardProps {
  weeklyVolume: number;
  todayVolume: number;
  weightUnit: string;
}

export function VolumeCard({
  weeklyVolume,
  todayVolume,
  weightUnit,
}: VolumeCardProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Card padding="md">
        <p className="text-[10px] uppercase tracking-wider text-fg-secondary font-medium">
          Today
        </p>
        <p className="text-xl font-bold text-fg-primary mt-1">
          {formatVolume(todayVolume, weightUnit)}
        </p>
      </Card>
      <Card padding="md">
        <p className="text-[10px] uppercase tracking-wider text-fg-secondary font-medium">
          This Week
        </p>
        <p className="text-xl font-bold text-fg-primary mt-1">
          {formatVolume(weeklyVolume, weightUnit)}
        </p>
      </Card>
    </div>
  );
}
