'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Wallet,
  TrendingDown,
  TrendingUp,
  ArrowRight,
  Sparkles,
  PlusCircle,
  Repeat,
  ShieldCheck,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useApp } from '@/lib/AppContext';
import { AddTransactionModal } from '@/components/dashboard/AddTransactionModal';
import { upcomingRecurringBills } from '@/lib/data';

export default function DashboardOverviewPage() {
  const {
    userProfile,
    transactions,
    budgetCategories,
    savingsGoals,
    totalIncome,
    totalExpenses,
    remainingBalance,
    totalBudgetLimit,
    savingsTotal,
    formatCurrency,
  } = useApp();

  const [isAddOpen, setIsAddOpen] = useState(false);

  // Utilization calculation
  const budgetUtilization = Math.round((totalExpenses / totalBudgetLimit) * 100) || 0;
  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Top Welcome & Quick Action Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 text-[var(--color-text)] shadow-xs">
        <div>
          <span className="text-xs uppercase font-mono font-bold text-[var(--color-primary)] tracking-wider">
            STUDENT TELEMETRY OVERVIEW
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-text-contrast)] tracking-tight mt-1">
            Welcome back, {userProfile.name.split(' ')[0]} 👋
          </h1>
          <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm mt-1 font-mono">
            {userProfile.livingArrangement} • {userProfile.academicYear} • November 2026 Term
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsAddOpen(true)}
            icon={<PlusCircle className="w-4 h-4" />}
          >
            Add Transaction
          </Button>
          <Link href="/assistant">
            <Button
              variant="outline"
              size="sm"
              icon={<Sparkles className="w-4 h-4 text-[var(--color-primary)]" />}
            >
              Ask AI Advisor
            </Button>
          </Link>
        </div>
      </div>

      {/* Row 1: Key Financial Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Available Funds */}
        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--color-text-muted)] font-mono uppercase">Allowance / Inflows</span>
            <div className="w-8 h-8 rounded-lg bg-[var(--color-positive-bg)] text-[var(--color-positive)] flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[var(--color-text-contrast)] mt-2">
            {formatCurrency(totalIncome)}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-[var(--color-text-secondary)] mt-1 font-mono">
            <span>Parent deposit + gigs</span>
          </div>
        </Card>

        {/* Total Expenses */}
        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--color-text-muted)] font-mono uppercase">Month Outflows</span>
            <div className="w-8 h-8 rounded-lg bg-[var(--color-negative-bg)] text-[var(--color-negative)] flex items-center justify-center">
              <TrendingDown className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[var(--color-negative)] mt-2">
            {formatCurrency(totalExpenses)}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-[var(--color-text-secondary)] mt-1 font-mono">
            <span>{budgetUtilization}% of monthly budget</span>
          </div>
        </Card>

        {/* Remaining Balance */}
        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--color-text-muted)] font-mono uppercase">Remaining Buffer</span>
            <div className="w-8 h-8 rounded-lg bg-[var(--color-surface)] text-[var(--color-primary)] flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[var(--color-primary)] mt-2">
            {formatCurrency(remainingBalance)}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-[var(--color-positive)] font-medium mt-1 font-mono">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Safe: ~₹764/day left</span>
          </div>
        </Card>

        {/* Total Saved */}
        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--color-text-muted)] font-mono uppercase">Saved in Goals</span>
            <div className="w-8 h-8 rounded-lg bg-[var(--color-surface)] text-[var(--color-accent)] flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[var(--color-accent)] mt-2">
            {formatCurrency(savingsTotal)}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-[var(--color-accent)] font-medium mt-1 font-mono">
            <span>Across {savingsGoals.length} student targets</span>
          </div>
        </Card>
      </div>

      {/* Row 2: Budget Progress & Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Spending Breakdown by Category */}
        <div className="lg:col-span-8">
          <Card className="p-6 border-[var(--color-card-border)] bg-[var(--color-card)]">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-base font-bold text-[var(--color-text-contrast)]">
                  Monthly Category Allocations
                </h3>
                <p className="text-xs text-[var(--color-text-secondary)] mt-0.5 font-mono">
                  Track actual spent versus your monthly student budget limit
                </p>
              </div>
              <Link href="/budget">
                <Button variant="ghost" size="sm" className="text-xs text-[var(--color-primary)]">
                  Manage Limits →
                </Button>
              </Link>
            </div>

            <div className="space-y-4">
              {budgetCategories.map((cat) => {
                const pct = cat.allocated > 0 ? Math.round((cat.spent / cat.allocated) * 100) : 0;
                const isOver = pct >= 100;
                const isWarning = pct >= 85 && !isOver;

                return (
                  <div key={cat.category} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: cat.color }}
                        />
                        <span className="font-semibold text-[var(--color-text-contrast)]">{cat.category}</span>
                      </div>
                      <div className="flex items-center gap-2 font-mono">
                        <span className="text-[var(--color-text-secondary)]">
                          {formatCurrency(cat.spent)} / {formatCurrency(cat.allocated)}
                        </span>
                        <span
                          className={`font-bold ${
                            isOver
                              ? 'text-[var(--color-negative)]'
                              : isWarning
                              ? 'text-[var(--color-warning)]'
                              : 'text-[var(--color-text-muted)]'
                          }`}
                        >
                          ({pct}%)
                        </span>
                      </div>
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
                      height="sm"
                    />
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Right Column: Intelligent Insights & Quick Alerts */}
        <div className="lg:col-span-4 space-y-4">
          {/* Smart AI Recommendation Card */}
          <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-surface)]">
            <div className="flex items-center gap-2 text-[var(--color-primary)] font-semibold text-xs mb-2">
              <Sparkles className="w-4 h-4" />
              <span className="font-mono uppercase">AI Pattern Insight</span>
            </div>
            <h4 className="font-bold text-[var(--color-text-contrast)] text-sm mb-1.5">
              Food & Mess Budget Utilization
            </h4>
            <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
              Your Food & Dining has consumed 89% of its ₹4,500 budget with 8 days remaining.
              Opting for the college hostel mess dinner over food delivery apps saves ~₹500.
            </p>
            <div className="mt-3 pt-3 border-t border-[var(--color-border)]">
              <Link href="/assistant">
                <span className="text-xs font-semibold text-[var(--color-primary)] hover:underline flex items-center gap-1">
                  Ask AI for customized saving plan <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
          </Card>

          {/* Upcoming Fixed Recurring Bills */}
          <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Repeat className="w-4 h-4 text-[var(--color-text-muted)]" />
                <h4 className="font-bold text-[var(--color-text-contrast)] text-sm">Upcoming Recurring</h4>
              </div>
              <Badge variant="navy" size="sm">
                Next 10 Days
              </Badge>
            </div>
            <div className="space-y-2.5">
              {upcomingRecurringBills.map((bill, index) => (
                <div
                  key={bill.title + index}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-xs"
                >
                  <div>
                    <span className="font-semibold text-[var(--color-text-contrast)] block">
                      {bill.title}
                    </span>
                    <span className="text-[10px] text-[var(--color-text-muted)] font-mono">
                      Due: {bill.dueDate} • {bill.category}
                    </span>
                  </div>
                  <span className="font-mono font-bold text-[var(--color-negative)]">
                    {formatCurrency(bill.amount)}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Row 3: Recent Transactions Quick View */}
      <Card className="p-6 border-[var(--color-card-border)] bg-[var(--color-card)]">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-[var(--color-text-contrast)]">
              Recent Campus Transactions
            </h3>
            <p className="text-xs text-[var(--color-text-secondary)] mt-0.5 font-mono">
              Last 5 logged expenses and allowance deposits
            </p>
          </div>
          <Link href="/transactions">
            <Button variant="outline" size="sm" className="text-xs">
              View All Ledger ({transactions.length}) →
            </Button>
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-[var(--color-text-muted)] font-mono uppercase">
                <th className="pb-3 font-semibold">Date</th>
                <th className="pb-3 font-semibold">Description</th>
                <th className="pb-3 font-semibold">Category</th>
                <th className="pb-3 font-semibold">Method</th>
                <th className="pb-3 font-semibold text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)] font-medium">
              {recentTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-[var(--color-surface)] transition-colors">
                  <td className="py-3 text-[var(--color-text-muted)] font-mono whitespace-nowrap">{tx.date}</td>
                  <td className="py-3 font-semibold text-[var(--color-text-contrast)]">{tx.title}</td>
                  <td className="py-3">
                    <Badge variant="default" size="sm">
                      {tx.category}
                    </Badge>
                  </td>
                  <td className="py-3 text-[var(--color-text-secondary)] font-mono">{tx.paymentMethod}</td>
                  <td
                    className={`py-3 text-right font-mono font-bold whitespace-nowrap ${
                      tx.type === 'income' ? 'text-[var(--color-positive)]' : 'text-[var(--color-negative)]'
                    }`}
                  >
                    {tx.type === 'income' ? '+' : '-'}
                    {formatCurrency(tx.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add Transaction Modal */}
      <AddTransactionModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} />
    </div>
  );
}
