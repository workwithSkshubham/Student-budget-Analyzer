import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
}

export function Card({ children, className = '', hover = false, glass = false, ...props }: CardProps) {
  const base = glass
    ? 'bg-[rgba(255,255,255,0.025)] border border-[var(--color-card-border)] rounded-2xl backdrop-blur-md text-[var(--color-text)]'
    : 'bg-[var(--color-card)] border border-[var(--color-card-border)] rounded-2xl text-[var(--color-text)]';

  return (
    <div
      className={`${base} p-6 ${
        hover
          ? 'transition-all duration-200 hover:border-[var(--color-border-hover)] hover:shadow-[0_0_30px_rgba(0,0,0,0.5)]'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
