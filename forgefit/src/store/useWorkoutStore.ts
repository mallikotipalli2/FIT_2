import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import {
  Workout,
  WorkoutType,
  Exercise,
  WorkoutSet,
} from '@/models/types';
import { uid } from '@/lib/id';
import { getToday } from '@/lib/dates';
import {
  DEFAULT_SETS_COUNT,
  DEFAULT_REPS,
  DEFAULT_WEIGHT,
  STORAGE_KEYS,
} from '@/lib/constants';

// ─── Store Types ─────────────────────────────────────────────────────────────

interface WorkoutState {
  workouts: Workout[];
  activeWorkout: Workout | null;

  // Actions — Active workout
  startWorkout: (type: WorkoutType, label?: string) => void;
  addExercise: (name: string) => void;
  removeExercise: (exerciseId: string) => void;
  addSet: (exerciseId: string) => void;
  updateSet: (
    exerciseId: string,
    setId: string,
    data: Partial<Pick<WorkoutSet, 'reps' | 'weight'>>,
  ) => void;
  toggleSetComplete: (exerciseId: string, setId: string) => void;
  removeSet: (exerciseId: string, setId: string) => void;
  completeWorkout: () => void;
  discardWorkout: () => void;

  // Actions — History
  deleteWorkout: (workoutId: string) => void;

  // Selectors
  getTodayWorkouts: () => Workout[];
}

// ─── Store Implementation ────────────────────────────────────────────────────

export const useWorkoutStore = create<WorkoutState>()(
  persist(
    (set, get) => ({
      workouts: [],
      activeWorkout: null,

      startWorkout: (type, label) => {
        const workout: Workout = {
          id: uid(),
          date: getToday(),
          type,
          label: label || undefined,
          exercises: [],
          startedAt: Date.now(),
        };
        set({ activeWorkout: workout });
      },

      addExercise: (name) => {
        const { activeWorkout } = get();
        if (!activeWorkout) return;

        const exercise: Exercise = {
          id: uid(),
          name,
          sets: Array.from({ length: DEFAULT_SETS_COUNT }, () => ({
            id: uid(),
            reps: DEFAULT_REPS,
            weight: DEFAULT_WEIGHT,
            completed: false,
          })),
        };

        set({
          activeWorkout: {
            ...activeWorkout,
            exercises: [...activeWorkout.exercises, exercise],
          },
        });
      },

      removeExercise: (exerciseId) => {
        const { activeWorkout } = get();
        if (!activeWorkout) return;

        set({
          activeWorkout: {
            ...activeWorkout,
            exercises: activeWorkout.exercises.filter(
              (e) => e.id !== exerciseId,
            ),
          },
        });
      },

      addSet: (exerciseId) => {
        const { activeWorkout } = get();
        if (!activeWorkout) return;

        const exercises = activeWorkout.exercises.map((e) => {
          if (e.id !== exerciseId) return e;
          const lastSet = e.sets[e.sets.length - 1];
          return {
            ...e,
            sets: [
              ...e.sets,
              {
                id: uid(),
                reps: lastSet?.reps ?? DEFAULT_REPS,
                weight: lastSet?.weight ?? DEFAULT_WEIGHT,
                completed: false,
              },
            ],
          };
        });

        set({ activeWorkout: { ...activeWorkout, exercises } });
      },

      updateSet: (exerciseId, setId, data) => {
        const { activeWorkout } = get();
        if (!activeWorkout) return;

        const exercises = activeWorkout.exercises.map((e) => {
          if (e.id !== exerciseId) return e;
          return {
            ...e,
            sets: e.sets.map((s) =>
              s.id === setId ? { ...s, ...data } : s,
            ),
          };
        });

        set({ activeWorkout: { ...activeWorkout, exercises } });
      },

      toggleSetComplete: (exerciseId, setId) => {
        const { activeWorkout } = get();
        if (!activeWorkout) return;

        const exercises = activeWorkout.exercises.map((e) => {
          if (e.id !== exerciseId) return e;
          return {
            ...e,
            sets: e.sets.map((s) =>
              s.id === setId ? { ...s, completed: !s.completed } : s,
            ),
          };
        });

        set({ activeWorkout: { ...activeWorkout, exercises } });
      },

      removeSet: (exerciseId, setId) => {
        const { activeWorkout } = get();
        if (!activeWorkout) return;

        const exercises = activeWorkout.exercises.map((e) => {
          if (e.id !== exerciseId) return e;
          return {
            ...e,
            sets: e.sets.filter((s) => s.id !== setId),
          };
        });

        set({ activeWorkout: { ...activeWorkout, exercises } });
      },

      completeWorkout: () => {
        const { activeWorkout, workouts } = get();
        if (!activeWorkout) return;

        const completed: Workout = {
          ...activeWorkout,
          completedAt: Date.now(),
        };

        set({
          workouts: [completed, ...workouts],
          activeWorkout: null,
        });
      },

      discardWorkout: () => {
        set({ activeWorkout: null });
      },

      deleteWorkout: (workoutId) => {
        const { workouts } = get();
        set({ workouts: workouts.filter((w) => w.id !== workoutId) });
      },

      getTodayWorkouts: () => {
        const { workouts } = get();
        const today = getToday();
        return workouts.filter((w) => w.date === today);
      },
    }),
    {
      name: STORAGE_KEYS.WORKOUTS,
      storage: createJSONStorage(() => {
        if (typeof window !== 'undefined') return localStorage;
        return {
          getItem: () => null,
          setItem: () => {},
          removeItem: () => {},
        };
      }),
    },
  ),
);
