'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  Edit3,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Modal } from '@/components/ui/Modal';
import { Badge } from '@/components/ui/Badge';
import { useApp } from '@/lib/AppContext';
import { DAYS_LEFT, percent } from '@/lib/finance';

export default function BudgetPage() {
  const {
    budgetCategories,
    updateBudgetCategory,
    totalBudgetLimit,
    budgetSpent,
    formatCurrency,
  } = useApp();

  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [newLimit, setNewLimit] = useState('');

  const handleEditAllocation = (categoryName: string, currentAllocated: number) => {
    setEditingCategory(categoryName);
    setNewLimit(currentAllocated.toString());
  };

  const handleSaveAllocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory) return;

    const val = parseFloat(newLimit);
    if (!isNaN(val) && val >= 0) {
      updateBudgetCategory(editingCategory, val);
    }
    setEditingCategory(null);
  };

  const overallUtilization = percent(budgetSpent, totalBudgetLimit);

  // Categories nearing or exceeding budget
  const warningCategories = budgetCategories.filter((c) => {
    const pct = c.allocated > 0 ? (c.spent / c.allocated) * 100 : 0;
    return pct >= 85;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-contrast)] tracking-tight">
              Monthly Budget Limits
            </h1>
            <span className="sample-badge">[Sample data]</span>
          </div>
          <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm mt-0.5">
            Set category limits, monitor spending pace, and prevent month-end cash crunches
          </p>
        </div>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-medium text-[var(--color-text-secondary)]">Total Monthly Budget</span>
          <div className="text-2xl font-bold text-[var(--color-text-contrast)] mt-1.5 tabular-nums">
            {formatCurrency(totalBudgetLimit)}
          </div>
          <span className="text-[11px] text-[var(--color-text-muted)] mt-1 block">
            Across {budgetCategories.length} categories
          </span>
        </Card>

        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-medium text-[var(--color-text-secondary)]">Total Spent So Far</span>
          <div className="text-2xl font-bold text-[var(--color-negative)] mt-1.5 tabular-nums">
            {formatCurrency(budgetSpent)}
          </div>
          <span className="text-[11px] text-[var(--color-text-muted)] mt-1 block">
            {overallUtilization}% of total limit
          </span>
        </Card>

        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-medium text-[var(--color-text-secondary)]">Remaining Budget Buffer</span>
          <div className="text-2xl font-bold text-[var(--color-primary)] mt-1.5 tabular-nums">
            {formatCurrency(Math.max(0, totalBudgetLimit - budgetSpent))}
          </div>
          <span className="text-[11px] text-[var(--color-positive)] font-medium mt-1 block">
            Safe remaining buffer
          </span>
        </Card>
      </div>

      {/* Warning Alert if categories are exceeding or near cap */}
      {warningCategories.length > 0 && (
        <div className="p-4 sm:p-5 rounded-2xl bg-[var(--color-warning-bg)] border border-[var(--color-warning)]/30 text-[var(--color-text-contrast)] space-y-2">
          <div className="flex items-center gap-2 text-[var(--color-warning)] font-bold text-xs uppercase tracking-wide">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Budget Alert: Categories Near or Over Limit</span>
          </div>
          <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] leading-relaxed">
            {warningCategories.map((c) => c.category).join(', ')} {warningCategories.length === 1 ? 'has' : 'have'} used over 85% of allocated funds with {DAYS_LEFT} days remaining in November.
            Review discretionary spending or reallocate limits below.
          </p>
        </div>
      )}

      {/* Category Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {budgetCategories.map((cat) => {
          const pct = cat.allocated > 0 ? Math.round((cat.spent / cat.allocated) * 100) : 0;
          const isOver = cat.spent > cat.allocated;
          const isWarning = pct >= 85 && !isOver;
          const remaining = Math.max(0, cat.allocated - cat.spent);

          return (
            <Card
              key={cat.category}
              className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-3.5 h-3.5 rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                    <h4 className="font-bold text-sm text-[var(--color-text-contrast)]">
                      {cat.category}
                    </h4>
                  </div>

                  <div className="flex items-center gap-2">
                    {isOver ? (
                      <Badge variant="rose" size="sm">Over Budget</Badge>
                    ) : isWarning ? (
                      <Badge variant="amber" size="sm">Near Limit</Badge>
                    ) : (
                      <Badge variant="emerald" size="sm">On Track</Badge>
                    )}

                    <button
                      onClick={() => handleEditAllocation(cat.category, cat.allocated)}
                      className="p-1.5 text-[var(--color-text-muted)] hover:text-[var(--color-primary)] rounded-lg hover:bg-[var(--color-surface)] transition-colors cursor-pointer"
                      title="Edit Category Limit"
                      aria-label={`Edit ${cat.category} budget limit`}
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-[var(--color-text-secondary)]">Spent: <strong className="text-[var(--color-text-contrast)] tabular-nums">{formatCurrency(cat.spent)}</strong></span>
                    <span className="text-[var(--color-text-secondary)]">Limit: <strong className="text-[var(--color-text-contrast)] tabular-nums">{formatCurrency(cat.allocated)}</strong></span>
                  </div>

                  <ProgressBar
                    value={pct}
                    color={
                      isOver
                        ? 'bg-[var(--color-negative)]'
                        : isWarning
                        ? 'bg-[var(--color-warning)]'
                        : 'bg-[var(--color-primary)]'
                    }
                    height="md"
                  />

                  <div className="flex justify-between items-center text-[11px] pt-1 text-[var(--color-text-muted)]">
                    <span>{pct}% utilized</span>
                    <span>
                      {isOver ? (
                        <span className="text-[var(--color-negative)] font-semibold">Exceeded by {formatCurrency(cat.spent - cat.allocated)}</span>
                      ) : (
                        <span>{formatCurrency(remaining)} remaining</span>
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {cat.category === 'Food & Dining' && (
                <div className="mt-3.5 pt-3 border-t border-[var(--color-border)] text-[11px] text-[var(--color-text-secondary)]">
                  💡 52.8% of surveyed students spend most on food. Using the campus hostel mess for dinners saves ~₹500/week.
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {/* Edit Limit Modal */}
      <Modal
        isOpen={!!editingCategory}
        onClose={() => setEditingCategory(null)}
        title={`Adjust Limit: ${editingCategory}`}
        description="Set a monthly allowance ceiling for this budget category."
        maxWidth="max-w-sm"
      >
        <form onSubmit={handleSaveAllocation} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
              New Monthly Limit (₹)
            </label>
            <input
              type="number"
              step="any"
              value={newLimit}
              onChange={(e) => setNewLimit(e.target.value)}
              placeholder="e.g. 5000"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2 border-t border-[var(--color-border)]">
            <Button variant="ghost" size="sm" type="button" onClick={() => setEditingCategory(null)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit">
              Update Limit
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
