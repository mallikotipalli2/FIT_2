'use client';

import React, { useState, useMemo } from 'react';
import { useWorkoutStore } from '@/store/useWorkoutStore';
import { useUserStore } from '@/store/useUserStore';
import { useHydration } from '@/hooks/useHydration';
import {
  getUniqueExerciseNames,
  getExerciseHistory,
  calculatePersonalRecords,
} from '@/lib/calculations';
import { Header } from '@/components/layout/Header';
import { EmptyState } from '@/components/ui/EmptyState';
import { StrengthChart } from '@/components/progress/StrengthChart';
import { ExerciseHistory } from '@/components/progress/ExerciseHistory';
import { PersonalRecords } from '@/components/progress/PersonalRecords';

export default function ProgressPage() {
  const hydrated = useHydration();
  const workouts = useWorkoutStore((s) => s.workouts);
  const profile = useUserStore((s) => s.profile);
  const [selectedExercise, setSelectedExercise] = useState<string | null>(null);

  const exerciseNames = useMemo(
    () => getUniqueExerciseNames(workouts),
    [workouts],
  );

  const personalRecords = useMemo(
    () => calculatePersonalRecords(workouts),
    [workouts],
  );

  const history = useMemo(
    () =>
      selectedExercise
        ? getExerciseHistory(workouts, selectedExercise)
        : [],
    [workouts, selectedExercise],
  );

  const weightUnit = 'kg';

  if (!hydrated) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (workouts.length === 0) {
    return (
      <>
        <Header title="Progress" />
        <EmptyState
          icon="📊"
          title="No data yet"
          description="Complete your first workout to start tracking progress."
        />
      </>
    );
  }

  return (
    <>
      <Header title="Progress" />

      <div className="px-4 py-4 space-y-6">
        {/* Personal Records */}
        <section>
          <h3 className="text-xs font-medium text-zinc-400 uppercase tracking-wider mb-3">
            🏆 Personal Records
          </h3>
          <PersonalRecords records={personalRecords} weightUnit={weightUnit} />
        </section>

        {/* Exercise selector */}
        <section>
          <h3 className="text-xs font-medium text-zinc-400 uppercase tracking-wider mb-3">
            📈 Exercise Trends
          </h3>

          {/* Pills */}
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {exerciseNames.map((name) => (
              <button
                key={name}
                onClick={() =>
                  setSelectedExercise(
                    selectedExercise === name ? null : name,
                  )
                }
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium
                  transition-colors whitespace-nowrap
                  ${
                    selectedExercise === name
                      ? 'bg-accent text-white'
                      : 'bg-bg-elevated text-zinc-400 hover:text-zinc-200'
                  }`}
              >
                {name}
              </button>
            ))}
          </div>

          {/* Chart + History for selected exercise */}
          {selectedExercise && (
            <div className="space-y-4 mt-4 animate-fade-in">
              <StrengthChart entries={history} weightUnit={weightUnit} />
              <ExerciseHistory
                exerciseName={selectedExercise}
                entries={history}
                weightUnit={weightUnit}
              />
            </div>
          )}

          {!selectedExercise && (
            <p className="text-sm text-zinc-500 text-center py-6">
              Select an exercise above to view trends
            </p>
          )}
        </section>
      </div>
    </>
  );
}
