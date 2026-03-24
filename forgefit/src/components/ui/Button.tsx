import React from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-accent text-white hover:bg-accent-hover shadow-sm active:scale-[0.98] transition-all',
  secondary:
    'bg-bg-elevated text-fg-primary border border-border hover:bg-bg-overlay active:scale-[0.98] transition-all',
  ghost:
    'bg-transparent text-fg-secondary hover:text-fg-primary hover:bg-bg-elevated transition-colors',
  danger:
    'bg-red-500/12 text-red-500 border border-red-500/30 hover:bg-red-500/18 active:scale-[0.98] transition-all',
};

const sizeClasses: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm rounded-lg',
  md: 'px-4 py-2.5 text-sm rounded-xl',
  lg: 'px-6 py-3.5 text-base rounded-xl',
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        font-medium inline-flex items-center justify-center gap-2
        min-h-[48px] select-none
        disabled:opacity-45 disabled:pointer-events-none
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
