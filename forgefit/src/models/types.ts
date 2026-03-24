// ─── Core Domain Types ───────────────────────────────────────────────────────

export type WorkoutType = 'push' | 'pull' | 'legs' | 'cardio' | 'custom';

export type WeightUnit = 'kg';

export type Theme = 'dark' | 'light';

// ─── Workout Models ──────────────────────────────────────────────────────────

export interface WorkoutSet {
  id: string;
  reps: number;
  weight: number;
  completed: boolean;
  rpe?: number; // Rate of Perceived Exertion (1-10) — future use
}

export interface Exercise {
  id: string;
  name: string;
  sets: WorkoutSet[];
  notes?: string;
  restSeconds?: number; // future use
}

export interface Workout {
  id: string;
  date: string; // YYYY-MM-DD
  type: WorkoutType;
  label?: string; // Custom label for 'custom' type
  exercises: Exercise[];
  startedAt: number; // unix timestamp ms
  completedAt?: number;
  notes?: string;
}

// ─── User Models ─────────────────────────────────────────────────────────────

export interface UserProfile {
  name: string;
  phone?: string;
  avatar?: string; // base64 data URL
  createdAt: number;
  settings: UserSettings;
}

export interface UserSettings {
  weightUnit: WeightUnit;
  theme: Theme;
}

// ─── Analytics / Derived ─────────────────────────────────────────────────────

export interface PersonalRecord {
  exerciseName: string;
  maxWeight: number;
  maxWeightDate: string;
  maxReps: number;
  maxRepsDate: string;
  maxVolume: number;
  maxVolumeDate: string;
}

export interface DayActivity {
  date: string; // YYYY-MM-DD
  workoutTypes: WorkoutType[];
  totalVolume: number;
  workoutCount: number;
}

export interface ExerciseHistoryEntry {
  date: string;
  sets: WorkoutSet[];
  totalVolume: number;
  bestSet: { reps: number; weight: number };
}

// ─── Exercise Templates (for suggestions, NOT hardcoded workouts) ────────────

export interface ExerciseTemplate {
  name: string;
  category: WorkoutType;
  muscleGroups: string[];
}
