'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Smartphone,
  ShieldCheck,
  ShieldAlert,
  CheckCircle2,
  RefreshCw,
  Sliders,
  Zap,
  Power,
} from 'lucide-react';
import { useApp } from '@/lib/AppContext';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { TransactionCategory } from '@/types';
import { checkPaymentLimits, DEMO_TODAY, percent } from '@/lib/finance';

const simCategories: TransactionCategory[] = [
  'Food & Dining',
  'Travel & Transit',
  'Academic & Books',
  'Entertainment & Social',
  'Utilities & Subscriptions',
  'Miscellaneous',
];

export default function PaymentsPage() {
  const {
    connectedApps,
    paymentLimits,
    togglePaymentApp,
    toggleAppAutoSync,
    updatePaymentAppHandle,
    updatePaymentLimits,
    simulatePayment,
    transactions,
    formatCurrency,
  } = useApp();

  const [editingAppId, setEditingAppId] = useState<string | null>(null);
  const [handleDraft, setHandleDraft] = useState('');

  // Simulator state
  const firstConnected = connectedApps.find((a) => a.connected)?.id || connectedApps[0]?.id || '';
  const [pickedAppId, setSimAppId] = useState('');
  const simAppId = pickedAppId || firstConnected;
  const [simMerchant, setSimMerchant] = useState('Zomato — Late Night Meal');
  const [simAmount, setSimAmount] = useState('450');
  const [simCategory, setSimCategory] = useState<TransactionCategory>('Food & Dining');
  const [simResult, setSimResult] = useState<{ allowed: boolean; message: string } | null>(null);

  const connectedCount = connectedApps.filter((a) => a.connected).length;
  const totalDailySpent = connectedApps.reduce((acc, a) => acc + a.dailySpent, 0);
  const totalMonthlySpent = connectedApps.reduce((acc, a) => acc + a.monthlySpent, 0);

  const dailyPct = percent(totalDailySpent, paymentLimits.dailyLimit);
  const monthlyPct = percent(totalMonthlySpent, paymentLimits.monthlyLimit);

  const handleStartEdit = (id: string, currentHandle: string) => {
    setEditingAppId(id);
    setHandleDraft(currentHandle);
  };

  const handleSaveHandle = (id: string) => {
    if (handleDraft.trim()) {
      updatePaymentAppHandle(id, handleDraft.trim());
    }
    setEditingAppId(null);
  };

  const handleSimulate = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(simAmount) || 0;
    if (amt <= 0) {
      setSimResult({ allowed: false, message: 'Enter an amount greater than ₹0 to test.' });
      return;
    }

    const warning = checkPaymentLimits(amt, DEMO_TODAY, transactions, paymentLimits, formatCurrency);
    const res = simulatePayment(simAppId, simMerchant, amt, simCategory);
    if (res.allowed) {
      setSimResult({
        allowed: true,
        message: `Approved & synced ${formatCurrency(amt)} for "${simMerchant}". Added to your Transactions ledger.${warning ? ` Warning: ${warning}` : ''}`,
      });
    } else {
      setSimResult({
        allowed: false,
        message: res.reason || 'Payment blocked by your configured limit.',
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-contrast)] tracking-tight">
              Payment Apps &amp; Limits
            </h1>
            <span className="sample-badge">Prototype</span>
          </div>
          <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] mt-1">
            Connect your UPI apps &amp; cards, set spending guardrails, and test payment limits in real time.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono px-3.5 py-2 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
          <span className="w-2 h-2 rounded-full bg-[var(--color-positive)]" />
          <span className="text-[var(--color-text-contrast)] font-semibold">{connectedCount}</span>
          <span className="text-[var(--color-text-muted)]">of {connectedApps.length} apps linked</span>
        </div>
      </div>

      {/* Top Live Limit Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-card-border)] p-5 space-y-2">
          <span className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium">
            Per-Transaction Cap
          </span>
          <div className="text-2xl font-bold text-[var(--color-primary)] font-mono tabular-nums">
            {formatCurrency(paymentLimits.perTransactionLimit)}
          </div>
          <p className="text-xs text-[var(--color-text-secondary)]">
            {paymentLimits.blockOverLimit ? 'Hard block active on higher spends' : 'Warning only (soft limit)'}
          </p>
        </div>

        <div className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-card-border)] p-5 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium">
              Today&apos;s UPI Spend
            </span>
            <span className="text-xs font-mono text-[var(--color-text-contrast)] tabular-nums">
              {dailyPct}%
            </span>
          </div>
          <div className="text-2xl font-bold text-[var(--color-text-contrast)] font-mono tabular-nums">
            {formatCurrency(totalDailySpent)}{' '}
            <span className="text-xs font-normal text-[var(--color-text-muted)]">
              / {formatCurrency(paymentLimits.dailyLimit)}
            </span>
          </div>
          <ProgressBar value={dailyPct} height="sm" />
        </div>

        <div className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-card-border)] p-5 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium">
              Monthly Payment Cap
            </span>
            <span className="text-xs font-mono text-[var(--color-text-contrast)] tabular-nums">
              {monthlyPct}%
            </span>
          </div>
          <div className="text-2xl font-bold text-[var(--color-text-contrast)] font-mono tabular-nums">
            {formatCurrency(totalMonthlySpent)}{' '}
            <span className="text-xs font-normal text-[var(--color-text-muted)]">
              / {formatCurrency(paymentLimits.monthlyLimit)}
            </span>
          </div>
          <ProgressBar value={monthlyPct} height="sm" />
        </div>
      </div>

      {/* Main 2-Column Layout: Connected Apps + Limit Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Connected Payment Apps */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[var(--color-text-contrast)] flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-[var(--color-primary)]" />
              Connected Payment Apps
            </h2>
            <span className="text-[11px] text-[var(--color-text-muted)] font-mono">
              Dummy UPI Sandbox
            </span>
          </div>

          <div className="space-y-3">
            {connectedApps.map((app) => (
              <motion.div
                key={app.id}
                layout
                className={`rounded-2xl border p-4 sm:p-5 transition-colors ${
                  app.connected
                    ? 'bg-[var(--color-card)] border-[var(--color-card-border)]'
                    : 'bg-[var(--color-surface)] border-[var(--color-border)] opacity-75'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono text-xs font-bold shrink-0 ${
                        app.connected
                          ? 'bg-[var(--color-primary-dim)] text-[var(--color-primary)] border border-[var(--color-primary)]/25'
                          : 'bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)] border border-[var(--color-border)]'
                      }`}
                    >
                      {app.badgeText}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[var(--color-text-contrast)]">
                          {app.name}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--color-surface-elevated)] border border-[var(--color-border)] text-[var(--color-text-muted)] font-mono">
                          {app.providerType}
                        </span>
                      </div>

                      {editingAppId === app.id ? (
                        <div className="flex items-center gap-1.5 mt-1.5">
                          <input
                            type="text"
                            value={handleDraft}
                            onChange={(e) => setHandleDraft(e.target.value)}
                            className="px-2.5 py-1 rounded-lg border border-[var(--color-primary)]/50 bg-[var(--color-input-bg)] text-xs text-[var(--color-text-contrast)] font-mono outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleSaveHandle(app.id)}
                            className="text-[11px] px-2.5 py-1 rounded-lg bg-[var(--color-primary)] text-[var(--color-text-on-primary)] font-semibold cursor-pointer"
                          >
                            Save
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 mt-0.5 text-xs text-[var(--color-text-muted)] font-mono">
                          <span>{app.handle}</span>
                          <button
                            type="button"
                            onClick={() => handleStartEdit(app.id, app.handle)}
                            className="text-[10px] text-[var(--color-primary)] hover:underline cursor-pointer"
                          >
                            edit
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 self-end sm:self-center">
                    {app.connected && (
                      <button
                        type="button"
                        onClick={() => toggleAppAutoSync(app.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                          app.autoSync
                            ? 'bg-[var(--color-primary-dim)] border-[var(--color-primary)]/25 text-[var(--color-primary)]'
                            : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-muted)]'
                        }`}
                      >
                        <RefreshCw className="w-3 h-3" />
                        {app.autoSync ? 'Auto-Sync On' : 'Manual'}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => togglePaymentApp(app.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        app.connected
                          ? 'bg-[var(--color-surface-elevated)] border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-negative)] hover:border-[var(--color-negative)]/30'
                          : 'bg-[var(--color-primary)] border-transparent text-[var(--color-text-on-primary)] hover:bg-[var(--color-primary-hover)]'
                      }`}
                    >
                      <Power className="w-3 h-3" />
                      {app.connected ? 'Disconnect' : 'Connect'}
                    </button>
                  </div>
                </div>

                {/* App metrics footer */}
                <div className="mt-4 pt-3 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--color-text-muted)]">
                  <span>Last synced: {app.lastSynced}</span>
                  <div className="flex items-center gap-4 font-mono tabular-nums">
                    <span>
                      Today: <strong className="text-[var(--color-text-contrast)]">{formatCurrency(app.dailySpent)}</strong>
                    </span>
                    <span>
                      Month: <strong className="text-[var(--color-text-contrast)]">{formatCurrency(app.monthlySpent)}</strong>
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Payment Limits & Simulator */}
        <div className="lg:col-span-5 space-y-6">
          {/* Limit Controls */}
          <div className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-card-border)] p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--color-border)]">
              <h2 className="text-sm font-semibold text-[var(--color-text-contrast)] flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[var(--color-primary)]" />
                Set Payment Limits
              </h2>
              <span className="text-[11px] font-mono text-[var(--color-primary)]">Live Guardrails</span>
            </div>

            {/* Per-Transaction Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-[var(--color-text-secondary)]">Per-Transaction Limit</span>
                <span className="font-mono font-bold text-[var(--color-text-contrast)] tabular-nums">
                  {formatCurrency(paymentLimits.perTransactionLimit)}
                </span>
              </div>
              <input
                type="range"
                min={200}
                max={10000}
                step={100}
                value={paymentLimits.perTransactionLimit}
                onChange={(e) => updatePaymentLimits({ perTransactionLimit: Number(e.target.value) })}
                className="w-full accent-[var(--color-primary)] cursor-pointer"
              />
            </div>

            {/* Daily Limit Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-[var(--color-text-secondary)]">Daily UPI Spend Limit</span>
                <span className="font-mono font-bold text-[var(--color-text-contrast)] tabular-nums">
                  {formatCurrency(paymentLimits.dailyLimit)}
                </span>
              </div>
              <input
                type="range"
                min={500}
                max={10000}
                step={250}
                value={paymentLimits.dailyLimit}
                onChange={(e) => updatePaymentLimits({ dailyLimit: Number(e.target.value) })}
                className="w-full accent-[var(--color-primary)] cursor-pointer"
              />
            </div>

            {/* Monthly Limit Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-[var(--color-text-secondary)]">Monthly Payment Cap</span>
                <span className="font-mono font-bold text-[var(--color-text-contrast)] tabular-nums">
                  {formatCurrency(paymentLimits.monthlyLimit)}
                </span>
              </div>
              <input
                type="range"
                min={2000}
                max={40000}
                step={500}
                value={paymentLimits.monthlyLimit}
                onChange={(e) => updatePaymentLimits({ monthlyLimit: Number(e.target.value) })}
                className="w-full accent-[var(--color-primary)] cursor-pointer"
              />
            </div>

            {/* Block Over Limit Toggle */}
            <div className="pt-3 border-t border-[var(--color-border)] flex items-center justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-[var(--color-text-contrast)] block">
                  Enforce Hard Limit Block
                </span>
                <span className="text-[11px] text-[var(--color-text-muted)]">
                  Block simulated or quick-added payments that exceed your caps
                </span>
              </div>
              <button
                type="button"
                onClick={() => updatePaymentLimits({ blockOverLimit: !paymentLimits.blockOverLimit })}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer shrink-0 ${
                  paymentLimits.blockOverLimit
                    ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] border-transparent'
                    : 'bg-[var(--color-surface)] text-[var(--color-text-muted)] border-[var(--color-border)]'
                }`}
              >
                {paymentLimits.blockOverLimit ? 'Enabled' : 'Off'}
              </button>
            </div>
          </div>

          {/* Live Payment Simulator */}
          <div className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-card-border)] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--color-border)]">
              <h2 className="text-sm font-semibold text-[var(--color-text-contrast)] flex items-center gap-2">
                <Zap className="w-4 h-4 text-[var(--color-primary)]" />
                Test Payment Simulator
              </h2>
              <span className="sample-badge">Try ₹2,000</span>
            </div>

            <form onSubmit={handleSimulate} className="space-y-3">
              <div>
                <label className="block text-[11px] text-[var(--color-text-secondary)] mb-1">
                  Pay via Connected App
                </label>
                <select
                  value={simAppId}
                  onChange={(e) => setSimAppId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-xs text-[var(--color-text-contrast)] focus:outline-none focus:border-[var(--color-primary)]/60"
                >
                  {connectedApps.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name} ({a.connected ? a.handle : 'Disconnected'})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] text-[var(--color-text-secondary)] mb-1">
                    Merchant
                  </label>
                  <input
                    type="text"
                    value={simMerchant}
                    onChange={(e) => setSimMerchant(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-xs text-[var(--color-text-contrast)] focus:outline-none focus:border-[var(--color-primary)]/60"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-text-secondary)] mb-1">
                    Amount (₹)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={simAmount}
                    onChange={(e) => setSimAmount(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-xs text-[var(--color-text-contrast)] font-mono tabular-nums focus:outline-none focus:border-[var(--color-primary)]/60"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-[var(--color-text-secondary)] mb-1">
                  Category
                </label>
                <select
                  value={simCategory}
                  onChange={(e) => setSimCategory(e.target.value as TransactionCategory)}
                  className="w-full px-3 py-2 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-xs text-[var(--color-text-contrast)] focus:outline-none focus:border-[var(--color-primary)]/60"
                >
                  {simCategories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full h-10 rounded-xl bg-[var(--color-primary)] text-[var(--color-text-on-primary)] text-xs font-semibold hover:bg-[var(--color-primary-hover)] transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                Test Payment ({formatCurrency(parseFloat(simAmount) || 0)})
              </button>
            </form>

            <AnimatePresence mode="wait">
              {simResult && (
                <motion.div
                  key={simResult.message}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                    simResult.allowed
                      ? 'bg-[var(--color-positive-bg)] border-[var(--color-positive)]/25 text-[var(--color-positive)]'
                      : 'bg-[var(--color-negative-bg)] border-[var(--color-negative)]/25 text-[var(--color-negative)]'
                  }`}
                >
                  {simResult.allowed ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  ) : (
                    <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                  )}
                  <span>{simResult.message}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
