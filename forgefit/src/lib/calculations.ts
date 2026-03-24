import {
  Workout,
  WorkoutSet,
  Exercise,
  PersonalRecord,
  DayActivity,
  ExerciseHistoryEntry,
} from '@/models/types';
import { formatDate, getToday } from './dates';

// ─── Volume Calculations ─────────────────────────────────────────────────────

/** Calculate volume for a single set (reps × weight) */
export function setVolume(set: WorkoutSet): number {
  if (!set.completed) return 0;
  return set.reps * set.weight;
}

/** Calculate total volume for an exercise */
export function exerciseVolume(exercise: Exercise): number {
  return exercise.sets.reduce((sum, s) => sum + setVolume(s), 0);
}

/** Calculate total volume for a workout */
export function workoutVolume(workout: Workout): number {
  return workout.exercises.reduce((sum, e) => sum + exerciseVolume(e), 0);
}

/** Calculate total completed sets in a workout */
export function completedSets(workout: Workout): number {
  return workout.exercises.reduce(
    (sum, e) => sum + e.sets.filter((s) => s.completed).length,
    0,
  );
}

/** Calculate total sets in a workout */
export function totalSets(workout: Workout): number {
  return workout.exercises.reduce((sum, e) => sum + e.sets.length, 0);
}

// ─── Streak Calculation ──────────────────────────────────────────────────────

/** Calculate current consecutive workout streak */
export function calculateStreak(workouts: Workout[]): number {
  if (workouts.length === 0) return 0;

  const uniqueDates = Array.from(
    new Set(
      workouts
        .filter((w) => w.completedAt)
        .map((w) => w.date),
    ),
  ).sort((a, b) => b.localeCompare(a)); // newest first

  if (uniqueDates.length === 0) return 0;

  let streak = 0;
  const today = new Date();
  const checkDate = new Date(today);

  // If no workout today, start checking from yesterday
  if (uniqueDates[0] !== getToday()) {
    checkDate.setDate(checkDate.getDate() - 1);
  }

  for (let i = 0; i < 365; i++) {
    const dateStr = formatDate(checkDate);
    if (uniqueDates.includes(dateStr)) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

// ─── Weekly Activity ─────────────────────────────────────────────────────────

/** Get activity data for the last 7 days */
export function getWeeklyActivity(workouts: Workout[]): DayActivity[] {
  const today = new Date();
  const days: DayActivity[] = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = formatDate(d);
    const dayWorkouts = workouts.filter((w) => w.date === dateStr && w.completedAt);

    days.push({
      date: dateStr,
      workoutTypes: dayWorkouts.map((w) => w.type),
      totalVolume: dayWorkouts.reduce((sum, w) => sum + workoutVolume(w), 0),
      workoutCount: dayWorkouts.length,
    });
  }

  return days;
}

// ─── Exercise History ────────────────────────────────────────────────────────

/** Get history entries for a specific exercise name */
export function getExerciseHistory(
  workouts: Workout[],
  exerciseName: string,
): ExerciseHistoryEntry[] {
  const entries: ExerciseHistoryEntry[] = [];

  const sorted = [...workouts]
    .filter((w) => w.completedAt)
    .sort((a, b) => a.date.localeCompare(b.date));

  for (const workout of sorted) {
    for (const exercise of workout.exercises) {
      if (exercise.name.toLowerCase() === exerciseName.toLowerCase()) {
        const completedSets = exercise.sets.filter((s) => s.completed);
        if (completedSets.length === 0) continue;

        const bestSet = completedSets.reduce(
          (best, s) => (s.weight > best.weight ? s : best),
          completedSets[0],
        );

        entries.push({
          date: workout.date,
          sets: completedSets,
          totalVolume: completedSets.reduce(
            (sum, s) => sum + s.reps * s.weight,
            0,
          ),
          bestSet: { reps: bestSet.reps, weight: bestSet.weight },
        });
      }
    }
  }

  return entries;
}

// ─── Personal Records ────────────────────────────────────────────────────────

/** Calculate personal records across all workouts */
export function calculatePersonalRecords(workouts: Workout[]): PersonalRecord[] {
  const records = new Map<string, PersonalRecord>();

  for (const workout of workouts) {
    if (!workout.completedAt) continue;

    for (const exercise of workout.exercises) {
      const name = exercise.name;
      const existing = records.get(name) || {
        exerciseName: name,
        maxWeight: 0,
        maxWeightDate: workout.date,
        maxReps: 0,
        maxRepsDate: workout.date,
        maxVolume: 0,
        maxVolumeDate: workout.date,
      };

      for (const set of exercise.sets) {
        if (!set.completed) continue;

        if (set.weight > existing.maxWeight) {
          existing.maxWeight = set.weight;
          existing.maxWeightDate = workout.date;
        }
        if (set.reps > existing.maxReps) {
          existing.maxReps = set.reps;
          existing.maxRepsDate = workout.date;
        }
      }

      const volume = exerciseVolume(exercise);
      if (volume > existing.maxVolume) {
        existing.maxVolume = volume;
        existing.maxVolumeDate = workout.date;
      }

      records.set(name, existing);
    }
  }

  return Array.from(records.values()).sort((a, b) =>
    a.exerciseName.localeCompare(b.exerciseName),
  );
}

// ─── Unique Exercise Names ───────────────────────────────────────────────────

/** Get all unique exercise names from workout history */
export function getUniqueExerciseNames(workouts: Workout[]): string[] {
  const names = new Set<string>();
  for (const workout of workouts) {
    for (const exercise of workout.exercises) {
      names.add(exercise.name);
    }
  }
  return Array.from(names).sort();
}

// ─── Volume Formatting ───────────────────────────────────────────────────────

/** Format a volume number to a human-readable string */
export function formatVolume(volume: number, unit: string = 'kg'): string {
  if (volume >= 1000) {
    return `${(volume / 1000).toFixed(1).replace(/\.0$/, '')}k ${unit}`;
  }
  return `${volume.toLocaleString()} ${unit}`;
}
