import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'dark' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] cursor-pointer';

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-1.5 gap-1.5',
    md: 'text-sm px-4.5 py-2.5 gap-2',
    lg: 'text-base px-6 py-3.5 gap-2.5 font-bold shadow-sm',
  };

  const variantStyles = {
    primary:
      'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] hover:opacity-90 focus:ring-[var(--color-focus-ring)] shadow-xs',
    secondary:
      'bg-[var(--color-secondary)] text-[var(--color-text-on-secondary)] hover:opacity-90 focus:ring-[var(--color-secondary)] shadow-xs',
    dark:
      'bg-[var(--color-accent)] text-[var(--color-text-on-accent)] hover:opacity-90 focus:ring-[var(--color-accent)] shadow-xs',
    outline:
      'border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-elevated)] text-[var(--color-text)] focus:ring-[var(--color-focus-ring)]',
    ghost:
      'text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface)] focus:ring-[var(--color-focus-ring)]',
    danger:
      'bg-[var(--color-negative)] text-white hover:opacity-90 focus:ring-rose-500 shadow-xs',
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  );
}
