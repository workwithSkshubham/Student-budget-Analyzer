'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Wallet,
  TrendingDown,
  TrendingUp,
  ArrowRight,
  PlusCircle,
  Repeat,
  AlertTriangle,
  Lightbulb,
  Calendar,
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

  // Safe to spend today (8 days remaining in November)
  const daysRemaining = 8;
  const safeDailySpend = Math.max(0, Math.round(remainingBalance / daysRemaining));

  // Food category status
  const foodCategory = budgetCategories.find((c) => c.category === 'Food & Dining');
  const foodPct = foodCategory && foodCategory.allocated > 0
    ? Math.round((foodCategory.spent / foodCategory.allocated) * 100)
    : 89;
  const foodRemaining = foodCategory ? Math.max(0, foodCategory.allocated - foodCategory.spent) : 495;

  return (
    <div className="space-y-6">
      {/* Top Welcome & Quick Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-medium text-[var(--color-primary)] tracking-wide">
              Student Overview
            </span>
            <span className="sample-badge">[Sample data]</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-contrast)] tracking-tight mt-1">
            Welcome back, {userProfile.name.split(' ')[0]}
          </h1>
          <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm mt-0.5">
            {userProfile.livingArrangement} • {userProfile.academicYear} • November 2026
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsAddOpen(true)}
            icon={<PlusCircle className="w-4 h-4" />}
          >
            Add Expense
          </Button>
          <Link href="/assistant">
            <Button
              variant="outline"
              size="sm"
              icon={<Lightbulb className="w-4 h-4 text-[var(--color-primary)]" />}
            >
              Smart Tips
            </Button>
          </Link>
        </div>
      </div>

      {/* DASHBOARD HERO: Safe to spend today card */}
      <Card className="p-6 bg-gradient-to-br from-[var(--color-card)] via-[var(--color-surface)] to-[var(--color-card)] border-[var(--color-card-border)] relative overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
                Safe to spend today
              </span>
              <span className="sample-badge">[Sample data]</span>
            </div>
            <div className="text-4xl sm:text-5xl font-extrabold text-[var(--color-text-contrast)] tabular-nums font-mono tracking-tight">
              {formatCurrency(safeDailySpend)}
              <span className="text-base sm:text-lg font-normal text-[var(--color-text-secondary)] ml-1.5 font-sans">
                / day
              </span>
            </div>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Based on <span className="font-semibold text-[var(--color-text-contrast)] tabular-nums">{formatCurrency(remainingBalance)}</span> remaining out of your <span className="font-semibold text-[var(--color-text-contrast)] tabular-nums">{formatCurrency(totalIncome)}</span> monthly allowance.
            </p>
          </div>

          <div className="md:col-span-5 grid grid-cols-2 gap-3 pt-2 md:pt-0 md:border-l md:border-[var(--color-border)] md:pl-6">
            <div className="p-3.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
              <div className="flex items-center gap-1.5 text-xs text-[var(--color-text-secondary)]">
                <Calendar className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                <span>Days Left</span>
              </div>
              <div className="text-xl font-bold text-[var(--color-text-contrast)] mt-1 tabular-nums">
                {daysRemaining} days
              </div>
              <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5">
                in November
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
              <div className="flex items-center gap-1.5 text-xs text-[var(--color-text-secondary)]">
                <Wallet className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                <span>Budget Spent</span>
              </div>
              <div className="text-xl font-bold text-[var(--color-text-contrast)] mt-1 tabular-nums">
                {budgetUtilization}%
              </div>
              <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5">
                {formatCurrency(totalExpenses)} used
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* FOOD BUDGET WARNING CARD (High Priority: 52.8% spend most on food) */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[var(--color-warning-bg)] border border-[var(--color-warning)]/30 text-[var(--color-text-contrast)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-[var(--color-warning)]/15 text-[var(--color-warning)] flex items-center justify-center shrink-0 mt-0.5">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-[var(--color-text-contrast)]">
                Food & Dining limit alert ({foodPct}% spent)
              </h4>
              <Badge variant="amber" size="sm">Attention</Badge>
            </div>
            <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] mt-0.5 leading-relaxed">
              You have <span className="font-semibold text-[var(--color-text-contrast)] tabular-nums">{formatCurrency(foodRemaining)}</span> remaining with {daysRemaining} days left.
              Opting for hostel mess or home-cooked dinners saves ~₹500 vs food delivery apps.
            </p>
          </div>
        </div>

        <Link href="/budget" className="shrink-0">
          <Button variant="outline" size="sm" className="w-full sm:w-auto text-xs">
            Adjust Food Limit
          </Button>
        </Link>
      </div>

      {/* Row 1: Key Financial Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Available Funds */}
        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[var(--color-text-secondary)]">Monthly Allowance</span>
            <div className="w-8 h-8 rounded-lg bg-[var(--color-positive-bg)] text-[var(--color-positive)] flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[var(--color-text-contrast)] mt-2 tabular-nums">
            {formatCurrency(totalIncome)}
          </div>
          <div className="text-[11px] text-[var(--color-text-muted)] mt-1">
            Deposit from parents + campus work
          </div>
        </Card>

        {/* Total Expenses */}
        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[var(--color-text-secondary)]">Total Spent</span>
            <div className="w-8 h-8 rounded-lg bg-[var(--color-negative-bg)] text-[var(--color-negative)] flex items-center justify-center">
              <TrendingDown className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[var(--color-negative)] mt-2 tabular-nums">
            {formatCurrency(totalExpenses)}
          </div>
          <div className="text-[11px] text-[var(--color-text-muted)] mt-1">
            {budgetUtilization}% of monthly budget
          </div>
        </Card>

        {/* Remaining Balance */}
        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[var(--color-text-secondary)]">Remaining Balance</span>
            <div className="w-8 h-8 rounded-lg bg-[var(--color-surface)] text-[var(--color-primary)] flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[var(--color-primary)] mt-2 tabular-nums">
            {formatCurrency(remainingBalance)}
          </div>
          <div className="text-[11px] text-[var(--color-positive)] font-medium mt-1">
            Safe pace: ~₹{safeDailySpend}/day
          </div>
        </Card>

        {/* Total Saved */}
        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[var(--color-text-secondary)]">Savings Targets</span>
            <div className="w-8 h-8 rounded-lg bg-[var(--color-surface)] text-[var(--color-accent)] flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[var(--color-accent)] mt-2 tabular-nums">
            {formatCurrency(savingsTotal)}
          </div>
          <div className="text-[11px] text-[var(--color-text-muted)] mt-1">
            Across {savingsGoals.length} student goals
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
                  Monthly Budget Categories
                </h3>
                <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">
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
                        <span className="font-medium text-[var(--color-text-contrast)]">{cat.category}</span>
                      </div>
                      <div className="flex items-center gap-2 tabular-nums font-mono">
                        <span className="text-[var(--color-text-secondary)]">
                          {formatCurrency(cat.spent)} / {formatCurrency(cat.allocated)}
                        </span>
                        <span
                          className={`font-semibold ${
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

        {/* Right Column: Tips & Recurring Bills */}
        <div className="lg:col-span-4 space-y-4">
          {/* Smart Tips Card */}
          <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-surface)]">
            <div className="flex items-center gap-2 text-[var(--color-primary)] font-semibold text-xs mb-2">
              <Lightbulb className="w-4 h-4" />
              <span>Smart Tips (Rule-Based Demo)</span>
            </div>
            <h4 className="font-bold text-[var(--color-text-contrast)] text-sm mb-1.5">
              Hostel Mess vs Dining Out
            </h4>
            <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
              Food & Dining is at 89% of its limit. Using your prepaid hostel mess plan for the remaining 8 days keeps your month safely under budget.
            </p>
            <div className="mt-3 pt-3 border-t border-[var(--color-border)]">
              <Link href="/assistant">
                <span className="text-xs font-semibold text-[var(--color-primary)] hover:underline flex items-center gap-1">
                  View all student tips <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
          </Card>

          {/* Upcoming Fixed Recurring Bills */}
          <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Repeat className="w-4 h-4 text-[var(--color-text-muted)]" />
                <h4 className="font-bold text-[var(--color-text-contrast)] text-sm">Upcoming Bills</h4>
              </div>
              <Badge variant="default" size="sm">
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
                    <span className="font-medium text-[var(--color-text-contrast)] block">
                      {bill.title}
                    </span>
                    <span className="text-[10px] text-[var(--color-text-muted)]">
                      Due: {bill.dueDate} • {bill.category}
                    </span>
                  </div>
                  <span className="font-mono font-bold text-[var(--color-negative)] tabular-nums">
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
              Recent Transactions
            </h3>
            <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">
              Last 5 logged expenses and allowance deposits
            </p>
          </div>
          <Link href="/transactions">
            <Button variant="outline" size="sm" className="text-xs">
              View All ({transactions.length}) →
            </Button>
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-[var(--color-text-muted)] uppercase tracking-wider font-medium">
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Description</th>
                <th className="pb-3 font-medium">Category</th>
                <th className="pb-3 font-medium">Payment Method</th>
                <th className="pb-3 font-medium text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {recentTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-[var(--color-surface)] transition-colors">
                  <td className="py-3 text-[var(--color-text-muted)] whitespace-nowrap">{tx.date}</td>
                  <td className="py-3 font-medium text-[var(--color-text-contrast)]">{tx.title}</td>
                  <td className="py-3">
                    <Badge variant="default" size="sm">
                      {tx.category}
                    </Badge>
                  </td>
                  <td className="py-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium ${
                      tx.paymentMethod === 'UPI'
                        ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]'
                        : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] border border-[var(--color-border)]'
                    }`}>
                      {tx.paymentMethod}
                    </span>
                  </td>
                  <td
                    className={`py-3 text-right font-mono font-bold whitespace-nowrap tabular-nums ${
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
