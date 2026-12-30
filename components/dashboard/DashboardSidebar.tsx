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
  Lightbulb,
  Settings,
  Smartphone,
} from 'lucide-react';
import { useApp } from '@/lib/AppContext';

interface DashboardSidebarProps {
  onCloseMobile?: () => void;
}

const navItems = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Transactions', href: '/transactions', icon: Receipt },
  { label: 'Payment Apps', href: '/payments', icon: Smartphone },
  { label: 'Budget', href: '/budget', icon: PieChart },
  { label: 'Analytics', href: '/analytics', icon: BarChart3 },
  { label: 'Goals', href: '/goals', icon: Target },
  { label: 'Planner', href: '/planner', icon: GraduationCap },
  { label: 'AI Tips', href: '/assistant', icon: Lightbulb },
  { label: 'Settings', href: '/settings', icon: Settings },
];

export function DashboardSidebar({ onCloseMobile }: DashboardSidebarProps) {
  const pathname = usePathname();
  const { userProfile, remainingBalance, formatCurrency } = useApp();

  const isActive = (href: string) => pathname === href;

  return (
    <aside className="w-56 h-full bg-[var(--color-surface)] flex flex-col border-r border-[var(--color-border)] select-none">
      {/* Brand */}
      <div className="px-4 py-5 border-b border-[var(--color-border)]">
        <Link href="/dashboard" onClick={onCloseMobile} className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 rounded-lg bg-[var(--color-primary)] flex items-center justify-center group-hover:scale-105 transition-transform">
            <span className="text-[var(--color-text-on-primary)] font-black text-xs tracking-tighter">S</span>
          </div>
          <span className="text-sm font-semibold tracking-tight text-[var(--color-text-contrast)]">
            Spendly
          </span>
        </Link>
      </div>

      {/* Balance snapshot */}
      <div className="px-4 py-4 border-b border-[var(--color-border)]">
        <span className="text-[10px] uppercase tracking-widest text-[var(--color-text-muted)] font-medium block mb-1">
          Safe balance
        </span>
        <span
          
          className="text-lg font-bold text-[var(--color-primary)] tabular-nums font-mono tracking-tight"
        >
          {formatCurrency(remainingBalance)}
        </span>
        <span
          
          className="text-[11px] text-[var(--color-text-muted)] block mt-0.5 truncate"
        >
          {userProfile.livingArrangement}
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-2.5 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onCloseMobile}
              aria-current={active ? 'page' : undefined}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                active
                  ? 'bg-[var(--color-primary-dim)] text-[var(--color-primary)] border border-[var(--color-primary)]/20'
                  : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)]'
              }`}
            >
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  active ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-muted)]'
                }`}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-[var(--color-border)]">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-positive)] shrink-0" />
          <span className="text-[11px] text-[var(--color-text-muted)] truncate">
            Nov 2026 · Demo Active
          </span>
        </div>
      </div>
    </aside>
  );
}
