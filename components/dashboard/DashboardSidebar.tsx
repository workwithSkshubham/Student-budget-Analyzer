'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Receipt,
  PieChart,
  BarChart3,
  Target,
  GraduationCap,
  Bot,
  Settings,
  Wallet,
} from 'lucide-react';
import { useApp } from '@/lib/AppContext';

interface DashboardSidebarProps {
  onCloseMobile?: () => void;
}

export function DashboardSidebar({ onCloseMobile }: DashboardSidebarProps) {
  const pathname = usePathname();
  const { userProfile, remainingBalance, formatCurrency } = useApp();

  const navItems = [
    { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Transactions', href: '/transactions', icon: Receipt },
    { label: 'My Budget', href: '/budget', icon: PieChart },
    { label: 'Analytics', href: '/analytics', icon: BarChart3 },
    { label: 'Savings Goals', href: '/goals', icon: Target },
    { label: 'Year Planner', href: '/planner', icon: GraduationCap },
    { label: 'AI Assistant', href: '/assistant', icon: Bot, badge: 'Smart' },
    { label: 'Settings', href: '/settings', icon: Settings },
  ];

  const isActive = (href: string) => {
    return pathname === href;
  };

  return (
    <aside className="w-64 h-full bg-[var(--color-surface)] text-[var(--color-text)] flex flex-col justify-between border-r border-[var(--color-border)] shadow-xl select-none">
      {/* Brand & Workspace Info */}
      <div>
        <div className="p-5 border-b border-[var(--color-border)]">
          <Link href="/dashboard" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)] text-[var(--color-text-on-primary)] flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <span className="text-base font-black text-[var(--color-text-contrast)] tracking-tight block leading-tight">
                Student Budget<span className="text-[var(--color-primary)]">.</span>
              </span>
              <span className="text-[10px] text-[var(--color-text-secondary)] font-mono font-medium block">
                FinTech Workspace
              </span>
            </div>
          </Link>
        </div>

        {/* Quick User Snapshot in Sidebar */}
        <div className="px-5 py-4 border-b border-[var(--color-border)] bg-[var(--color-card)]">
          <div className="flex items-center justify-between text-xs mb-1 font-mono">
            <span className="text-[var(--color-text-muted)]">Available Funds</span>
            <span className="text-[var(--color-primary)] font-bold">{formatCurrency(remainingBalance)}</span>
          </div>
          <span className="text-[11px] text-[var(--color-text-secondary)] truncate block font-sans">
            {userProfile.livingArrangement}
          </span>
        </div>

        {/* Navigation List */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onCloseMobile}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-sm'
                    : 'text-[var(--color-text)] hover:text-[var(--color-text-contrast)] hover:bg-[var(--color-surface-elevated)]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${active ? 'text-[var(--color-text-on-primary)]' : 'text-[var(--color-primary)]'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold uppercase ${
                      active ? 'bg-black/20 text-current' : 'bg-[var(--color-accent)]/20 text-[var(--color-accent)]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer info */}
      <div className="p-4 border-t border-[var(--color-border)] text-xs text-[var(--color-text-muted)] font-mono">
        <div className="flex justify-between items-center">
          <span>TERM 2026 // LIVE</span>
          <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] animate-pulse" />
        </div>
      </div>
    </aside>
  );
}
