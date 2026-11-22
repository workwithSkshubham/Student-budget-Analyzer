'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useApp } from '@/lib/AppContext';

export default function AnalyticsPage() {
  const {
    budgetCategories,
    totalExpenses,
    formatCurrency,
  } = useApp();

  const [activeRange, setActiveRange] = useState<'this-month' | 'last-3-months'>('this-month');

  // Daily spending data model (last 7 days)
  const dailySpendData = [
    { day: 'Mon 16', amount: 680, label: 'Grocery Market' },
    { day: 'Tue 17', amount: 120, label: 'Canteen Snack' },
    { day: 'Wed 18', amount: 260, label: 'Pharmacy Essentials' },
    { day: 'Thu 19', amount: 90, label: 'Tea & Xerox' },
    { day: 'Fri 20', amount: 340, label: 'Late Night Delivery' },
    { day: 'Sat 21', amount: 210, label: 'Weekend Transit' },
    { day: 'Sun 22', amount: 150, label: 'Study Group Coffee' },
  ];

  const maxDaily = Math.max(...dailySpendData.map((d) => d.amount));

  // Monthly trend comparison
  const monthlyTrends = [
    { month: 'September', budget: 18000, spent: 15400 },
    { month: 'October', budget: 18000, spent: 16800 },
    { month: 'November (Current)', budget: 18000, spent: 11885 },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-text-contrast)] tracking-tight">
            Spending Analytics & Insights
          </h1>
          <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm mt-0.5 font-mono">
            Visualize your campus cashflow patterns, daily burn rates, and savings trends
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[var(--color-surface)] p-1 rounded-xl text-xs font-semibold border border-[var(--color-border)]">
          <button
            onClick={() => setActiveRange('this-month')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeRange === 'this-month'
                ? 'bg-[var(--color-card)] text-[var(--color-primary)] font-bold shadow-xs'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-contrast)]'
            }`}
          >
            November 2026
          </button>
          <button
            onClick={() => setActiveRange('last-3-months')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeRange === 'last-3-months'
                ? 'bg-[var(--color-card)] text-[var(--color-primary)] font-bold shadow-xs'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-contrast)]'
            }`}
          >
            Semester Term
          </button>
        </div>
      </div>

      {/* Row 1: Key Performance Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-semibold text-[var(--color-text-muted)] font-mono uppercase">Average Daily Burn</span>
          <div className="text-2xl font-bold text-[var(--color-text-contrast)] mt-1.5 font-mono">
            {formatCurrency(Math.round(totalExpenses / 22))}
          </div>
          <span className="text-[11px] text-[var(--color-text-secondary)] mt-1 block font-mono">
            Across 22 days elapsed
          </span>
        </Card>

        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-semibold text-[var(--color-text-muted)] font-mono uppercase">Top Outflow Category</span>
          <div className="text-2xl font-bold text-[var(--color-text-contrast)] mt-1.5">Rent & PG</div>
          <span className="text-[11px] text-[var(--color-text-secondary)] mt-1 block font-mono">
            ₹6,500 (54% of total spent)
          </span>
        </Card>

        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-semibold text-[var(--color-text-muted)] font-mono uppercase">Highest Discretionary</span>
          <div className="text-2xl font-bold text-[var(--color-warning)] mt-1.5">Dining & Mess</div>
          <span className="text-[11px] text-[var(--color-text-secondary)] mt-1 block font-mono">
            ₹4,005 across 4 orders
          </span>
        </Card>

        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-semibold text-[var(--color-text-muted)] font-mono uppercase">Net Monthly Savings Rate</span>
          <div className="text-2xl font-bold text-[var(--color-primary)] mt-1.5 font-mono">34%</div>
          <span className="text-[11px] text-[var(--color-positive)] font-medium mt-1 block font-mono">
            Strong buffer retained
          </span>
        </Card>
      </div>

      {/* Row 2: Daily Spending Trend Bar Visual */}
      <Card className="p-6 border-[var(--color-card-border)] bg-[var(--color-card)]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-base font-bold text-[var(--color-text-contrast)]">
              Daily Spending Trends (Past 7 Days)
            </h3>
            <p className="text-xs text-[var(--color-text-secondary)] font-mono">
              Daily disbursements across canteen, transit, and campus errands
            </p>
          </div>
          <Badge variant="navy" size="sm">
            Past Week
          </Badge>
        </div>

        {/* Visual Bar Graph */}
        <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-48 pt-6 pb-2 px-2 border-b border-[var(--color-border)]">
          {dailySpendData.map((item, idx) => {
            const heightPct = Math.round((item.amount / maxDaily) * 100);
            return (
              <div key={idx} className="flex flex-col items-center h-full justify-end group">
                <span className="text-[10px] font-mono text-[var(--color-text-muted)] mb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {formatCurrency(item.amount)}
                </span>
                <div
                  className="w-full max-w-[42px] bg-[var(--color-primary)] rounded-t-lg transition-all duration-300 group-hover:brightness-110 group-hover:scale-y-105"
                  style={{ height: `${Math.max(15, heightPct)}%` }}
                />
                <span className="text-[11px] font-semibold text-[var(--color-text-contrast)] mt-2 truncate w-full text-center font-mono">
                  {item.day.split(' ')[0]}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-[var(--color-text-secondary)] font-mono">
          <span>Peak: Mon Grocery ({formatCurrency(680)})</span>
          <span>Lowest: Thu Xerox ({formatCurrency(90)})</span>
        </div>
      </Card>

      {/* Row 3: Category Breakdown & Month-Over-Month Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Contribution */}
        <Card className="p-6 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <h3 className="text-base font-bold text-[var(--color-text-contrast)] mb-4">
            Category Spending Distribution
          </h3>
          <div className="space-y-3.5">
            {budgetCategories
              .filter((c) => c.spent > 0)
              .map((c) => {
                const sharePct = Math.round((c.spent / totalExpenses) * 100);
                return (
                  <div key={c.category} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-[var(--color-text-contrast)] font-medium">{c.category}</span>
                      <span className="text-[var(--color-text-contrast)] font-bold font-mono">
                        {formatCurrency(c.spent)} ({sharePct}%)
                      </span>
                    </div>
                    <ProgressBar value={sharePct} color="bg-[var(--color-primary)]" height="sm" />
                  </div>
                );
              })}
          </div>
        </Card>

        {/* Month-Over-Month Comparison */}
        <Card className="p-6 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <h3 className="text-base font-bold text-[var(--color-text-contrast)] mb-4">
            Month-Over-Month Trajectory
          </h3>
          <div className="space-y-4">
            {monthlyTrends.map((m, i) => {
              const utilPct = Math.round((m.spent / m.budget) * 100);
              return (
                <div key={i} className="p-3.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-[var(--color-text-contrast)]">{m.month}</span>
                    <span className="font-mono text-[var(--color-text-secondary)]">
                      {formatCurrency(m.spent)} / {formatCurrency(m.budget)}
                    </span>
                  </div>
                  <ProgressBar
                    value={utilPct}
                    color={utilPct > 90 ? 'bg-[var(--color-warning)]' : 'bg-[var(--color-primary)]'}
                    height="sm"
                  />
                  <div className="flex justify-between text-[11px] text-[var(--color-text-muted)] font-mono">
                    <span>Utilization: {utilPct}%</span>
                    <span>
                      Saved: <strong className="text-[var(--color-primary)]">{formatCurrency(m.budget - m.spent)}</strong>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
