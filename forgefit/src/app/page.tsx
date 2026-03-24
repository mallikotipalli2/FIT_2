'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useWorkoutStore } from '@/store/useWorkoutStore';
import { useUserStore } from '@/store/useUserStore';
import { useHydration } from '@/hooks/useHydration';
import {
  calculateStreak,
  getWeeklyActivity,
  workoutVolume,
} from '@/lib/calculations';
import { getToday } from '@/lib/dates';
import { Header } from '@/components/layout/Header';
import { StreakCounter } from '@/components/dashboard/StreakCounter';
import { TodayStatus } from '@/components/dashboard/TodayStatus';
import { WeeklyHeatmap } from '@/components/dashboard/WeeklyHeatmap';
import { VolumeCard } from '@/components/dashboard/VolumeCard';
import { APP_NAME } from '@/lib/constants';

export default function DashboardPage() {
  const hydrated = useHydration();
  const router = useRouter();
  const workouts = useWorkoutStore((s) => s.workouts);
  const activeWorkout = useWorkoutStore((s) => s.activeWorkout);
  const profile = useUserStore((s) => s.profile);

  if (!hydrated) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const today = getToday();
  const todayWorkouts = workouts.filter((w) => w.date === today);
  const streak = calculateStreak(workouts);
  const weeklyActivity = getWeeklyActivity(workouts);
  const todayVolume = todayWorkouts.reduce(
    (sum, w) => sum + workoutVolume(w),
    0,
  );
  const weeklyVolume = weeklyActivity.reduce(
    (sum, day) => sum + day.totalVolume,
    0,
  );
  const weightUnit = 'kg';

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <>
      <Header title={APP_NAME} />

      <div className="px-4 py-4 space-y-4">
        {/* Greeting */}
        <div>
          <h2 className="text-lg font-semibold text-fg-primary">
            {greeting()}
            {profile?.name ? `, ${profile.name}` : ''}
          </h2>
          <p className="text-sm text-fg-secondary">
            {todayWorkouts.length > 0
              ? "Here's your progress today"
              : 'Ready to crush it?'}
          </p>
        </div>

        {/* Streak */}
        <StreakCounter streak={streak} />

        {/* Today's workout(s) */}
        <div>
          <h3 className="text-xs font-medium text-fg-secondary uppercase tracking-wider mb-2">
            Today
          </h3>
          <TodayStatus workouts={todayWorkouts} />
        </div>

        {/* Active workout banner */}
        {activeWorkout && (
          <button
            onClick={() => router.push('/workout')}
            className="w-full bg-accent/10 border border-accent/30 rounded-2xl p-4
              flex items-center justify-between
              hover:bg-accent/15 active:scale-[0.99] transition-all"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">⚡</span>
              <div className="text-left">
                <p className="text-sm font-semibold text-accent">
                  Workout in progress
                </p>
                <p className="text-xs text-fg-secondary">
                  {activeWorkout.exercises.length} exercises added
                </p>
              </div>
            </div>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-accent"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        )}

        {/* Weekly heatmap */}
        <WeeklyHeatmap activities={weeklyActivity} />

        {/* Volume stats */}
        <div>
          <h3 className="text-xs font-medium text-fg-secondary uppercase tracking-wider mb-2">
            Volume
          </h3>
          <VolumeCard
            todayVolume={todayVolume}
            weeklyVolume={weeklyVolume}
            weightUnit={weightUnit}
          />
        </div>
      </div>

      {/* Floating Action Button */}
      {!activeWorkout && (
        <button
          onClick={() => router.push('/workout')}
          className="fixed bottom-20 right-4 z-30
            w-14 h-14 rounded-full
            bg-accent hover:bg-accent-hover
            text-white shadow-lg shadow-accent/25
            flex items-center justify-center
            active:scale-90 transition-all"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      )}
    </>
  );
}
