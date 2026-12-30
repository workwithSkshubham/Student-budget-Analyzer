'use client';

import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  Coins,
  CheckCircle2,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Modal } from '@/components/ui/Modal';
import { useApp } from '@/lib/AppContext';

export default function GoalsPage() {
  const {
    savingsGoals,
    addSavingsGoal,
    contributeToGoal,
    deleteSavingsGoal,
    savingsTotal,
    formatCurrency,
  } = useApp();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [contributeGoalId, setContributeGoalId] = useState<string | null>(null);
  const [contributionAmount, setContributionAmount] = useState('');

  // Form states for new goal
  const [goalTitle, setGoalTitle] = useState('');
  const [goalTarget, setGoalTarget] = useState('');
  const [goalDate, setGoalDate] = useState('');
  const [goalCategory, setGoalCategory] = useState('Tech & Hardware');
  const [goalNotes, setGoalNotes] = useState('');

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedTarget = parseFloat(goalTarget);
    if (!goalTitle.trim() || isNaN(parsedTarget) || parsedTarget <= 0) return;

    addSavingsGoal({
      title: goalTitle.trim(),
      targetAmount: parsedTarget,
      targetDate: goalDate || '2027-06-30',
      category: goalCategory,
      color: 'var(--color-primary)',
      notes: goalNotes.trim() || undefined,
    });

    setGoalTitle('');
    setGoalTarget('');
    setGoalNotes('');
    setIsCreateOpen(false);
  };

  const handleAddContribution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contributeGoalId) return;

    const amount = parseFloat(contributionAmount);
    if (!isNaN(amount) && amount > 0) {
      contributeToGoal(contributeGoalId, amount);
    }

    setContributionAmount('');
    setContributeGoalId(null);
  };

  const selectedGoalForContribution = savingsGoals.find((g) => g.id === contributeGoalId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-contrast)] tracking-tight">
              Savings Goals
            </h1>
            <span className="sample-badge">[Sample data]</span>
          </div>
          <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm mt-0.5">
            Set and track targets for laptops, semester trips, certifications, and emergency funds
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => setIsCreateOpen(true)}
          icon={<Plus className="w-4 h-4" />}
        >
          Create Goal
        </Button>
      </div>

      {/* Summary Stat Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-medium text-[var(--color-text-secondary)]">Total Saved Across Goals</span>
          <div className="text-2xl font-bold text-[var(--color-primary)] mt-1.5 tabular-nums font-mono">
            {formatCurrency(savingsTotal)}
          </div>
          <span className="text-[11px] text-[var(--color-text-muted)] mt-1 block">
            Across {savingsGoals.length} active student targets
          </span>
        </Card>

        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-medium text-[var(--color-text-secondary)]">Cumulative Target</span>
          <div className="text-2xl font-bold text-[var(--color-text-contrast)] mt-1.5 tabular-nums font-mono">
            {formatCurrency(savingsGoals.reduce((a, b) => a + b.targetAmount, 0))}
          </div>
          <span className="text-[11px] text-[var(--color-text-muted)] mt-1 block">
            Combined funding objective
          </span>
        </Card>

        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-medium text-[var(--color-text-secondary)]">Overall Progress</span>
          <div className="text-2xl font-bold text-[var(--color-text-contrast)] mt-1.5 tabular-nums">
            {Math.round((savingsTotal / (savingsGoals.reduce((a, b) => a + b.targetAmount, 0) || 1)) * 100)}%
          </div>
          <span className="text-[11px] text-[var(--color-positive)] font-medium mt-1 block">
            Active milestone pace
          </span>
        </Card>
      </div>

      {/* Goals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {savingsGoals.map((goal) => {
          const pct = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
          const isComplete = pct >= 100;

          return (
            <Card
              key={goal.id}
              className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <Badge variant="default" size="sm" className="mb-1.5">
                      {goal.category}
                    </Badge>
                    <h3 className="font-bold text-base text-[var(--color-text-contrast)]">
                      {goal.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => {
                      if (confirm(`Delete "${goal.title}"? This cannot be undone.`)) deleteSavingsGoal(goal.id);
                    }}
                    className="p-1.5 text-[var(--color-text-muted)] hover:text-[var(--color-negative)] rounded-lg hover:bg-[var(--color-surface)] transition-colors cursor-pointer"
                    aria-label={`Delete ${goal.title}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {goal.notes && (
                  <p className="text-xs text-[var(--color-text-secondary)] mb-4">
                    {goal.notes}
                  </p>
                )}

                <div className="space-y-1.5 my-3">
                  <div className="flex justify-between text-xs">
                    <span className="text-[var(--color-text-secondary)]">Saved</span>
                    <span className="font-mono font-bold text-[var(--color-primary)] tabular-nums">
                      {formatCurrency(goal.currentAmount)} / {formatCurrency(goal.targetAmount)}
                    </span>
                  </div>

                  <ProgressBar
                    value={pct}
                    color={isComplete ? 'bg-[var(--color-positive)]' : 'bg-[var(--color-primary)]'}
                    height="md"
                  />

                  <div className="flex justify-between items-center text-[11px] pt-0.5 text-[var(--color-text-muted)]">
                    <span>{pct}% funded</span>
                    <span>Target: {goal.targetDate}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--color-border)] mt-2 flex items-center justify-between">
                {isComplete ? (
                  <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-positive)] font-semibold">
                    <CheckCircle2 className="w-4 h-4" /> Target Reached!
                  </span>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setContributeGoalId(goal.id)}
                    icon={<Coins className="w-3.5 h-3.5" />}
                    className="w-full text-xs"
                  >
                    Add Deposit
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* New Goal Modal */}
      <Modal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Create Savings Goal"
        description="Set a target amount and deadline for your upcoming student objective."
      >
        <form onSubmit={handleCreateGoal} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
              Goal Title
            </label>
            <input
              type="text"
              placeholder="e.g. Laptop Upgrade, Semester Trek, GRE Prep"
              value={goalTitle}
              onChange={(e) => setGoalTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                Target Amount (₹)
              </label>
              <input
                type="number"
                placeholder="e.g. 50000"
                value={goalTarget}
                onChange={(e) => setGoalTarget(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                Target Date
              </label>
              <input
                type="date"
                value={goalDate}
                onChange={(e) => setGoalDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
              Category
            </label>
            <select
              value={goalCategory}
              onChange={(e) => setGoalCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
            >
              <option value="Tech & Hardware">Tech & Hardware</option>
              <option value="Travel & Vacation">Travel & Vacation</option>
              <option value="Certifications & Courses">Certifications & Courses</option>
              <option value="Emergency Reserve">Emergency Reserve</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
              Notes <span className="text-[var(--color-text-muted)]">(Optional)</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Target refurbished M2 MacBook by mid-term"
              value={goalNotes}
              onChange={(e) => setGoalNotes(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2 border-t border-[var(--color-border)]">
            <Button variant="ghost" size="sm" type="button" onClick={() => setIsCreateOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit">
              Save Goal
            </Button>
          </div>
        </form>
      </Modal>

      {/* Contribute Deposit Modal */}
      <Modal
        isOpen={!!contributeGoalId}
        onClose={() => setContributeGoalId(null)}
        title={`Add Savings to: ${selectedGoalForContribution?.title ?? 'Goal'}`}
        description="Allocate spare funds from your monthly buffer towards this target."
        maxWidth="max-w-sm"
      >
        <form onSubmit={handleAddContribution} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
              Deposit Amount (₹)
            </label>
            <input
              type="number"
              placeholder="e.g. 1500"
              value={contributionAmount}
              onChange={(e) => setContributionAmount(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2 border-t border-[var(--color-border)]">
            <Button variant="ghost" size="sm" type="button" onClick={() => setContributeGoalId(null)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit">
              Confirm Deposit
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
