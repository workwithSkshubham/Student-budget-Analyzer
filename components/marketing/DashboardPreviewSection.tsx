'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';

export function DashboardPreviewSection() {
  const [activeTab, setActiveTab] = useState<'overview' | 'budget' | 'goals'>('overview');

  return (
    <section className="py-24 bg-[var(--color-surface)] border-t border-[var(--color-border)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[var(--color-border)] gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--color-primary)] block mb-2">
              [03 // TELEMETRY SUITE]
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--color-text-contrast)] tracking-tight">
              INSIDE THE STUDENT WORKSPACE
            </h2>
            <p className="text-[var(--color-text-secondary)] mt-2 text-base">
              Every card, progress ring, and alert answers the critical questions that impact your term: Can I afford this weekend? How fast am I burning funds?
            </p>
          </div>

          {/* Interactive Preview Tabs */}
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-[var(--color-background)] border border-[var(--color-border)] self-start md:self-auto">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-sm'
                  : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-contrast)]'
              }`}
            >
              Overview & Cashflow
            </button>
            <button
              onClick={() => setActiveTab('budget')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'budget'
                  ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-sm'
                  : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-contrast)]'
              }`}
            >
              Budget Allocations
            </button>
            <button
              onClick={() => setActiveTab('goals')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'goals'
                  ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-sm'
                  : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-contrast)]'
              }`}
            >
              Savings Goals
            </button>
          </div>
        </div>

        {/* Dashboard Preview Frame */}
        <div className="rounded-3xl border border-[var(--color-card-border)] bg-[var(--color-card)] p-5 sm:p-8 shadow-xl">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {/* Row 1: Key Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-surface)] hover:shadow-md transition-shadow">
                    <span className="text-xs text-[var(--color-text-muted)] font-mono uppercase">Monthly Available</span>
                    <div className="text-3xl font-extrabold text-[var(--color-text-contrast)] mt-1.5">₹18,000</div>
                    <span className="text-[11px] text-[var(--color-positive)] flex items-center gap-1 mt-2 font-medium">
                      <ShieldCheck className="w-3.5 h-3.5" /> Direct Parent Deposit
                    </span>
                  </Card>
                  <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-surface)] hover:shadow-md transition-shadow">
                    <span className="text-xs text-[var(--color-text-muted)] font-mono uppercase">Total Spent (Nov)</span>
                    <div className="text-3xl font-extrabold text-[var(--color-negative)] mt-1.5">₹11,885</div>
                    <span className="text-[11px] text-[var(--color-text-secondary)] mt-2 block">66% of monthly limit</span>
                  </Card>
                  <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-surface)] hover:shadow-md transition-shadow">
                    <span className="text-xs text-[var(--color-text-muted)] font-mono uppercase">Remaining Buffer</span>
                    <div className="text-3xl font-extrabold text-[var(--color-primary)] mt-1.5">₹6,115</div>
                    <span className="text-[11px] text-[var(--color-primary)] mt-2 block font-medium font-mono">
                      ₹764/day safe pace
                    </span>
                  </Card>
                  <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-surface)] hover:shadow-md transition-shadow">
                    <span className="text-xs text-[var(--color-text-muted)] font-mono uppercase">Total Saved This Term</span>
                    <div className="text-3xl font-extrabold text-[var(--color-accent)] mt-1.5">₹52,700</div>
                    <span className="text-[11px] text-[var(--color-accent)] mt-2 block font-medium font-mono">
                      Across 4 active goals
                    </span>
                  </Card>
                </div>

                {/* Row 2: Visual Snapshot */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <Card className="lg:col-span-2 p-6 border-[var(--color-card-border)] bg-[var(--color-surface)]">
                    <div className="flex items-center justify-between mb-5">
                      <div>
                        <h4 className="font-bold text-[var(--color-text-contrast)] text-base">
                          Spending by Student Category
                        </h4>
                        <span className="text-xs text-[var(--color-text-muted)] font-mono">CAMPUS CATEGORY DISTRIBUTION</span>
                      </div>
                      <Badge variant="navy" size="sm">
                        November Term
                      </Badge>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-xs mb-1.5">
                          <span className="font-medium text-[var(--color-text-contrast)]">Hostel & Room Rent (₹6,500)</span>
                          <span className="text-[var(--color-text-muted)] font-mono">100% of ₹6,500</span>
                        </div>
                        <ProgressBar value={100} height="md" />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1.5">
                          <span className="font-medium text-[var(--color-text-contrast)]">Canteen & Mess Dining (₹4,005)</span>
                          <span className="text-[var(--color-warning)] font-semibold font-mono">89% of ₹4,500</span>
                        </div>
                        <ProgressBar value={89} height="md" />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1.5">
                          <span className="font-medium text-[var(--color-text-contrast)]">Metro & Transit Card (₹600)</span>
                          <span className="text-[var(--color-text-muted)] font-mono">50% of ₹1,200</span>
                        </div>
                        <ProgressBar value={50} height="md" />
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 border-[var(--color-card-border)] bg-[var(--color-surface)] flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-[var(--color-primary)] font-semibold text-xs mb-2">
                        <Sparkles className="w-4 h-4" />
                        <span className="font-mono uppercase">Smart Budget Insight</span>
                      </div>
                      <h4 className="font-bold text-[var(--color-text-contrast)] text-base mb-2">
                        Mess allocation nearing limit
                      </h4>
                      <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
                        You have ₹495 left in your Food allocation with 8 days remaining in November.
                        Opting for hostel mess dinner saves ~₹600 vs ordering food delivery.
                      </p>
                    </div>
                    <Link href="/budget" className="mt-5">
                      <Button variant="outline" size="sm" className="w-full text-xs font-semibold">
                        Review Budget Caps
                      </Button>
                    </Link>
                  </Card>
                </div>
              </motion.div>
            )}

            {activeTab === 'budget' && (
              <motion.div
                key="budget"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between pb-3 border-b border-[var(--color-border)]">
                  <span className="text-sm font-bold text-[var(--color-text-contrast)] font-mono">ACTIVE MONTHLY ENVELOPES</span>
                  <span className="text-xs text-[var(--color-text-muted)] font-mono">TOTAL CAP: ₹18,000</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-[var(--color-surface)] p-5 rounded-2xl border border-[var(--color-border)] space-y-2.5">
                    <div className="flex justify-between items-center text-sm font-semibold text-[var(--color-text-contrast)]">
                      <span>Rent & Hostel</span>
                      <span className="font-mono">₹6,500 / ₹6,500</span>
                    </div>
                    <ProgressBar value={100} height="sm" />
                    <span className="text-[11px] text-[var(--color-text-muted)] block">Status: Fully Paid (1st Nov)</span>
                  </div>
                  <div className="bg-[var(--color-surface)] p-5 rounded-2xl border border-[var(--color-border)] space-y-2.5">
                    <div className="flex justify-between items-center text-sm font-semibold text-[var(--color-text-contrast)]">
                      <span>Food & Dining</span>
                      <span className="text-[var(--color-warning)] font-mono font-bold">₹4,005 / ₹4,500</span>
                    </div>
                    <ProgressBar value={89} height="sm" />
                    <span className="text-[11px] text-[var(--color-warning)] font-medium block">
                      Status: 89% utilized • ₹495 buffer remaining
                    </span>
                  </div>
                  <div className="bg-[var(--color-surface)] p-5 rounded-2xl border border-[var(--color-border)] space-y-2.5">
                    <div className="flex justify-between items-center text-sm font-semibold text-[var(--color-text-contrast)]">
                      <span>Academic & Textbooks</span>
                      <span className="text-[var(--color-positive)] font-mono font-bold">₹450 / ₹1,500</span>
                    </div>
                    <ProgressBar value={30} height="sm" />
                    <span className="text-[11px] text-[var(--color-text-muted)] block">Status: Healthy buffer (₹1,050 left)</span>
                  </div>
                  <div className="bg-[var(--color-surface)] p-5 rounded-2xl border border-[var(--color-border)] space-y-2.5">
                    <div className="flex justify-between items-center text-sm font-semibold text-[var(--color-text-contrast)]">
                      <span>Transit & Metro</span>
                      <span className="text-[var(--color-positive)] font-mono font-bold">₹600 / ₹1,200</span>
                    </div>
                    <ProgressBar value={50} height="sm" />
                    <span className="text-[11px] text-[var(--color-text-muted)] block">Status: ₹600 left on smart card</span>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'goals' && (
              <motion.div
                key="goals"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between pb-3 border-b border-[var(--color-border)]">
                  <span className="text-sm font-bold text-[var(--color-text-contrast)] font-mono">TARGET VAULTS</span>
                  <span className="text-xs text-[var(--color-text-muted)] font-mono">4 ACTIVE STUDENT MILESTONES</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-[var(--color-surface)] p-5 rounded-2xl border border-[var(--color-border)] flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <h5 className="font-bold text-[var(--color-text-contrast)] text-sm">Coding Laptop Upgrade</h5>
                        <Badge variant="navy" size="sm">62%</Badge>
                      </div>
                      <span className="text-xs text-[var(--color-text-muted)] block mb-3 font-mono">Target: ₹55,000 by April 2027</span>
                      <ProgressBar value={62} height="sm" />
                    </div>
                    <div className="flex justify-between text-xs text-[var(--color-text-secondary)] mt-4 pt-3 border-t border-[var(--color-border)] font-mono">
                      <span>Saved: ₹34,000</span>
                      <span className="font-bold text-[var(--color-primary)]">₹21,000 to go</span>
                    </div>
                  </div>

                  <div className="bg-[var(--color-surface)] p-5 rounded-2xl border border-[var(--color-border)] flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <h5 className="font-bold text-[var(--color-text-contrast)] text-sm">Semester End Trip</h5>
                        <Badge variant="success" size="sm">63%</Badge>
                      </div>
                      <span className="text-xs text-[var(--color-text-muted)] block mb-3 font-mono">Target: ₹12,000 by Dec 2026</span>
                      <ProgressBar value={63} height="sm" />
                    </div>
                    <div className="flex justify-between text-xs text-[var(--color-text-secondary)] mt-4 pt-3 border-t border-[var(--color-border)] font-mono">
                      <span>Saved: ₹7,500</span>
                      <span className="font-bold text-[var(--color-primary)]">₹4,500 to go</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Direct CTA inside preview */}
          <div className="mt-8 pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-[var(--color-text-secondary)] font-medium">
              Want to see all 8 specialized dashboard modules with interactive filters and live data?
            </span>
            <Link href="/dashboard">
              <Button variant="dark" size="sm" icon={<ArrowRight className="w-4 h-4 ml-1" />}>
                Launch Full Student Workspace
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
