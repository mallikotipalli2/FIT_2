'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { WorkoutType, ExerciseTemplate } from '@/models/types';
import { EXERCISE_TEMPLATES, WORKOUT_TYPE_CONFIG } from '@/lib/constants';

interface AddExerciseModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (name: string) => void;
  workoutType: WorkoutType;
  existingNames: string[];
}

export function AddExerciseModal({
  open,
  onClose,
  onAdd,
  workoutType,
  existingNames,
}: AddExerciseModalProps) {
  const [search, setSearch] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setSearch('');
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  const suggestions = useMemo(() => {
    const lowerSearch = search.toLowerCase().trim();

    const relevant = EXERCISE_TEMPLATES.filter(
      (t) => t.category === workoutType,
    );
    const others = EXERCISE_TEMPLATES.filter(
      (t) => t.category !== workoutType,
    );
    const all = [...relevant, ...others];

    return all.filter(
      (t) =>
        !existingNames.includes(t.name) &&
        (lowerSearch === '' ||
          t.name.toLowerCase().includes(lowerSearch) ||
          t.muscleGroups.some((g) => g.includes(lowerSearch))),
    );
  }, [search, workoutType, existingNames]);

  const handleAdd = (name: string) => {
    onAdd(name);
    onClose();
  };

  const handleCustomAdd = () => {
    const name = search.trim();
    if (name) {
      handleAdd(name);
    }
  };

  const config = WORKOUT_TYPE_CONFIG[workoutType];

  return (
    <Modal open={open} onClose={onClose} title="Add Exercise">
      <div className="space-y-4 pt-2">
        <div className="relative">
          <Input
            ref={inputRef}
            placeholder="Search or type custom exercise..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleCustomAdd();
            }}
          />
        </div>

        {search.trim() &&
          !suggestions.some(
            (s) => s.name.toLowerCase() === search.toLowerCase().trim(),
          ) && (
            <Button
              variant="secondary"
              fullWidth
              onClick={handleCustomAdd}
            >
              <span className="text-accent">+</span>
              Add &ldquo;{search.trim()}&rdquo;
            </Button>
          )}

        <div className="max-h-[40vh] overflow-y-auto overscroll-contain -mx-1 px-1 space-y-1">
          {suggestions.slice(0, 20).map((template) => (
            <SuggestionRow
              key={template.name}
              template={template}
              highlight={template.category === workoutType}
              accentColor={config.color}
              onSelect={() => handleAdd(template.name)}
            />
          ))}
        </div>
      </div>
    </Modal>
  );
}

function SuggestionRow({
  template,
  highlight,
  accentColor,
  onSelect,
}: {
  template: ExerciseTemplate;
  highlight: boolean;
  accentColor: string;
  onSelect: () => void;
}) {
  const config = WORKOUT_TYPE_CONFIG[template.category];

  return (
    <button
      onClick={onSelect}
      className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left
        transition-colors active:scale-[0.98]
        ${highlight ? 'hover:bg-accent/5' : 'hover:bg-bg-elevated'}`}
    >
      <span
        className="w-2 h-2 rounded-full flex-shrink-0"
        style={{ backgroundColor: config.color }}
      />
      <div className="min-w-0">
        <p className="text-sm text-fg-primary truncate">{template.name}</p>
        <p className="text-xs text-fg-secondary truncate">
          {template.muscleGroups.join(', ')}
        </p>
      </div>
    </button>
  );
}
