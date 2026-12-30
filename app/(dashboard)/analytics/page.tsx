'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useApp } from '@/lib/AppContext';
import { DAYS_ELAPSED, DEMO_TODAY, percent, sumAmounts, expensesIn } from '@/lib/finance';

export default function AnalyticsPage() {
  const {
    transactions,
    budgetCategories,
    totalIncome,
    totalExpenses,
    formatCurrency,
  } = useApp();

  const [activeRange, setActiveRange] = useState<'this-month' | 'last-3-months'>('this-month');
  const isTerm = activeRange === 'last-3-months';

  // Last 7 days, straight from the ledger
  const dailySpendData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(`${DEMO_TODAY}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() - (6 - i));
    const day = `${d.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' })} ${d.getUTCDate()}`;
    return { day, amount: sumAmounts(expensesIn(transactions, d.toISOString().slice(0, 10))) };
  });

  const maxDaily = Math.max(1, ...dailySpendData.map((d) => d.amount));
  const byAmount = [...dailySpendData].sort((a, b) => b.amount - a.amount);
  const highest = byAmount[0];
  const lowest = byAmount[byAmount.length - 1];

  // Earlier months are fixed history; November is live
  const monthlyTrends = [
    { month: 'September', budget: 18000, spent: 15400 },
    { month: 'October', budget: 18000, spent: 16800 },
    { month: 'November (Current)', budget: totalIncome, spent: totalExpenses },
  ];

  const rangeSpent = isTerm ? sumAmounts(monthlyTrends.map((m) => ({ amount: m.spent }))) : totalExpenses;
  const rangeBudget = isTerm ? monthlyTrends.reduce((a, m) => a + m.budget, 0) : totalIncome;
  const rangeDays = isTerm ? 30 + 31 + DAYS_ELAPSED : DAYS_ELAPSED;

  const largest = [...budgetCategories].sort((a, b) => b.spent - a.spent)[0];
  const food = budgetCategories.find((c) => c.category === 'Food & Dining');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-contrast)] tracking-tight">
              Spending Analytics
            </h1>
            <span className="sample-badge">[Sample data]</span>
          </div>
          <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm mt-0.5">
            Understand your daily spending pace, category shares, and semester trends
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-[var(--color-surface)] p-1 rounded-xl text-xs font-medium border border-[var(--color-border)]">
          <button
            onClick={() => setActiveRange('this-month')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeRange === 'this-month'
                ? 'bg-[var(--color-card)] text-[var(--color-primary)] font-semibold shadow-xs'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-contrast)]'
            }`}
          >
            November 2026
          </button>
          <button
            onClick={() => setActiveRange('last-3-months')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeRange === 'last-3-months'
                ? 'bg-[var(--color-card)] text-[var(--color-primary)] font-semibold shadow-xs'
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
          <span className="text-xs font-medium text-[var(--color-text-secondary)]">Daily Spending Pace</span>
          <div className="text-2xl font-bold text-[var(--color-text-contrast)] mt-1.5 tabular-nums font-mono">
            {formatCurrency(Math.round(rangeSpent / rangeDays))}
          </div>
          <span className="text-[11px] text-[var(--color-text-muted)] mt-1 block">
            Average across {rangeDays} days elapsed
          </span>
        </Card>

        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-medium text-[var(--color-text-secondary)]">Largest Expense Category</span>
          <div className="text-2xl font-bold text-[var(--color-text-contrast)] mt-1.5">{largest?.spent ? largest.category : '—'}</div>
          <span className="text-[11px] text-[var(--color-text-muted)] mt-1 block tabular-nums">
            {formatCurrency(largest?.spent ?? 0)} ({percent(largest?.spent ?? 0, totalExpenses)}% of this month)
          </span>
        </Card>

        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-medium text-[var(--color-text-secondary)]">Food & Mess Spend</span>
          <div className="text-2xl font-bold text-[var(--color-warning)] mt-1.5 tabular-nums">{formatCurrency(food?.spent ?? 0)}</div>
          <span className="text-[11px] text-[var(--color-text-muted)] mt-1 block">
            {percent(food?.spent ?? 0, food?.allocated ?? 0)}% of food allocation
          </span>
        </Card>

        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-medium text-[var(--color-text-secondary)]">Estimated Savings Rate</span>
          <div className="text-2xl font-bold text-[var(--color-primary)] mt-1.5 font-mono tabular-nums">{Math.max(0, percent(rangeBudget - rangeSpent, rangeBudget))}%</div>
          <span className="text-[11px] text-[var(--color-positive)] font-medium mt-1 block">
            Safe buffer retained
          </span>
        </Card>
      </div>

      {/* Row 2: Daily Spending Trend Bar Visual */}
      <Card className="p-6 border-[var(--color-card-border)] bg-[var(--color-card)]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-base font-bold text-[var(--color-text-contrast)]">
              Daily Spending Pace (Past 7 Days)
            </h3>
            <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">
              Daily disbursements across mess, transit, stationery, and errands
            </p>
          </div>
          <Badge variant="default" size="sm">
            Past 7 Days
          </Badge>
        </div>

        {/* Visual Bar Graph */}
        <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-48 pt-6 pb-2 px-2 border-b border-[var(--color-border)]">
          {dailySpendData.map((item, idx) => {
            const heightPct = Math.round((item.amount / maxDaily) * 100);
            return (
              <div key={idx} className="flex flex-col items-center h-full justify-end group">
                <span className="text-[10px] font-mono text-[var(--color-text-muted)] mb-1 opacity-0 group-hover:opacity-100 transition-opacity tabular-nums">
                  {formatCurrency(item.amount)}
                </span>
                <div
                  className="w-full max-w-[42px] bg-[var(--color-primary)] rounded-t-lg transition-[height,filter] duration-500 ease-out group-hover:brightness-110"
                  style={{ height: `${Math.max(2, heightPct * 0.7)}%` }}
                />
                <span className="text-[11px] font-medium text-[var(--color-text-contrast)] mt-2 truncate w-full text-center">
                  {item.day.split(' ')[0]}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
          <span>Highest: {highest.day} ({formatCurrency(highest.amount)})</span>
          <span>Lowest: {lowest.day} ({formatCurrency(lowest.amount)})</span>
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
                const sharePct = percent(c.spent, totalExpenses);
                return (
                  <div key={c.category} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[var(--color-text-contrast)] font-medium">{c.category}</span>
                      <span className="text-[var(--color-text-contrast)] font-medium tabular-nums font-mono">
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
            Monthly Spending Comparison
          </h3>
          <div className="space-y-4">
            {monthlyTrends.map((m, i) => {
              const utilPct = percent(m.spent, m.budget);
              return (
                <div key={i} className="p-3.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-[var(--color-text-contrast)]">{m.month}</span>
                    <span className="tabular-nums font-mono text-[var(--color-text-secondary)]">
                      {formatCurrency(m.spent)} / {formatCurrency(m.budget)}
                    </span>
                  </div>
                  <ProgressBar
                    value={utilPct}
                    color={utilPct > 90 ? 'bg-[var(--color-warning)]' : 'bg-[var(--color-primary)]'}
                    height="sm"
                  />
                  <div className="flex justify-between text-[11px] text-[var(--color-text-muted)]">
                    <span>Used: {utilPct}%</span>
                    <span>
                      Saved: <strong className="text-[var(--color-primary)] tabular-nums">{formatCurrency(m.budget - m.spent)}</strong>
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
