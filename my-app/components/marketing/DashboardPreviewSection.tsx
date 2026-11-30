'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';

export function DashboardPreviewSection() {
  const [activeTab, setActiveTab] = useState<'overview' | 'budget' | 'goals'>('overview');

  return (
    <section className="py-20 bg-[var(--color-surface)] border-t border-[var(--color-border)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-[var(--color-border)] gap-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-primary)]">
                Dashboard Overview
              </span>
              <span className="sample-badge">[Sample data]</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-text-contrast)] tracking-tight">
              A calm view of your student finances
            </h2>
            <p className="text-[var(--color-text-secondary)] mt-2 text-sm sm:text-base">
              Clean numbers, friendly budget bars, and a clear daily safe spending amount.
            </p>
          </div>

          {/* Interactive Preview Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] self-start md:self-auto">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-[var(--color-card)] text-[var(--color-primary)] shadow-xs'
                  : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-contrast)]'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('budget')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'budget'
                  ? 'bg-[var(--color-card)] text-[var(--color-primary)] shadow-xs'
                  : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-contrast)]'
              }`}
            >
              Budget Limits
            </button>
            <button
              onClick={() => setActiveTab('goals')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'goals'
                  ? 'bg-[var(--color-card)] text-[var(--color-primary)] shadow-xs'
                  : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-contrast)]'
              }`}
            >
              Savings Goals
            </button>
          </div>
        </div>

        {/* Dashboard Preview Frame */}
        <div className="rounded-2xl border border-[var(--color-card-border)] bg-[var(--color-card)] p-5 sm:p-7 shadow-xs">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                {/* Hero card */}
                <div className="p-5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <span className="text-xs text-[var(--color-text-secondary)] font-medium">Safe to spend today</span>
                    <div className="text-3xl font-extrabold text-[var(--color-text-contrast)] mt-1 font-mono tabular-nums">
                      ₹764 <span className="text-sm font-normal text-[var(--color-text-secondary)] font-sans">/ day</span>
                    </div>
                    <p className="text-xs text-[var(--color-text-muted)] mt-1">
                      Based on ₹6,115 remaining buffer with 8 days left in November.
                    </p>
                  </div>
                  <Link href="/dashboard">
                    <Button variant="primary" size="sm" icon={<ArrowRight className="w-3.5 h-3.5" />}>
                      Open Full Dashboard
                    </Button>
                  </Link>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card className="p-4 border-[var(--color-card-border)] bg-[var(--color-surface)]">
                    <span className="text-xs text-[var(--color-text-muted)] font-medium">Monthly Allowance</span>
                    <div className="text-2xl font-bold text-[var(--color-text-contrast)] mt-1 tabular-nums font-mono">₹18,000</div>
                    <span className="text-[11px] text-[var(--color-text-secondary)] mt-1 block">Parent deposit + gigs</span>
                  </Card>

                  <Card className="p-4 border-[var(--color-card-border)] bg-[var(--color-surface)]">
                    <span className="text-xs text-[var(--color-text-muted)] font-medium">Total Spent</span>
                    <div className="text-2xl font-bold text-[var(--color-negative)] mt-1 tabular-nums font-mono">₹11,885</div>
                    <span className="text-[11px] text-[var(--color-text-secondary)] mt-1 block">66% of allowance</span>
                  </Card>

                  <Card className="p-4 border-[var(--color-card-border)] bg-[var(--color-surface)]">
                    <span className="text-xs text-[var(--color-text-muted)] font-medium">Remaining Buffer</span>
                    <div className="text-2xl font-bold text-[var(--color-primary)] mt-1 tabular-nums font-mono">₹6,115</div>
                    <span className="text-[11px] text-[var(--color-positive)] mt-1 block font-medium">Safe pace retained</span>
                  </Card>

                  <Card className="p-4 border-[var(--color-card-border)] bg-[var(--color-surface)]">
                    <span className="text-xs text-[var(--color-text-muted)] font-medium">Savings Targets</span>
                    <div className="text-2xl font-bold text-[var(--color-accent)] mt-1 tabular-nums font-mono">₹41,500</div>
                    <span className="text-[11px] text-[var(--color-text-secondary)] mt-1 block">Across 2 active goals</span>
                  </Card>
                </div>
              </motion.div>
            )}

            {activeTab === 'budget' && (
              <motion.div
                key="budget"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="p-4 rounded-xl bg-[var(--color-warning-bg)] border border-[var(--color-warning)]/30 text-xs text-[var(--color-text-contrast)]">
                  ⚠️ <strong>Food limit alert:</strong> 89% used. Opting for hostel mess dinner saves ~₹500 over the next 8 days.
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-[var(--color-text-contrast)]">Food & Dining</span>
                      <span className="font-mono text-[var(--color-warning)] font-bold">₹4,005 / ₹4,500 (89%)</span>
                    </div>
                    <ProgressBar value={89} height="sm" color="bg-[var(--color-warning)]" />
                  </div>

                  <div className="p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-[var(--color-text-contrast)]">Rent & PG</span>
                      <span className="font-mono text-[var(--color-positive)] font-bold">₹6,500 / ₹6,500 (100%)</span>
                    </div>
                    <ProgressBar value={100} height="sm" color="bg-[var(--color-positive)]" />
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'goals' && (
              <motion.div
                key="goals"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                <div className="p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-[var(--color-text-contrast)]">Coding Laptop</span>
                    <span className="font-mono text-[var(--color-primary)] font-bold">₹34,000 / ₹55,000 (62%)</span>
                  </div>
                  <ProgressBar value={62} height="sm" color="bg-[var(--color-primary)]" />
                  <span className="text-[11px] text-[var(--color-text-muted)] block">Target: June 2027</span>
                </div>

                <div className="p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-[var(--color-text-contrast)]">Semester Trip</span>
                    <span className="font-mono text-[var(--color-primary)] font-bold">₹7,500 / ₹12,000 (62%)</span>
                  </div>
                  <ProgressBar value={62} height="sm" color="bg-[var(--color-primary)]" />
                  <span className="text-[11px] text-[var(--color-text-muted)] block">Target: March 2027</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
