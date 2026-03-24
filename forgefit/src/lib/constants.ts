import { ExerciseTemplate, UserSettings, WorkoutType } from '@/models/types';

// ─── Workout Type Metadata ───────────────────────────────────────────────────

export const WORKOUT_TYPE_CONFIG: Record<
  WorkoutType,
  { label: string; color: string; emoji: string; bgClass: string; textClass: string }
> = {
  push: {
    label: 'Push',
    color: '#ef4444',
    emoji: '🔴',
    bgClass: 'bg-workout-push',
    textClass: 'text-workout-push',
  },
  pull: {
    label: 'Pull',
    color: '#10b981',
    emoji: '🟢',
    bgClass: 'bg-workout-pull',
    textClass: 'text-workout-pull',
  },
  legs: {
    label: 'Legs',
    color: '#f59e0b',
    emoji: '🟡',
    bgClass: 'bg-workout-legs',
    textClass: 'text-workout-legs',
  },
  cardio: {
    label: 'Cardio',
    color: '#3b82f6',
    emoji: '🔵',
    bgClass: 'bg-workout-cardio',
    textClass: 'text-workout-cardio',
  },
  custom: {
    label: 'Custom',
    color: '#a855f7',
    emoji: '🟣',
    bgClass: 'bg-workout-custom',
    textClass: 'text-workout-custom',
  },
};

export const WORKOUT_TYPES: WorkoutType[] = ['push', 'pull', 'legs', 'cardio', 'custom'];

// ─── Exercise Suggestions (user can always add custom) ───────────────────────

export const EXERCISE_TEMPLATES: ExerciseTemplate[] = [
  // Push
  { name: 'Bench Press', category: 'push', muscleGroups: ['chest', 'triceps'] },
  { name: 'Incline Dumbbell Press', category: 'push', muscleGroups: ['upper chest', 'shoulders'] },
  { name: 'Overhead Press', category: 'push', muscleGroups: ['shoulders', 'triceps'] },
  { name: 'Dumbbell Shoulder Press', category: 'push', muscleGroups: ['shoulders'] },
  { name: 'Chest Flyes', category: 'push', muscleGroups: ['chest'] },
  { name: 'Tricep Pushdown', category: 'push', muscleGroups: ['triceps'] },
  { name: 'Lateral Raises', category: 'push', muscleGroups: ['shoulders'] },
  { name: 'Dips', category: 'push', muscleGroups: ['chest', 'triceps'] },
  { name: 'Close Grip Bench Press', category: 'push', muscleGroups: ['triceps', 'chest'] },
  { name: 'Cable Crossover', category: 'push', muscleGroups: ['chest'] },

  // Pull
  { name: 'Deadlift', category: 'pull', muscleGroups: ['back', 'hamstrings'] },
  { name: 'Barbell Row', category: 'pull', muscleGroups: ['back', 'biceps'] },
  { name: 'Pull Ups', category: 'pull', muscleGroups: ['back', 'biceps'] },
  { name: 'Lat Pulldown', category: 'pull', muscleGroups: ['back'] },
  { name: 'Seated Cable Row', category: 'pull', muscleGroups: ['back'] },
  { name: 'Face Pulls', category: 'pull', muscleGroups: ['rear delts', 'traps'] },
  { name: 'Barbell Curl', category: 'pull', muscleGroups: ['biceps'] },
  { name: 'Hammer Curl', category: 'pull', muscleGroups: ['biceps', 'forearms'] },
  { name: 'Dumbbell Row', category: 'pull', muscleGroups: ['back'] },
  { name: 'T-Bar Row', category: 'pull', muscleGroups: ['back'] },

  // Legs
  { name: 'Squat', category: 'legs', muscleGroups: ['quads', 'glutes'] },
  { name: 'Romanian Deadlift', category: 'legs', muscleGroups: ['hamstrings', 'glutes'] },
  { name: 'Leg Press', category: 'legs', muscleGroups: ['quads', 'glutes'] },
  { name: 'Bulgarian Split Squat', category: 'legs', muscleGroups: ['quads', 'glutes'] },
  { name: 'Leg Curl', category: 'legs', muscleGroups: ['hamstrings'] },
  { name: 'Leg Extension', category: 'legs', muscleGroups: ['quads'] },
  { name: 'Calf Raises', category: 'legs', muscleGroups: ['calves'] },
  { name: 'Hip Thrust', category: 'legs', muscleGroups: ['glutes'] },
  { name: 'Lunges', category: 'legs', muscleGroups: ['quads', 'glutes'] },
  { name: 'Front Squat', category: 'legs', muscleGroups: ['quads'] },

  // Cardio
  { name: 'Running', category: 'cardio', muscleGroups: ['full body'] },
  { name: 'Cycling', category: 'cardio', muscleGroups: ['legs'] },
  { name: 'Rowing Machine', category: 'cardio', muscleGroups: ['full body'] },
  { name: 'Jump Rope', category: 'cardio', muscleGroups: ['full body'] },
  { name: 'Stair Climber', category: 'cardio', muscleGroups: ['legs'] },
  { name: 'Swimming', category: 'cardio', muscleGroups: ['full body'] },
  { name: 'HIIT Circuit', category: 'cardio', muscleGroups: ['full body'] },
  { name: 'Walking', category: 'cardio', muscleGroups: ['legs'] },
];

// ─── Defaults ────────────────────────────────────────────────────────────────

export const DEFAULT_USER_SETTINGS: UserSettings = {
  weightUnit: 'kg',
  theme: 'dark',
};

export const DEFAULT_SETS_COUNT = 3;
export const DEFAULT_REPS = 10;
export const DEFAULT_WEIGHT = 0;

// ─── App Constants ───────────────────────────────────────────────────────────

export const APP_NAME = 'ForgeFit';
export const APP_DESCRIPTION = 'Your daily workout tracker — zero friction, maximum gains.';
export const STORAGE_KEYS = {
  WORKOUTS: 'forgefit-workouts',
  USER: 'forgefit-user',
  ACTIVE_WORKOUT: 'forgefit-active-workout',
} as const;
