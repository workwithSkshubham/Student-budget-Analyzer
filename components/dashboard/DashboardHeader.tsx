'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Menu,
  Bell,
  PlusCircle,
  Calendar,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useApp } from '@/lib/AppContext';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { AddTransactionModal } from './AddTransactionModal';
import { NotificationsModal } from './NotificationsModal';

interface DashboardHeaderProps {
  onOpenMobileMenu: () => void;
}

export function DashboardHeader({ onOpenMobileMenu }: DashboardHeaderProps) {
  const { userProfile, remainingBalance, formatCurrency } = useApp();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 h-16 bg-[var(--color-surface)]/95 backdrop-blur-md border-b border-[var(--color-border)] px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all">
        {/* Left Side: Mobile Menu Button & Context Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileMenu}
            className="lg:hidden p-2 text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)] rounded-lg cursor-pointer border border-[var(--color-border)]"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden sm:flex items-center gap-2 text-xs text-[var(--color-text-secondary)] font-mono font-medium">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[var(--color-primary)]" />
              November 2026 Academic Term
            </span>
            <span>•</span>
            <span className="text-[var(--color-text-contrast)] font-bold">{userProfile.college.split(',')[0]}</span>
          </div>
        </div>

        {/* Right Side: Quick Add, Balance Badge, Theme Toggle, Notifications, Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme Toggle Button */}
          <ThemeToggle />

          {/* Quick Balance Pill */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[var(--color-card)] border border-[var(--color-border)] text-xs font-mono">
            <span className="text-[var(--color-text-muted)]">Safe Balance:</span>
            <span className="font-bold text-[var(--color-primary)]">{formatCurrency(remainingBalance)}</span>
          </div>

          {/* Quick Action: Log Transaction */}
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsAddModalOpen(true)}
            icon={<PlusCircle className="w-4 h-4" />}
            className="text-xs sm:text-sm py-2 px-3 sm:px-3.5"
          >
            <span className="hidden xs:inline">Add Expense</span>
            <span className="xs:hidden">Add</span>
          </Button>

          {/* Notification Button */}
          <button
            onClick={() => setIsNotifOpen(true)}
            className="relative p-2 text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-xl transition-colors cursor-pointer"
            aria-label="View notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[var(--color-accent)] ring-2 ring-[var(--color-surface)]" />
          </button>

          {/* User Profile Mini Badge */}
          <Link
            href="/settings"
            className="flex items-center gap-2 pl-1 sm:pl-2 border-l border-[var(--color-border)]"
          >
            <div className="w-8 h-8 rounded-full bg-[var(--color-primary)] text-[var(--color-text-on-primary)] flex items-center justify-center font-bold text-xs shadow-xs">
              {userProfile.name.charAt(0)}
            </div>
            <div className="hidden xl:block text-left">
              <span className="text-xs font-bold text-[var(--color-text-contrast)] block leading-tight">
                {userProfile.name}
              </span>
              <span className="text-[10px] text-[var(--color-text-secondary)] block leading-tight font-mono">
                {userProfile.academicYear}
              </span>
            </div>
          </Link>
        </div>
      </header>

      {/* Reusable Modals */}
      <AddTransactionModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
      <NotificationsModal
        isOpen={isNotifOpen}
        onClose={() => setIsNotifOpen(false)}
      />
    </>
  );
}
