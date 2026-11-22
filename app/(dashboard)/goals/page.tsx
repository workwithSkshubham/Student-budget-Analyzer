'use client';

import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  Coins,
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
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-text-contrast)] tracking-tight">
            Student Savings Goals
          </h1>
          <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm mt-0.5 font-mono">
            Set and achieve financial targets for laptops, semester trips, certifications, and emergency funds
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => setIsCreateOpen(true)}
          icon={<Plus className="w-4 h-4" />}
        >
          Create New Goal
        </Button>
      </div>

      {/* Summary Stat Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-semibold text-[var(--color-text-muted)] font-mono uppercase">Total Saved Across Goals</span>
          <div className="text-2xl font-bold text-[var(--color-primary)] mt-1.5 font-mono">
            {formatCurrency(savingsTotal)}
          </div>
          <span className="text-[11px] text-[var(--color-text-secondary)] mt-1 block font-mono">
            Across {savingsGoals.length} targets
          </span>
        </Card>

        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-semibold text-[var(--color-text-muted)] font-mono uppercase">Cumulative Target Sum</span>
          <div className="text-2xl font-bold text-[var(--color-text-contrast)] mt-1.5 font-mono">
            {formatCurrency(savingsGoals.reduce((a, b) => a + b.targetAmount, 0))}
          </div>
          <span className="text-[11px] text-[var(--color-text-secondary)] mt-1 block font-mono">
            Target completion by mid-2027
          </span>
        </Card>

        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-semibold text-[var(--color-text-muted)] font-mono uppercase">Overall Progress</span>
          <div className="text-2xl font-bold text-[var(--color-accent)] mt-1.5 font-mono">
            {Math.round(
              (savingsTotal /
                savingsGoals.reduce((a, b) => a + b.targetAmount, 1)) *
                100
            )}
            %
          </div>
          <span className="text-[11px] text-[var(--color-positive)] font-medium mt-1 block font-mono">
            Healthy student trajectory
          </span>
        </Card>
      </div>

      {/* Goals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {savingsGoals.map((goal) => {
          const pct = Math.round((goal.currentAmount / goal.targetAmount) * 100);
          const remaining = Math.max(0, goal.targetAmount - goal.currentAmount);

          return (
            <Card
              key={goal.id}
              className="p-6 border-[var(--color-card-border)] bg-[var(--color-card)] flex flex-col justify-between hover:shadow-md transition-shadow relative group"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-[var(--color-primary)]">
                      {goal.category}
                    </span>
                    <h3 className="text-lg font-bold text-[var(--color-text-contrast)] mt-0.5">{goal.title}</h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge variant={pct >= 100 ? 'success' : 'navy'} size="sm">
                      {pct}%
                    </Badge>
                    <button
                      onClick={() => deleteSavingsGoal(goal.id)}
                      className="p-1 text-[var(--color-text-muted)] hover:text-[var(--color-negative)] rounded-md transition-colors cursor-pointer"
                      title="Delete goal"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {goal.notes && (
                  <p className="text-xs text-[var(--color-text-secondary)] mb-4 line-clamp-2">{goal.notes}</p>
                )}

                {/* Progress Bar */}
                <div className="space-y-1.5 my-4">
                  <div className="flex justify-between text-xs font-semibold text-[var(--color-text-contrast)] font-mono">
                    <span>Progress</span>
                    <span>
                      {formatCurrency(goal.currentAmount)} of {formatCurrency(goal.targetAmount)}
                    </span>
                  </div>
                  <ProgressBar
                    value={pct}
                    color={pct >= 100 ? 'bg-[var(--color-positive)]' : 'bg-[var(--color-primary)]'}
                    height="md"
                  />
                </div>

                <div className="flex items-center justify-between text-xs text-[var(--color-text-muted)] font-mono pt-1">
                  <span>Target: {goal.targetDate}</span>
                  <span>{remaining > 0 ? `${formatCurrency(remaining)} left` : 'Completed!'}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 mt-4 border-t border-[var(--color-border)] flex items-center justify-between gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setContributeGoalId(goal.id)}
                  icon={<Coins className="w-3.5 h-3.5" />}
                  className="w-full text-xs"
                >
                  Add Funds
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Add Contribution Modal */}
      {contributeGoalId && selectedGoalForContribution && (
        <Modal
          isOpen={true}
          onClose={() => setContributeGoalId(null)}
          title={`Add Funds: ${selectedGoalForContribution.title}`}
          description="Allocate money from your allowance or gig earnings to this goal."
          maxWidth="max-w-sm"
        >
          <form onSubmit={handleAddContribution} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                Contribution Amount (₹)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-[var(--color-text-muted)] font-mono text-sm">
                  ₹
                </span>
                <input
                  type="number"
                  min="50"
                  step="50"
                  required
                  placeholder="500"
                  value={contributionAmount}
                  onChange={(e) => setContributionAmount(e.target.value)}
                  className="w-full pl-8 pr-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)] font-mono"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-[var(--color-border)]">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setContributeGoalId(null)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Confirm Contribution
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {/* Create New Goal Modal */}
      {isCreateOpen && (
        <Modal
          isOpen={true}
          onClose={() => setIsCreateOpen(false)}
          title="Create New Savings Goal"
          description="Ring-fence a dedicated fund for a tech upgrade, exam fee, or campus event."
        >
          <form onSubmit={handleCreateGoal} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                Goal Title
              </label>
              <input
                type="text"
                required
                placeholder="e.g. M2 MacBook Air, Cloud Exam, Goa Trip"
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
                <div className="relative">
                  <span className="absolute left-3.5 top-2.5 text-[var(--color-text-muted)] font-mono text-sm">
                    ₹
                  </span>
                  <input
                    type="number"
                    min="500"
                    step="500"
                    required
                    placeholder="10000"
                    value={goalTarget}
                    onChange={(e) => setGoalTarget(e.target.value)}
                    className="w-full pl-8 pr-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)] font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                  Target Date
                </label>
                <input
                  type="date"
                  value={goalDate}
                  onChange={(e) => setGoalDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)] font-mono"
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
                <option value="Academic & Certifications">Academic & Certifications</option>
                <option value="Emergency Reserve">Emergency Reserve</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                Notes (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Save ₹2,500/month from weekend freelancing"
                value={goalNotes}
                onChange={(e) => setGoalNotes(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-xs focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-[var(--color-border)]">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setIsCreateOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Create Goal
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
