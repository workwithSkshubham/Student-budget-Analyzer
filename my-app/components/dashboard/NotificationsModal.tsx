'use client';

import React from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { AlertTriangle, Calendar, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationsModal({ isOpen, onClose }: NotificationsModalProps) {
  const notifications = [
    {
      id: 'n-1',
      type: 'warning',
      title: 'Food & Dining Budget Alert',
      time: '2 hours ago',
      message:
        'You have spent 89% of your monthly food allocation. Only ₹495 remains for the last 8 days of November.',
      actionLink: '/budget',
      actionLabel: 'Review Food Limit',
      icon: AlertTriangle,
      color: 'text-[var(--color-warning)] bg-[var(--color-warning-bg)] border-[var(--color-warning)]/30',
    },
    {
      id: 'n-2',
      type: 'academic',
      title: 'Upcoming Semester Commitment',
      time: 'Yesterday',
      message:
        'Semester VI Tuition & Exam Fee of ₹42,000 is scheduled for January 10, 2027.',
      actionLink: '/planner',
      actionLabel: 'Open Planner',
      icon: Calendar,
      color: 'text-[var(--color-primary)] bg-[var(--color-surface)] border-[var(--color-border)]',
    },
    {
      id: 'n-3',
      type: 'savings',
      title: 'Savings Milestone',
      time: '3 days ago',
      message:
        'Your Coding Laptop Upgrade goal has reached 61% (₹34,000 / ₹55,000).',
      actionLink: '/goals',
      actionLabel: 'View Goal',
      icon: CheckCircle2,
      color: 'text-[var(--color-positive)] bg-[var(--color-positive-bg)] border-[var(--color-positive)]/30',
    },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Student Alerts"
      description="Reminders on budget thresholds, upcoming fees, and savings targets."
      maxWidth="max-w-md"
    >
      <div className="space-y-3">
        {notifications.map((n) => {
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
                <Link href={n.actionLink} onClick={onClose}>
                  <span className="text-xs font-semibold text-[var(--color-primary)] hover:underline">
                    {n.actionLabel} →
                  </span>
                </Link>
              </div>
            </div>
          );
        })}

        <div className="pt-2 text-center">
          <Button variant="ghost" size="sm" onClick={onClose} className="text-xs">
            Dismiss All
          </Button>
        </div>
      </div>
    </Modal>
  );
}
