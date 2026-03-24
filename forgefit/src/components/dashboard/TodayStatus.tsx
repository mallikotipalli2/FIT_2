'use client';

import React from 'react';
import { Workout } from '@/models/types';
import { workoutVolume, completedSets, totalSets } from '@/lib/calculations';
import { formatDuration } from '@/lib/dates';
import { WORKOUT_TYPE_CONFIG } from '@/lib/constants';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

interface TodayStatusProps {
  workouts: Workout[];
}

export function TodayStatus({ workouts }: TodayStatusProps) {
  if (workouts.length === 0) {
    return (
      <Card className="border-dashed border-border">
        <div className="text-center py-4">
          <p className="text-fg-secondary text-sm">No workout today yet</p>
          <p className="text-fg-muted text-xs mt-1">
            Tap + to start your session
          </p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {workouts.map((workout) => {
        const config = WORKOUT_TYPE_CONFIG[workout.type];
        const volume = workoutVolume(workout);
        const completed = completedSets(workout);
        const total = totalSets(workout);
        const duration =
          workout.completedAt
            ? formatDuration(workout.completedAt - workout.startedAt)
            : 'In progress';

        return (
          <Card key={workout.id}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                  style={{ backgroundColor: config.color + '15' }}
                >
                  {config.emoji}
                </div>
                <div>
                  <p className="text-sm font-semibold text-fg-primary">
                    {workout.label || config.label} Day
                  </p>
                  <p className="text-xs text-fg-secondary">
                    {workout.exercises.length} exercises · {duration}
                  </p>
                </div>
              </div>
              <Badge color={config.color}>
                {completed}/{total}
              </Badge>
            </div>

            {volume > 0 && (
              <div className="mt-3 pt-3 border-t border-border/70">
                <p className="text-xs text-fg-secondary">
                  Total Volume:{' '}
                  <span className="text-fg-primary font-medium">
                    {volume.toLocaleString()} kg
                  </span>
                </p>
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}
