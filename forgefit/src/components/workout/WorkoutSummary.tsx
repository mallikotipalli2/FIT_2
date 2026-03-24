'use client';

import React from 'react';
import { Workout } from '@/models/types';
import { workoutVolume, completedSets, totalSets } from '@/lib/calculations';
import { formatDuration } from '@/lib/dates';
import { WORKOUT_TYPE_CONFIG } from '@/lib/constants';
import { Card } from '@/components/ui/Card';

interface WorkoutSummaryProps {
  workout: Workout;
  onClose: () => void;
}

export function WorkoutSummary({ workout, onClose }: WorkoutSummaryProps) {
  const volume = workoutVolume(workout);
  const completed = completedSets(workout);
  const total = totalSets(workout);
  const duration = workout.completedAt
    ? formatDuration(workout.completedAt - workout.startedAt)
    : '—';
  const config = WORKOUT_TYPE_CONFIG[workout.type];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-sm mx-4 animate-scale-in">
        <Card padding="lg" className="text-center space-y-6">
          {/* Emoji celebration */}
          <div className="text-5xl">💪</div>

          <div>
            <h2 className="text-xl font-bold text-fg-primary">
              Workout Complete!
            </h2>
            <p className="text-sm text-fg-secondary mt-1">
              {config.emoji} {config.label} Day
            </p>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-3 gap-3">
            <StatItem label="Volume" value={volume.toLocaleString()} unit="kg" />
            <StatItem label="Sets" value={`${completed}/${total}`} />
            <StatItem label="Duration" value={duration} />
          </div>

          <div className="text-sm text-fg-secondary">
            {workout.exercises.length} exercise
            {workout.exercises.length !== 1 ? 's' : ''}
          </div>

          <button
            onClick={onClose}
            className="w-full py-3.5 bg-accent hover:bg-accent-hover text-white
              font-medium rounded-xl transition-colors active:scale-[0.98]"
          >
            Done
          </button>
        </Card>
      </div>
    </div>
  );
}

function StatItem({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit?: string;
}) {
  return (
    <div className="bg-bg-elevated border border-border rounded-xl p-3">
      <p className="text-lg font-bold text-fg-primary">
        {value}
        {unit && <span className="text-xs text-fg-secondary ml-0.5">{unit}</span>}
      </p>
      <p className="text-[10px] uppercase tracking-wider text-fg-secondary mt-0.5">
        {label}
      </p>
    </div>
  );
}
