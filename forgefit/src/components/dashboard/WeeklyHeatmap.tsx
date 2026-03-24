'use client';

import React from 'react';
import { DayActivity } from '@/models/types';
import { getDayAbbrev } from '@/lib/dates';
import { WORKOUT_TYPE_CONFIG } from '@/lib/constants';
import { Card } from '@/components/ui/Card';

interface WeeklyHeatmapProps {
  activities: DayActivity[];
}

export function WeeklyHeatmap({ activities }: WeeklyHeatmapProps) {
  return (
    <Card>
      <p className="text-xs font-medium text-fg-secondary mb-3 uppercase tracking-wider">
        This Week
      </p>
      <div className="grid grid-cols-7 gap-2">
        {activities.map((day) => {
          const hasWorkout = day.workoutCount > 0;
          const primaryType = day.workoutTypes[0];
          const color = primaryType
            ? WORKOUT_TYPE_CONFIG[primaryType].color
            : undefined;

          return (
            <div key={day.date} className="flex flex-col items-center gap-1.5">
              <span className="text-[10px] text-fg-secondary font-medium">
                {getDayAbbrev(day.date)}
              </span>
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-medium
                  transition-colors
                  ${hasWorkout ? 'text-white' : 'bg-bg-elevated text-fg-muted'}`}
                style={
                  hasWorkout && color
                    ? { backgroundColor: color + '30', color: color }
                    : undefined
                }
              >
                {hasWorkout ? '✓' : '·'}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
