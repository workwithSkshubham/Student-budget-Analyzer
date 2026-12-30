'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, Bell, Plus } from 'lucide-react';
import { useApp } from '@/lib/AppContext';
import { AddTransactionModal } from './AddTransactionModal';
import { NotificationsModal } from './NotificationsModal';

interface DashboardHeaderProps {
  onOpenMobileMenu: () => void;
}

export function DashboardHeader({ onOpenMobileMenu }: DashboardHeaderProps) {
  const { userProfile, remainingBalance, formatCurrency } = useApp();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [alertsDismissed, setAlertsDismissed] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 h-14 shrink-0 bg-[var(--color-surface)]/90 backdrop-blur-xl border-b border-[var(--color-border)] px-5 flex items-center justify-between">
        {/* Left */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileMenu}
            className="lg:hidden p-1.5 text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors cursor-pointer"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-[var(--color-text-muted)]">
            <span className="text-[var(--color-text-secondary)] font-medium" >
              {userProfile.college.split(',')[0]}
            </span>
            <span>·</span>
            <span>Nov 2026</span>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2">
          {/* Balance pill */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--color-primary-dim)] border border-[var(--color-primary)]/15 text-[11px] font-mono">
            <span className="text-[var(--color-text-muted)]">Safe</span>
            <span className="font-bold text-[var(--color-primary)]">{formatCurrency(remainingBalance)}</span>
          </div>

          {/* Add expense */}
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-[var(--color-primary)] text-[var(--color-text-on-primary)] text-xs font-semibold hover:bg-[var(--color-primary-hover)] transition-all cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Add</span>
          </button>

          {/* Notifications */}
          <button
            onClick={() => setIsNotifOpen(true)}
            className="relative p-2 text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors cursor-pointer rounded-lg hover:bg-[var(--color-surface-elevated)]"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {!alertsDismissed && <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />}
          </button>

          {/* Avatar */}
          <Link
            href="/settings"
            aria-label="Profile settings"
            className="w-8 h-8 rounded-full bg-[var(--color-primary)] text-[var(--color-text-on-primary)] flex items-center justify-center font-bold text-xs hover:scale-105 transition-transform"
          >
            {userProfile.name.charAt(0)}
          </Link>
        </div>
      </header>

      <AddTransactionModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
      <NotificationsModal
        isOpen={isNotifOpen}
        onClose={() => setIsNotifOpen(false)}
        dismissed={alertsDismissed}
        onDismiss={() => setAlertsDismissed(true)}
      />
    </>
  );
}
