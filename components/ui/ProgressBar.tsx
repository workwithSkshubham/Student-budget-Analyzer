import React from 'react';

interface ProgressBarProps {
  value: number; // 0 to 100
  color?: string;
  height?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

export function ProgressBar({
  value,
  color,
  height = 'md',
  showLabel = false,
  className = '',
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));

  const heightClasses = {
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3',
  };

  // Semantic color based on threshold if not explicitly provided
  const getAutoColor = () => {
    if (clamped >= 100) return 'bg-[var(--color-negative)]';
    if (clamped >= 85) return 'bg-[var(--color-warning)]';
    return 'bg-[var(--color-primary)]';
  };

  const barColor = color || getAutoColor();

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex justify-between items-center text-xs text-[var(--color-text-secondary)] mb-1">
          <span>Budget used</span>
          <span className="font-semibold text-[var(--color-text)] tabular-nums">{Math.round(clamped)}%</span>
        </div>
      )}
      <div className={`w-full bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-full overflow-hidden ${heightClasses[height]}`}>
        <div
          className={`h-full rounded-full transition-all duration-300 ease-out ${barColor}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
