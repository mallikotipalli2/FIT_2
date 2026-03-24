import React, { forwardRef } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, className = '', ...props },
  ref,
) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm text-fg-secondary font-medium">{label}</label>
      )}
      <input
        ref={ref}
        className={`
          w-full bg-bg-elevated border border-border rounded-xl
          px-4 py-3 text-fg-primary text-sm
          placeholder:text-fg-muted
          focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent
          transition-all
          ${error ? 'border-red-500 focus:ring-red-500/50' : ''}
          ${className}
        `.trim()}
        {...props}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
});

interface NumericInputProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  unit?: string;
  className?: string;
}

export function NumericInput({
  value,
  onChange,
  min = 0,
  max = 9999,
  step = 1,
  label,
  unit,
  className = '',
}: NumericInputProps) {
  return (
    <div className={`flex flex-col items-center gap-0.5 ${className}`}>
      {label && (
        <span className="text-[10px] uppercase tracking-wider text-fg-muted font-medium">
          {label}
        </span>
      )}
      <input
        type="number"
        inputMode="decimal"
        value={value || ''}
        onChange={(e) => {
          const v = parseFloat(e.target.value);
          if (!isNaN(v) && v >= min && v <= max) onChange(v);
          if (e.target.value === '') onChange(0);
        }}
        step={step}
        min={min}
        max={max}
        className="w-16 bg-bg-elevated border border-border rounded-lg
          px-2 py-2 text-center text-fg-primary text-sm font-medium
          focus:outline-none focus:ring-2 focus:ring-accent/50
          [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none
          [&::-webkit-inner-spin-button]:appearance-none"
      />
      {unit && (
        <span className="text-[10px] text-fg-muted">{unit}</span>
      )}
    </div>
  );
}
