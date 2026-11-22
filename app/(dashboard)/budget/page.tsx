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
import { useApp } from '@/lib/AppContext';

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

  const overallUtilization = Math.round((budgetSpent / totalBudgetLimit) * 100) || 0;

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
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-text-contrast)] tracking-tight">
            Monthly Budget Allocations
          </h1>
          <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm mt-0.5 font-mono">
            Set category limits, monitor utilization, and avoid end-of-month financial strain
          </p>
        </div>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-semibold text-[var(--color-text-muted)] font-mono uppercase">Total Budget Cap</span>
          <div className="text-2xl font-bold text-[var(--color-text-contrast)] mt-1.5 font-mono">
            {formatCurrency(totalBudgetLimit)}
          </div>
          <span className="text-[11px] text-[var(--color-text-secondary)] mt-1 block font-mono">
            Across {budgetCategories.length} categories
          </span>
        </Card>

        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-semibold text-[var(--color-text-muted)] font-mono uppercase">Total Budget Spent</span>
          <div className="text-2xl font-bold text-[var(--color-negative)] mt-1.5 font-mono">
            {formatCurrency(budgetSpent)}
          </div>
          <span className="text-[11px] text-[var(--color-text-secondary)] mt-1 block font-mono">
            {overallUtilization}% of total allowance ceiling
          </span>
        </Card>

        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-semibold text-[var(--color-text-muted)] font-mono uppercase">Remaining Buffer</span>
          <div className="text-2xl font-bold text-[var(--color-primary)] mt-1.5 font-mono">
            {formatCurrency(Math.max(0, totalBudgetLimit - budgetSpent))}
          </div>
          <span className="text-[11px] text-[var(--color-positive)] font-medium mt-1 block font-mono">
            Safe remaining allocation
          </span>
        </Card>
      </div>

      {/* Warning Alert if categories are exceeding or near cap */}
      {warningCategories.length > 0 && (
        <div className="p-4 rounded-2xl bg-[var(--color-warning-bg)] border border-[var(--color-warning)]/30 text-[var(--color-text-contrast)] space-y-2">
          <div className="flex items-center gap-2 text-[var(--color-warning)] font-bold text-xs uppercase font-mono">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>High Burn Rate Warning</span>
          </div>
          <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
            The following categories have consumed 85% or more of their monthly cap:{' '}
            <strong className="text-[var(--color-text-contrast)]">
              {warningCategories.map((c) => c.category).join(', ')}
            </strong>
            . Consider shifting non-essential dining to mess meals or adjusting caps below.
          </p>
        </div>
      )}

      {/* Category Envelopes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {budgetCategories.map((cat) => {
          const pct = cat.allocated > 0 ? Math.round((cat.spent / cat.allocated) * 100) : 0;
          const isOver = pct >= 100;
          const isWarning = pct >= 85 && !isOver;
          const remaining = cat.allocated - cat.spent;

          return (
            <Card
              key={cat.category}
              className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)] flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3.5 h-3.5 rounded-lg shrink-0"
                      style={{ backgroundColor: cat.color }}
                    />
                    <h3 className="font-bold text-[var(--color-text-contrast)] text-sm">{cat.category}</h3>
                  </div>

                  <button
                    onClick={() => handleEditAllocation(cat.category, cat.allocated)}
                    className="p-1.5 text-[var(--color-text-muted)] hover:text-[var(--color-primary)] hover:bg-[var(--color-surface)] rounded-lg transition-colors cursor-pointer"
                    title="Edit category cap"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex justify-between items-baseline mb-2 font-mono">
                  <span className="text-xl font-bold text-[var(--color-text-contrast)]">
                    {formatCurrency(cat.spent)}
                  </span>
                  <span className="text-xs text-[var(--color-text-muted)]">
                    of {formatCurrency(cat.allocated)} cap
                  </span>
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
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[var(--color-border)] text-xs font-mono">
                <span
                  className={`font-semibold ${
                    isOver
                      ? 'text-[var(--color-negative)]'
                      : isWarning
                      ? 'text-[var(--color-warning)]'
                      : 'text-[var(--color-positive)]'
                  }`}
                >
                  {isOver
                    ? `Over by ${formatCurrency(Math.abs(remaining))}`
                    : `${formatCurrency(remaining)} remaining`}
                </span>
                <span className="text-[var(--color-text-muted)] font-bold">
                  {pct}% utilized
                </span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Edit Category Limit Modal */}
      {editingCategory && (
        <Modal
          isOpen={true}
          onClose={() => setEditingCategory(null)}
          title={`Adjust Cap: ${editingCategory}`}
          description="Update your monthly allocation for this student category."
          maxWidth="max-w-sm"
        >
          <form onSubmit={handleSaveAllocation} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                New Monthly Cap (₹)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-[var(--color-text-muted)] font-mono text-sm">
                  ₹
                </span>
                <input
                  type="number"
                  min="0"
                  step="100"
                  required
                  value={newLimit}
                  onChange={(e) => setNewLimit(e.target.value)}
                  className="w-full pl-8 pr-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)] font-mono"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-[var(--color-border)]">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setEditingCategory(null)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Save Limit
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
