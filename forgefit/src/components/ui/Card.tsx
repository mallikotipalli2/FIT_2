import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  padding?: 'sm' | 'md' | 'lg';
}

const paddingClasses = {
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-5',
};

export function Card({
  children,
  className = '',
  onClick,
  padding = 'md',
}: CardProps) {
  const Component = onClick ? 'button' : 'div';
  return (
    <Component
      className={`
        bg-bg-surface rounded-2xl border border-border shadow-card
        ${onClick ? 'cursor-pointer hover:bg-bg-elevated active:scale-[0.99] transition-all w-full text-left' : ''}
        ${paddingClasses[padding]}
        ${className}
      `.trim()}
      onClick={onClick}
    >
      {children}
    </Component>
  );
}
