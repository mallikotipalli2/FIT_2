'use client';

import React from 'react';
import { Exercise } from '@/models/types';
import { SetRow } from './SetRow';
import { exerciseVolume } from '@/lib/calculations';

interface ExerciseCardProps {
  exercise: Exercise;
  weightUnit: string;
  onAddSet: () => void;
  onUpdateSet: (
    setId: string,
    data: Partial<{ reps: number; weight: number }>,
  ) => void;
  onToggleSet: (setId: string) => void;
  onRemoveSet: (setId: string) => void;
  onRemoveExercise: () => void;
}

export function ExerciseCard({
  exercise,
  weightUnit,
  onAddSet,
  onUpdateSet,
  onToggleSet,
  onRemoveSet,
  onRemoveExercise,
}: ExerciseCardProps) {
  const volume = exerciseVolume(exercise);
  const completedCount = exercise.sets.filter((s) => s.completed).length;

  return (
    <div className="bg-bg-surface rounded-2xl border border-border overflow-hidden animate-fade-in shadow-card">
      {/* Exercise header */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-fg-primary truncate">
            {exercise.name}
          </h3>
          <p className="text-xs text-fg-secondary">
            {completedCount}/{exercise.sets.length} sets
            {volume > 0 && ` · ${volume.toLocaleString()} ${weightUnit}`}
          </p>
        </div>
        <button
          onClick={onRemoveExercise}
          className="min-w-[36px] min-h-[36px] flex items-center justify-center
            rounded-lg text-fg-secondary hover:text-red-500 hover:bg-red-500/10
            transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
        </button>
      </div>

      {/* Sets */}
      <div className="px-3 pb-2">
        {exercise.sets.map((set, i) => (
          <SetRow
            key={set.id}
            set={set}
            index={i}
            weightUnit={weightUnit}
            onUpdate={(data) => onUpdateSet(set.id, data)}
            onToggle={() => onToggleSet(set.id)}
            onRemove={() => onRemoveSet(set.id)}
          />
        ))}
      </div>

      {/* Add set button */}
      <button
        onClick={onAddSet}
        className="w-full py-2.5 text-xs font-medium text-fg-secondary hover:text-accent
          hover:bg-accent/5 transition-colors border-t border-border"
      >
        + Add Set
      </button>
    </div>
  );
}
