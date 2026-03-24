'use client';

import React from 'react';
import { ExerciseHistoryEntry } from '@/models/types';
import { formatDisplayDate } from '@/lib/dates';
import { Card } from '@/components/ui/Card';

interface ExerciseHistoryProps {
  exerciseName: string;
  entries: ExerciseHistoryEntry[];
  weightUnit: string;
}

export function ExerciseHistory({
  exerciseName,
  entries,
  weightUnit,
}: ExerciseHistoryProps) {
  if (entries.length === 0) {
    return (
      <Card>
        <p className="text-sm text-fg-secondary text-center py-4">
          No history for {exerciseName}
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-2">
      {entries
        .slice()
        .reverse()
        .map((entry, i) => (
          <Card key={i} padding="sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-fg-secondary">
                  {formatDisplayDate(entry.date)}
                </p>
                <p className="text-sm font-medium text-fg-primary mt-0.5">
                  Best: {entry.bestSet.weight}
                  {weightUnit} × {entry.bestSet.reps}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-fg-secondary">Volume</p>
                <p className="text-sm font-medium text-fg-primary">
                  {entry.totalVolume.toLocaleString()} {weightUnit}
                </p>
              </div>
            </div>

            <div className="flex gap-1.5 mt-2 flex-wrap">
              {entry.sets.map((set, j) => (
                <span
                  key={j}
                  className="text-[10px] px-2 py-0.5 rounded-md bg-bg-elevated text-fg-secondary"
                >
                  {set.weight}{weightUnit}×{set.reps}
                </span>
              ))}
            </div>
          </Card>
        ))}
    </div>
  );
}
