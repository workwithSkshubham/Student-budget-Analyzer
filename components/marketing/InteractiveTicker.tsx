'use client';

import React from 'react';

export function InteractiveTicker() {
  const tickerItems = [
    { label: 'AVERAGE MONTHLY ALLOWANCE', val: '₹18,000' },
    { label: 'STUDENT SAVINGS BUFFER', val: '34% RETAINED' },
    { label: 'SAFE CAMPUS BURN CEILING', val: '₹764 / DAY' },
    { label: 'BANK CREDENTIALS REQUIRED', val: '0 (ZERO)' },
    { label: 'STUDENT LIVING MODES', val: 'HOSTEL • PG • DAY SCHOLAR' },
    { label: 'ACTIVE DEMO WORKSPACE', val: 'v1.0-STABLE' },
  ];

  return (
    <div className="w-full bg-[var(--color-surface)] border-y border-[var(--color-border)] py-3.5 overflow-hidden select-none">
      <div className="flex items-center gap-8 whitespace-nowrap animate-marquee">
        {/* We repeat the ticker items twice for seamless infinite scrolling */}
        {[...tickerItems, ...tickerItems].map((item, i) => (
          <div key={i} className="inline-flex items-center gap-3 text-xs font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />
            <span className="text-[var(--color-text-secondary)] font-semibold tracking-wider">{item.label}:</span>
            <span className="text-[var(--color-text-contrast)] font-bold">{item.val}</span>
            <span className="text-[var(--color-text-muted)] ml-4">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
