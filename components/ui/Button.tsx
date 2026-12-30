import React from 'react';
import Link from 'next/link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'dark' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  href?: string;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  className = '',
  href,
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--color-background)] disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98] cursor-pointer tracking-tight';

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-1.5 gap-1.5 h-8',
    md: 'text-sm px-4.5 py-2 gap-2 h-9',
    lg: 'text-sm px-6 py-2.5 gap-2.5 h-11 font-semibold',
  };

  const variantStyles = {
    primary:
      'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] hover:bg-[var(--color-primary-hover)] shadow-sm',
    secondary:
      'bg-[var(--color-surface-elevated)] text-[var(--color-text)] hover:bg-[var(--color-border-hover)] border border-[var(--color-border)]',
    dark:
      'bg-[var(--color-text)] text-[var(--color-background)] hover:opacity-90 shadow-sm',
    outline:
      'border border-[var(--color-border)] bg-transparent hover:bg-[var(--color-surface)] hover:border-[var(--color-border-hover)] text-[var(--color-text)]',
    ghost:
      'text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)]',
    danger:
      'bg-[var(--color-negative)] text-white hover:opacity-90 shadow-sm',
  };

  const classes = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;
  const content = (
    <>
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}
