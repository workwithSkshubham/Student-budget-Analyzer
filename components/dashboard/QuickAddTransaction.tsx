'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { PlusCircle, CheckCircle2, AlertTriangle, ShieldAlert, ArrowUpRight } from 'lucide-react';
import { useApp } from '@/lib/AppContext';
import { TransactionCategory, PaymentMethod } from '@/types';

const presets: { label: string; title: string; amount: number; category: TransactionCategory; method: PaymentMethod }[] = [
  { label: 'Chai & Snacks ₹40', title: 'Campus Canteen Chai & Samosa', amount: 40, category: 'Food & Dining', method: 'UPI' },
  { label: 'Mess Meal ₹120', title: 'Mess Lunch / Dinner Plate', amount: 120, category: 'Food & Dining', method: 'UPI' },
  { label: 'Metro Ride ₹60', title: 'Delhi Metro Commute', amount: 60, category: 'Travel & Transit', method: 'UPI' },
  { label: 'Xerox / Notes ₹90', title: 'Lecture Notes & Printout', amount: 90, category: 'Academic & Books', method: 'Cash' },
];

const categories: TransactionCategory[] = [
  'Food & Dining',
  'Rent & Hostel',
  'Academic & Books',
  'Travel & Transit',
  'Entertainment & Social',
  'Personal Care & Health',
  'Utilities & Subscriptions',
  'Miscellaneous',
];

const paymentMethods: PaymentMethod[] = ['UPI', 'Cash', 'Debit Card', 'Credit Card', 'Net Banking'];

export function QuickAddTransaction() {
  const { addTransaction, paymentLimits, connectedApps, formatCurrency } = useApp();

  const [type, setType] = useState<'expense' | 'income'>('expense');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<TransactionCategory>('Food & Dining');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [appSource, setAppSource] = useState('Google Pay');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const parsedAmount = parseFloat(amount) || 0;
  const todaySpentTotal = connectedApps.reduce((acc, a) => acc + a.dailySpent, 0);
  const monthSpentTotal = connectedApps.reduce((acc, a) => acc + a.monthlySpent, 0);
  const overSingleLimit = type === 'expense' && parsedAmount > paymentLimits.perTransactionLimit;
  const overDailyLimit = type === 'expense' && todaySpentTotal + parsedAmount > paymentLimits.dailyLimit;
  const overMonthlyLimit = type === 'expense' && monthSpentTotal + parsedAmount > paymentLimits.monthlyLimit;
  const overAnyLimit = overSingleLimit || overDailyLimit || overMonthlyLimit;
  const connectedUpiApps = connectedApps.filter((a) => a.connected);

  const applyPreset = (p: (typeof presets)[number]) => {
    setType('expense');
    setTitle(p.title);
    setAmount(String(p.amount));
    setCategory(p.category);
    setPaymentMethod(p.method);
    setError('');
    setSuccessMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!title.trim()) {
      setError('Please enter what you spent on or received.');
      return;
    }
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setError('Please enter an amount greater than ₹0.');
      return;
    }
    if (overAnyLimit && paymentLimits.blockOverLimit) {
      const reason = overSingleLimit
        ? `${formatCurrency(parsedAmount)} exceeds your ${formatCurrency(paymentLimits.perTransactionLimit)} per-transaction limit.`
        : overDailyLimit
        ? `Daily spend would reach ${formatCurrency(todaySpentTotal + parsedAmount)}, exceeding your ${formatCurrency(paymentLimits.dailyLimit)} daily limit.`
        : `Monthly spend would reach ${formatCurrency(monthSpentTotal + parsedAmount)}, exceeding your ${formatCurrency(paymentLimits.monthlyLimit)} monthly cap.`;
      setError(`Blocked by Payment Guardrail: ${reason}`);
      return;
    }

    addTransaction({
      title: title.trim(),
      amount: parsedAmount,
      category,
      type,
      paymentMethod,
      appSource: paymentMethod === 'UPI' ? appSource : undefined,
      date,
      notes: notes.trim() || undefined,
    });

    setSuccessMsg(`Added "${title.trim()}" (${formatCurrency(parsedAmount)})`);
    setTitle('');
    setAmount('');
    setNotes('');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-card-border)] p-5 sm:p-6 space-y-5"
    >
      {/* Header & Expense/Income Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--color-border)]">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold text-[var(--color-text-contrast)]">
              Add Transaction
            </h2>
            <span className="sample-badge">Quick Entry</span>
          </div>
          <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
            Pick a campus preset or enter your UPI / cash spend below.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-1 bg-[var(--color-surface)] border border-[var(--color-border)] p-1 rounded-xl text-xs font-medium self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setType('expense')}
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              type === 'expense'
                ? 'bg-[var(--color-negative-bg)] text-[var(--color-negative)] border border-[var(--color-negative)]/25 font-semibold'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
            }`}
          >
            Expense (-)
          </button>
          <button
            type="button"
            onClick={() => setType('income')}
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              type === 'income'
                ? 'bg-[var(--color-positive-bg)] text-[var(--color-positive)] border border-[var(--color-positive)]/25 font-semibold'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
            }`}
          >
            Income (+)
          </button>
        </div>
      </div>

      {/* 1-Click Campus Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-mono text-[var(--color-text-muted)] mr-1">
          Presets:
        </span>
        {presets.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => applyPreset(p)}
            className="text-[11px] px-2.5 py-1 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)]/40 transition-colors cursor-pointer"
          >
            + {p.label}
          </button>
        ))}
      </div>

      {/* Feedback banners */}
      <AnimatePresence mode="wait">
        {error && (
          <motion.div
            key="err"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="p-3 rounded-xl bg-[var(--color-negative-bg)] border border-[var(--color-negative)]/25 text-[var(--color-negative)] text-xs flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
            <Link href="/payments" className="underline font-semibold shrink-0 flex items-center gap-0.5">
              Edit Limits <ArrowUpRight className="w-3 h-3" />
            </Link>
          </motion.div>
        )}

        {!error && overAnyLimit && (
          <motion.div
            key="warn"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="p-3 rounded-xl bg-[var(--color-warning-bg)] border border-[var(--color-warning)]/25 text-[var(--color-warning)] text-xs flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>
                Heads up: this expense exceeds your configured {overSingleLimit ? 'per-transaction' : overDailyLimit ? 'daily' : 'monthly'} payment limit.
              </span>
            </div>
            <Link href="/payments" className="underline font-semibold shrink-0">
              Limits →
            </Link>
          </motion.div>
        )}

        {successMsg && (
          <motion.div
            key="ok"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="p-3 rounded-xl bg-[var(--color-positive-bg)] border border-[var(--color-positive)]/25 text-[var(--color-positive)] text-xs flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Form Grid */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
        <div className="lg:col-span-4">
          <label className="block text-[11px] font-medium text-[var(--color-text-secondary)] mb-1">
            Description *
          </label>
          <input
            type="text"
            placeholder={type === 'expense' ? 'e.g. Chai Point w/ Rohan' : 'e.g. Freelance UI Fix'}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-sm text-[var(--color-text-contrast)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)]/60"
          />
        </div>

        <div className="lg:col-span-2">
          <label className="block text-[11px] font-medium text-[var(--color-text-secondary)] mb-1">
            Amount (₹) *
          </label>
          <input
            type="number"
            min="1"
            step="any"
            placeholder="150"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-sm text-[var(--color-text-contrast)] placeholder-[var(--color-text-muted)] font-mono tabular-nums focus:outline-none focus:border-[var(--color-primary)]/60"
          />
        </div>

        <div className="lg:col-span-2">
          <label className="block text-[11px] font-medium text-[var(--color-text-secondary)] mb-1">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as TransactionCategory)}
            className="w-full px-3 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-sm text-[var(--color-text-contrast)] focus:outline-none focus:border-[var(--color-primary)]/60"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2">
          <label className="block text-[11px] font-medium text-[var(--color-text-secondary)] mb-1">
            Method
          </label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
            className="w-full px-3 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-sm text-[var(--color-text-contrast)] focus:outline-none focus:border-[var(--color-primary)]/60"
          >
            {paymentMethods.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2">
          <button
            type="submit"
            className="w-full h-[42px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[var(--color-primary)] text-[var(--color-text-on-primary)] text-xs font-semibold hover:bg-[var(--color-primary-hover)] transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            Add {type === 'expense' ? 'Expense' : 'Income'}
          </button>
        </div>

        {/* Second subtle row: Connected App (if UPI), Date, Optional Note */}
        {paymentMethod === 'UPI' && connectedUpiApps.length > 0 && (
          <div className="lg:col-span-3">
            <label className="block text-[11px] font-medium text-[var(--color-text-muted)] mb-1">
              Connected UPI App
            </label>
            <select
              value={appSource}
              onChange={(e) => setAppSource(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-xs text-[var(--color-text)] focus:outline-none focus:border-[var(--color-primary)]/60"
            >
              {connectedUpiApps.map((app) => (
                <option key={app.id} value={app.name}>
                  {app.name} ({app.handle})
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="lg:col-span-3">
          <label className="block text-[11px] font-medium text-[var(--color-text-muted)] mb-1">
            Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-xs text-[var(--color-text)] focus:outline-none focus:border-[var(--color-primary)]/60"
          />
        </div>

        <div className={paymentMethod === 'UPI' && connectedUpiApps.length > 0 ? 'lg:col-span-6' : 'lg:col-span-9'}>
          <label className="block text-[11px] font-medium text-[var(--color-text-muted)] mb-1">
            Note (Optional)
          </label>
          <input
            type="text"
            placeholder="e.g. Split with hostel roommates"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-xs text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)]/60"
          />
        </div>
      </form>
    </motion.section>
  );
}
