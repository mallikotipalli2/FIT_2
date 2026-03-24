import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  color?: string;
  className?: string;
}

export function Badge({ children, color, className = '' }: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center gap-1 px-2.5 py-1 rounded-full
        text-xs font-medium
        ${className}
      `.trim()}
      style={
        color
          ? {
              backgroundColor: `${color}15`,
              color: color,
            }
          : undefined
      }
    >
      {children}
    </span>
  );
}
