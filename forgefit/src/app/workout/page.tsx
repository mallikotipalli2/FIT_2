'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useWorkoutStore } from '@/store/useWorkoutStore';
import { useUserStore } from '@/store/useUserStore';
import { useHydration } from '@/hooks/useHydration';
import { workoutVolume, completedSets, totalSets } from '@/lib/calculations';
import { WORKOUT_TYPE_CONFIG } from '@/lib/constants';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { WorkoutTypeSelector } from '@/components/workout/WorkoutTypeSelector';
import { ExerciseCard } from '@/components/workout/ExerciseCard';
import { AddExerciseModal } from '@/components/workout/AddExerciseModal';
import { WorkoutSummary } from '@/components/workout/WorkoutSummary';
import { WorkoutType } from '@/models/types';

type Phase = 'select' | 'logging' | 'summary';

export default function WorkoutPage() {
  const hydrated = useHydration();
  const router = useRouter();

  const activeWorkout = useWorkoutStore((s) => s.activeWorkout);
  const startWorkout = useWorkoutStore((s) => s.startWorkout);
  const addExercise = useWorkoutStore((s) => s.addExercise);
  const removeExercise = useWorkoutStore((s) => s.removeExercise);
  const addSet = useWorkoutStore((s) => s.addSet);
  const updateSet = useWorkoutStore((s) => s.updateSet);
  const toggleSetComplete = useWorkoutStore((s) => s.toggleSetComplete);
  const removeSet = useWorkoutStore((s) => s.removeSet);
  const completeWorkout = useWorkoutStore((s) => s.completeWorkout);
  const discardWorkout = useWorkoutStore((s) => s.discardWorkout);
  const workouts = useWorkoutStore((s) => s.workouts);
  const profile = useUserStore((s) => s.profile);

  const [showAddExercise, setShowAddExercise] = useState(false);
  const [completedWorkoutData, setCompletedWorkoutData] = useState<typeof activeWorkout>(null);
  const [showDiscard, setShowDiscard] = useState(false);

  if (!hydrated) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const phase: Phase = completedWorkoutData
    ? 'summary'
    : activeWorkout
      ? 'logging'
      : 'select';

  const weightUnit = 'kg';

  // ─── Phase: Select workout type ──────────────────────────────────────────
  if (phase === 'select') {
    return (
      <>
        <Header title="Start Workout" />
        <div className="px-4 py-6 space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-zinc-100 mb-1">
              What are you training?
            </h2>
            <p className="text-sm text-zinc-500">
              Pick a type or choose Custom for a freestyle session.
            </p>
          </div>
          <WorkoutTypeSelector
            onSelect={(type: WorkoutType) => startWorkout(type)}
          />
        </div>
      </>
    );
  }

  // ─── Phase: Summary ──────────────────────────────────────────────────────
  if (phase === 'summary' && completedWorkoutData) {
    return (
      <WorkoutSummary
        workout={completedWorkoutData}
        onClose={() => {
          setCompletedWorkoutData(null);
          router.push('/');
        }}
      />
    );
  }

  // ─── Phase: Active logging ───────────────────────────────────────────────
  if (!activeWorkout) return null;

  const config = WORKOUT_TYPE_CONFIG[activeWorkout.type];
  const volume = workoutVolume(activeWorkout);
  const completed = completedSets(activeWorkout);
  const total = totalSets(activeWorkout);
  const existingNames = activeWorkout.exercises.map((e) => e.name);

  const handleComplete = () => {
    const snapshot = { ...activeWorkout, completedAt: Date.now() };
    completeWorkout();
    setCompletedWorkoutData(snapshot);
  };

  const handleDiscard = () => {
    discardWorkout();
    setShowDiscard(false);
    router.push('/');
  };

  return (
    <>
      <Header
        title={`${config.emoji} ${activeWorkout.label || config.label} Day`}
        subtitle={
          total > 0
            ? `${completed}/${total} sets · ${volume.toLocaleString()} ${weightUnit}`
            : 'Add exercises to get started'
        }
        leftAction={
          <button
            onClick={() => setShowDiscard(true)}
            className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-zinc-200"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
        }
        rightAction={
          <Button
            size="sm"
            onClick={handleComplete}
            disabled={activeWorkout.exercises.length === 0}
          >
            Done
          </Button>
        }
      />

      <div className="px-4 py-4 space-y-4">
        {/* Exercise cards */}
        {activeWorkout.exercises.length === 0 ? (
          <EmptyState
            icon="🏋️"
            title="No exercises yet"
            description="Add your first exercise to start logging sets."
            action={
              <Button onClick={() => setShowAddExercise(true)}>
                + Add Exercise
              </Button>
            }
          />
        ) : (
          <>
            {activeWorkout.exercises.map((exercise) => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
                weightUnit={weightUnit}
                onAddSet={() => addSet(exercise.id)}
                onUpdateSet={(setId, data) =>
                  updateSet(exercise.id, setId, data)
                }
                onToggleSet={(setId) =>
                  toggleSetComplete(exercise.id, setId)
                }
                onRemoveSet={(setId) => removeSet(exercise.id, setId)}
                onRemoveExercise={() => removeExercise(exercise.id)}
              />
            ))}

            {/* Add exercise button */}
            <button
              onClick={() => setShowAddExercise(true)}
              className="w-full py-4 border-2 border-dashed border-zinc-800 rounded-2xl
                text-sm font-medium text-zinc-500 hover:text-accent hover:border-accent/30
                transition-colors active:scale-[0.99]"
            >
              + Add Exercise
            </button>
          </>
        )}
      </div>

      {/* Add exercise modal */}
      <AddExerciseModal
        open={showAddExercise}
        onClose={() => setShowAddExercise(false)}
        onAdd={(name) => addExercise(name)}
        workoutType={activeWorkout.type}
        existingNames={existingNames}
      />

      {/* Discard confirmation */}
      {showDiscard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-xs mx-4 bg-bg-surface border border-zinc-800 rounded-2xl p-5 space-y-4 animate-scale-in">
            <h3 className="text-base font-semibold text-zinc-100">
              Discard workout?
            </h3>
            <p className="text-sm text-zinc-400">
              Your progress for this session will be lost.
            </p>
            <div className="flex gap-3">
              <Button
                variant="secondary"
                fullWidth
                onClick={() => setShowDiscard(false)}
              >
                Cancel
              </Button>
              <Button variant="danger" fullWidth onClick={handleDiscard}>
                Discard
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
