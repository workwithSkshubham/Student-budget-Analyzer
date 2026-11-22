'use client';

import React from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { AlertTriangle, Calendar, Sparkles } from 'lucide-react';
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
      actionLabel: 'Review Budget',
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
      color: 'text-[var(--color-accent)] bg-[var(--color-accent)]/15 border-[var(--color-accent)]/30',
    },
    {
      id: 'n-3',
      type: 'savings',
      title: 'Savings Milestone Achieved',
      time: '3 days ago',
      message:
        'Your Coding Laptop Upgrade goal has surpassed 60% completion (₹34,000 / ₹55,000).',
      actionLink: '/goals',
      actionLabel: 'View Goal',
      icon: Sparkles,
      color: 'text-[var(--color-primary)] bg-[var(--color-primary)]/15 border-[var(--color-primary)]/30',
    },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Student Notifications & Alerts"
      description="Smart warnings, upcoming deadlines, and savings achievements."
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
                <div className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center border ${n.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-[var(--color-text-contrast)]">{n.title}</h5>
                    <span className="text-[10px] text-[var(--color-text-muted)] font-mono">{n.time}</span>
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
            Dismiss All Notifications
          </Button>
        </div>
      </div>
    </Modal>
  );
}
