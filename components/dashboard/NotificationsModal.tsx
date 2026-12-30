'use client';

import React from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { AlertTriangle, Calendar, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useApp } from '@/lib/AppContext';
import { DAYS_LEFT, formatDate, percent } from '@/lib/finance';

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  dismissed: boolean;
  onDismiss: () => void;
}

export function NotificationsModal({ isOpen, onClose, dismissed, onDismiss }: NotificationsModalProps) {
  const { budgetCategories, academicExpenses, savingsGoals, formatCurrency } = useApp();
  const food = budgetCategories.find((c) => c.category === 'Food & Dining');
  const nextFee = academicExpenses
    .filter((e) => e.status === 'Upcoming' && e.category === 'Tuition & College Fees')
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))[0];
  const goal = savingsGoals[0];

  const notifications = [
    food && percent(food.spent, food.allocated) >= 75 && {
      id: 'n-1',
      title: 'Food & Dining Budget Alert',
      time: 'This month',
      message: `You have spent ${percent(food.spent, food.allocated)}% of your monthly food allocation. ${formatCurrency(Math.max(0, food.allocated - food.spent))} remains for the last ${DAYS_LEFT} days of November.`,
      actionLink: '/budget',
      actionLabel: 'Review Food Limit',
      icon: AlertTriangle,
      color: 'text-[var(--color-warning)] bg-[var(--color-warning-bg)] border-[var(--color-warning)]/30',
    },
    nextFee && {
      id: 'n-2',
      title: 'Upcoming Semester Commitment',
      time: `Due ${formatDate(nextFee.dueDate)}`,
      message: `${nextFee.title} of ${formatCurrency(nextFee.amount)} is scheduled for ${formatDate(nextFee.dueDate)}.`,
      actionLink: '/planner',
      actionLabel: 'Open Planner',
      icon: Calendar,
      color: 'text-[var(--color-primary)] bg-[var(--color-surface)] border-[var(--color-border)]',
    },
    goal && {
      id: 'n-3',
      title: 'Savings Milestone',
      time: 'Latest',
      message: `Your ${goal.title} goal has reached ${percent(goal.currentAmount, goal.targetAmount)}% (${formatCurrency(goal.currentAmount)} / ${formatCurrency(goal.targetAmount)}).`,
      actionLink: '/goals',
      actionLabel: 'View Goal',
      icon: CheckCircle2,
      color: 'text-[var(--color-positive)] bg-[var(--color-positive-bg)] border-[var(--color-positive)]/30',
    },
  ].filter((n) => !!n);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Student Alerts"
      description="Reminders on budget thresholds, upcoming fees, and savings targets."
      maxWidth="max-w-md"
    >
      <div className="space-y-3">
        {(dismissed || notifications.length === 0) && (
          <p className="py-6 text-center text-xs text-[var(--color-text-secondary)]">You&apos;re all caught up.</p>
        )}
        {!dismissed && notifications.map((n) => {
          const Icon = n.icon;
          return (
            <div
              key={n.id}
              className="p-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-elevated)] transition-colors space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center border shrink-0 ${n.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-[var(--color-text-contrast)]">{n.title}</h5>
                    <span className="text-[10px] text-[var(--color-text-muted)]">{n.time}</span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">{n.message}</p>

              <div className="pt-1 flex justify-end">
                <Link
                  href={n.actionLink}
                  onClick={onClose}
                  className="text-xs font-semibold text-[var(--color-primary)] hover:underline"
                >
                  {n.actionLabel} →
                </Link>
              </div>
            </div>
          );
        })}

        <div className="pt-2 text-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              onDismiss();
              onClose();
            }}
            className="text-xs"
          >
            Dismiss All
          </Button>
        </div>
      </div>
    </Modal>
  );
}
