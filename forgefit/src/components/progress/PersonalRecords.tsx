'use client';

import React from 'react';
import { PersonalRecord } from '@/models/types';
import { formatDisplayDate } from '@/lib/dates';
import { Card } from '@/components/ui/Card';

interface PersonalRecordsProps {
  records: PersonalRecord[];
  weightUnit: string;
}

export function PersonalRecords({ records, weightUnit }: PersonalRecordsProps) {
  if (records.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2">
      {records.map((record) => (
        <Card key={record.exerciseName} padding="sm">
          <p className="text-sm font-semibold text-fg-primary mb-2">
            {record.exerciseName}
          </p>
          <div className="grid grid-cols-3 gap-2">
            <PRBadge
              label="Max Weight"
              value={`${record.maxWeight} ${weightUnit}`}
              date={record.maxWeightDate}
            />
            <PRBadge
              label="Max Reps"
              value={`${record.maxReps}`}
              date={record.maxRepsDate}
            />
            <PRBadge
              label="Max Volume"
              value={`${record.maxVolume.toLocaleString()}`}
              date={record.maxVolumeDate}
            />
          </div>
        </Card>
      ))}
    </div>
  );
}

function PRBadge({
  label,
  value,
  date,
}: {
  label: string;
  value: string;
  date: string;
}) {
  return (
    <div className="bg-bg-elevated border border-border rounded-lg p-2 text-center">
      <p className="text-[10px] text-fg-secondary uppercase tracking-wider">
        {label}
      </p>
      <p className="text-sm font-bold text-amber-500 mt-0.5">{value}</p>
      <p className="text-[9px] text-fg-muted mt-0.5">
        {formatDisplayDate(date)}
      </p>
    </div>
  );
}
