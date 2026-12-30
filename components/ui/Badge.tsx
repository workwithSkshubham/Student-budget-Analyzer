import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'purple' | 'navy' | 'rose' | 'amber' | 'emerald';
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
    sm: 'text-[10px] px-2 py-0.5 font-medium tracking-wide',
    md: 'text-[11px] px-2.5 py-0.5 font-medium tracking-wide',
  };

  const variantStyles = {
    default:
      'bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)] border border-[var(--color-border)]',
    accent:
      'bg-[var(--color-primary-dim)] text-[var(--color-primary)] border border-[var(--color-primary)]/20',
    navy:
      'bg-[var(--color-primary-dim)] text-[var(--color-primary)] border border-[var(--color-primary)]/20',
    purple:
      'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20',
    info:
      'bg-[var(--color-primary-dim)] text-[var(--color-primary)] border border-[var(--color-primary)]/20',
    success:
      'bg-[var(--color-positive-bg)] text-[var(--color-positive)] border border-[var(--color-positive)]/20',
    emerald:
      'bg-[var(--color-positive-bg)] text-[var(--color-positive)] border border-[var(--color-positive)]/20',
    warning:
      'bg-[var(--color-warning-bg)] text-[var(--color-warning)] border border-[var(--color-warning)]/20',
    amber:
      'bg-[var(--color-warning-bg)] text-[var(--color-warning)] border border-[var(--color-warning)]/20',
    danger:
      'bg-[var(--color-negative-bg)] text-[var(--color-negative)] border border-[var(--color-negative)]/20',
    rose:
      'bg-[var(--color-negative-bg)] text-[var(--color-negative)] border border-[var(--color-negative)]/20',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full shrink-0 uppercase ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
