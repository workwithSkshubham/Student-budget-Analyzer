import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = '', hover = false, ...props }: CardProps) {
  return (
    <div
      className={`bg-[var(--color-card)] rounded-2xl border border-[var(--color-card-border)] text-[var(--color-text)] shadow-xs p-6 ${
        hover
          ? 'transition-all duration-200 hover:shadow-md hover:border-[var(--color-border-hover)]'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
