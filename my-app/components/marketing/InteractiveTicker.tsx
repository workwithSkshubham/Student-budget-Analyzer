'use client';

import React from 'react';

export function InteractiveTicker() {
  const tickerItems = [
    { label: 'TOP EXPENSE', val: '52.8% FOOD & MESS' },
    { label: 'UPI USAGE', val: '64.2% OF STUDENTS' },
    { label: 'UNPLANNED SPEND', val: '81% REPORT MONTHLY OVERRUNS' },
    { label: 'DAILY PACE', val: '₹764 / DAY SAFE LIMIT' },
    { label: 'LIVING MODES', val: 'HOSTEL · PG · DAY SCHOLAR' },
    { label: 'PRIVACY', val: 'LOCAL-ONLY · ZERO BANK CREDS' },
  ];

  return (
    <div className="w-full border-y border-[var(--color-border)] py-3 overflow-hidden select-none bg-[var(--color-surface)]">
      <div className="flex items-center gap-12 whitespace-nowrap animate-marquee">
        {[...tickerItems, ...tickerItems].map((item, i) => (
          <div key={i} className="inline-flex items-center gap-3 text-[11px] tracking-wide">
            <span className="text-[var(--color-text-muted)] font-medium">{item.label}</span>
            <span className="text-[var(--color-border-hover)]">—</span>
            <span className="text-[var(--color-primary)] font-semibold">{item.val}</span>
            <span className="text-[var(--color-border)] ml-6">·</span>
          </div>
        ))}
      </div>
    </div>
  );
}
