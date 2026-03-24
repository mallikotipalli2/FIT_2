'use client';

import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { ExerciseHistoryEntry } from '@/models/types';
import { Card } from '@/components/ui/Card';

interface StrengthChartProps {
  entries: ExerciseHistoryEntry[];
  weightUnit: string;
}

export function StrengthChart({ entries, weightUnit }: StrengthChartProps) {
  if (entries.length < 2) {
    return (
      <Card>
        <p className="text-sm text-fg-secondary text-center py-6">
          Need at least 2 sessions to show trends
        </p>
      </Card>
    );
  }

  const data = entries.map((e) => ({
    date: e.date.slice(5),
    weight: e.bestSet.weight,
    volume: e.totalVolume,
  }));

  return (
    <Card padding="sm">
      <p className="text-xs font-medium text-fg-secondary mb-2 px-2 uppercase tracking-wider">
        Strength Trend
      </p>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--color-border)"
            vertical={false}
          />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 10, fill: 'var(--color-fg-secondary)' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10, fill: 'var(--color-fg-secondary)' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--color-bg-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: '12px',
              fontSize: '12px',
              color: 'var(--color-fg-primary)',
            }}
            formatter={(value: number, name: string) => {
              if (name === 'weight') return [`${value} ${weightUnit}`, 'Best Weight'];
              return [`${value} ${weightUnit}`, 'Volume'];
            }}
          />
          <Line
            type="monotone"
            dataKey="weight"
            stroke="#10b981"
            strokeWidth={2}
            dot={{ r: 4, fill: '#10b981' }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
