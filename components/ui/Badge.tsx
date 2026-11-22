import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'purple' | 'navy';
  size?: 'sm' | 'md';
  className?: string;
}

export function Badge({
  children,
  variant = 'default',
  size = 'md',
  className = '',
}: BadgeProps) {
  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5 font-medium',
    md: 'text-xs px-2.5 py-1 font-medium',
  };

  const variantStyles = {
    default:
      'bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]',
    navy:
      'bg-[var(--color-primary)]/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30 font-semibold',
    purple:
      'bg-[var(--color-secondary)]/15 text-[var(--color-secondary)] border border-[var(--color-secondary)]/30 font-semibold',
    info:
      'bg-[var(--color-accent)]/15 text-[var(--color-accent)] border border-[var(--color-accent)]/30 font-semibold',
    success:
      'bg-[var(--color-positive-bg)] text-[var(--color-positive)] border border-[var(--color-positive)]/30',
    warning:
      'bg-[var(--color-warning-bg)] text-[var(--color-warning)] border border-[var(--color-warning)]/30',
    danger:
      'bg-[var(--color-negative-bg)] text-[var(--color-negative)] border border-[var(--color-negative)]/30',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full shrink-0 ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
