'use client';

import React from 'react';
import { WorkoutSet } from '@/models/types';
import { NumericInput } from '@/components/ui/Input';

interface SetRowProps {
  set: WorkoutSet;
  index: number;
  weightUnit: string;
  onUpdate: (data: Partial<Pick<WorkoutSet, 'reps' | 'weight'>>) => void;
  onToggle: () => void;
  onRemove: () => void;
}

export function SetRow({
  set,
  index,
  weightUnit,
  onUpdate,
  onToggle,
  onRemove,
}: SetRowProps) {
  return (
    <div
      className={`flex items-center gap-2 py-2 px-1 rounded-xl transition-colors
        ${set.completed ? 'bg-accent/5' : ''}`}
    >
      {/* Set number */}
      <span className="w-7 text-center text-xs font-medium text-fg-secondary">
        {index + 1}
      </span>

      {/* Weight input */}
      <NumericInput
        value={set.weight}
        onChange={(v) => onUpdate({ weight: v })}
        label={weightUnit}
        step={2.5}
        max={999}
      />

      {/* Reps input */}
      <NumericInput
        value={set.reps}
        onChange={(v) => onUpdate({ reps: v })}
        label="reps"
        max={999}
      />

      {/* Complete toggle */}
      <button
        onClick={onToggle}
        className={`min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center
          transition-all active:scale-90
          ${
            set.completed
              ? 'bg-accent text-white'
              : 'bg-bg-elevated text-fg-secondary hover:text-fg-primary'
          }`}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </button>

      {/* Remove */}
      <button
        onClick={onRemove}
        className="min-w-[32px] min-h-[32px] flex items-center justify-center
          text-fg-secondary hover:text-red-500 transition-colors"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}
