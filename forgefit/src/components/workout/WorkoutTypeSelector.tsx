'use client';

import React from 'react';
import { WorkoutType } from '@/models/types';
import { WORKOUT_TYPES, WORKOUT_TYPE_CONFIG } from '@/lib/constants';

interface WorkoutTypeSelectorProps {
  onSelect: (type: WorkoutType) => void;
}

export function WorkoutTypeSelector({ onSelect }: WorkoutTypeSelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {WORKOUT_TYPES.map((type) => {
        const config = WORKOUT_TYPE_CONFIG[type];
        return (
          <button
            key={type}
            onClick={() => onSelect(type)}
            className="flex flex-col items-center justify-center gap-2
              bg-bg-surface border border-border rounded-2xl
              p-5 min-h-[100px]
              hover:border-bg-overlay active:scale-[0.97]
              transition-all shadow-card"
            style={{
              boxShadow: `0 0 0 0 ${config.color}`,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = `0 0 20px ${config.color}20`;
              (e.currentTarget as HTMLElement).style.borderColor = config.color + '40';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 0 transparent';
              (e.currentTarget as HTMLElement).style.borderColor = '';
            }}
          >
            <span className="text-2xl">{config.emoji}</span>
            <span className="text-sm font-medium text-fg-primary">
              {config.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
