'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Receipt,
  PieChart,
  Target,
  GraduationCap,
  type LucideIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';

interface GalleryModule {
  id: string;
  tag: string;
  title: string;
  shortDesc: string;
  category: string;
  route: string;
  icon: LucideIcon;
  preview: React.ReactNode;
}

export function InteractiveFeatureGallery() {
  const [activeId, setActiveId] = useState('tracking');

  const modules: GalleryModule[] = [
    {
      id: 'tracking',
      tag: '01 / Expenses',
      title: 'Daily Expense Logging',
      shortDesc:
        'Fast, simple campus transaction entry. Records UPI payments, mess bills, and xerox prints with clear category tagging.',
      category: 'Expense Tracking',
      route: '/transactions',
      icon: Receipt,
      preview: (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs pb-3 border-b border-[var(--color-border)]">
            <span className="text-[var(--color-primary)] font-semibold">Recent Campus Expenses</span>
            <span className="sample-badge">[Sample data]</span>
          </div>

          <div className="space-y-2">
            <div className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[var(--color-negative-bg)] text-[var(--color-negative)] flex items-center justify-center font-bold text-xs">
                  -
                </div>
                <div>
                  <span className="text-sm font-semibold text-[var(--color-text-contrast)] block">Canteen Tea & Snacks</span>
                  <span className="text-[11px] text-[var(--color-text-muted)]">UPI • Food & Dining</span>
                </div>
              </div>
              <span className="text-sm font-mono font-bold text-[var(--color-negative)] tabular-nums">-₹185</span>
            </div>

            <div className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[var(--color-positive-bg)] text-[var(--color-positive)] flex items-center justify-center font-bold text-xs">
                  +
                </div>
                <div>
                  <span className="text-sm font-semibold text-[var(--color-text-contrast)] block">Part-time Coding Gig</span>
                  <span className="text-[11px] text-[var(--color-text-muted)]">UPI • Freelance</span>
                </div>
              </div>
              <span className="text-sm font-mono font-bold text-[var(--color-positive)] tabular-nums">+₹4,500</span>
            </div>

            <div className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[var(--color-negative-bg)] text-[var(--color-negative)] flex items-center justify-center font-bold text-xs">
                  -
                </div>
                <div>
                  <span className="text-sm font-semibold text-[var(--color-text-contrast)] block">Metro Smart Card Recharge</span>
                  <span className="text-[11px] text-[var(--color-text-muted)]">UPI • Transit</span>
                </div>
              </div>
              <span className="text-sm font-mono font-bold text-[var(--color-negative)] tabular-nums">-₹600</span>
            </div>
          </div>

          <div className="pt-2 flex justify-between items-center text-xs text-[var(--color-text-secondary)]">
            <span>Remaining Buffer</span>
            <span className="text-[var(--color-primary)] font-bold font-mono tabular-nums">₹6,115</span>
          </div>
        </div>
      ),
    },
    {
      id: 'budget',
      tag: '02 / Limits',
      title: 'Category Budget Limits',
      shortDesc:
        'Prevents month-end panic. Set limits on food, mess, and outings while protecting fixed rent and travel commitments.',
      category: 'Budget Limits',
      route: '/budget',
      icon: PieChart,
      preview: (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs pb-3 border-b border-[var(--color-border)]">
            <span className="text-[var(--color-primary)] font-semibold">Monthly Budget Status</span>
            <span className="sample-badge">[Sample data]</span>
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-[var(--color-text-contrast)]">Hostel Rent & PG Mess (₹6,500)</span>
                <span className="text-[var(--color-text-muted)]">100% (Settled)</span>
              </div>
              <ProgressBar value={100} height="sm" color="bg-[var(--color-positive)]" />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-[var(--color-text-contrast)]">Food & Mess Dinners (₹4,005 / ₹4,500)</span>
                <span className="text-[var(--color-warning)] font-bold">89% (Nearing limit)</span>
              </div>
              <ProgressBar value={89} height="sm" color="bg-[var(--color-warning)]" />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-[var(--color-text-contrast)]">Transit & Metro (₹600 / ₹1,200)</span>
                <span className="text-[var(--color-text-muted)]">50% (On track)</span>
              </div>
              <ProgressBar value={50} height="sm" color="bg-[var(--color-primary)]" />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[var(--color-warning-bg)] border border-[var(--color-warning)]/30 text-xs text-[var(--color-text-contrast)]">
            ⚠️ Food & Dining is at 89%. Switching to hostel mess for dinners saves ~₹500.
          </div>
        </div>
      ),
    },
    {
      id: 'goals',
      tag: '03 / Goals',
      title: 'Savings Goals',
      shortDesc:
        'Set dedicated milestones for coding laptops, road trips, and semester supplies without giving up daily coffee.',
      category: 'Savings Targets',
      route: '/goals',
      icon: Target,
      preview: (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs pb-3 border-b border-[var(--color-border)]">
            <span className="text-[var(--color-primary)] font-semibold">Active Student Targets</span>
            <span className="sample-badge">[Sample data]</span>
          </div>

          <div className="space-y-3">
            <div className="p-3.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-[var(--color-text-contrast)]">Coding Laptop Upgrade</span>
                <span className="font-mono text-[var(--color-primary)] font-bold tabular-nums">₹34,000 / ₹55,000</span>
              </div>
              <ProgressBar value={62} height="sm" color="bg-[var(--color-primary)]" />
              <div className="flex justify-between text-[11px] text-[var(--color-text-muted)]">
                <span>62% funded</span>
                <span>Target: June 2027</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-[var(--color-text-contrast)]">Semester Break Trip</span>
                <span className="font-mono text-[var(--color-primary)] font-bold tabular-nums">₹7,500 / ₹12,000</span>
              </div>
              <ProgressBar value={62} height="sm" color="bg-[var(--color-primary)]" />
              <div className="flex justify-between text-[11px] text-[var(--color-text-muted)]">
                <span>62% funded</span>
                <span>Target: March 2027</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'planner',
      tag: '04 / Planner',
      title: 'Semester Schedule',
      shortDesc:
        'Keep track of big academic deadlines: semester tuition, caution deposits, and festival bus tickets.',
      category: 'Semester Planning',
      route: '/planner',
      icon: GraduationCap,
      preview: (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs pb-3 border-b border-[var(--color-border)]">
            <span className="text-[var(--color-primary)] font-semibold">Academic Commitments</span>
            <span className="sample-badge">[Sample data]</span>
          </div>

          <div className="space-y-2.5">
            <div className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-[var(--color-text-contrast)] block">Semester VI Tuition</span>
                <span className="text-[10px] text-[var(--color-text-muted)]">Due: Jan 10, 2027</span>
              </div>
              <span className="font-mono font-bold text-xs tabular-nums text-[var(--color-text-contrast)]">₹42,000</span>
            </div>

            <div className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-[var(--color-text-contrast)] block">Hostel Caution Deposit</span>
                <span className="text-[10px] text-[var(--color-text-muted)]">Due: Feb 01, 2027</span>
              </div>
              <span className="font-mono font-bold text-xs tabular-nums text-[var(--color-text-contrast)]">₹10,000</span>
            </div>
          </div>
        </div>
      ),
    },
  ];

  const activeModule = modules.find((m) => m.id === activeId) || modules[0];

  return (
    <section className="py-20 bg-[var(--color-background)] text-[var(--color-text)] border-t border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-primary)] block mb-1.5">
            Feature Walkthrough
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-text-contrast)]">
            Explore core student tools
          </h2>
          <p className="text-[var(--color-text-secondary)] mt-2 text-sm sm:text-base">
            Click any feature tab to preview how it helps manage your campus money.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Navigation Tabs */}
          <div className="lg:col-span-5 space-y-2.5">
            {modules.map((m) => {
              const Icon = m.icon;
              const isActive = m.id === activeId;
              return (
                <button
                  key={m.id}
                  onClick={() => setActiveId(m.id)}
                  className={`w-full p-4 rounded-xl text-left transition-all border cursor-pointer flex items-start gap-3.5 ${
                    isActive
                      ? 'bg-[var(--color-card)] border-[var(--color-primary)] shadow-xs ring-1 ring-[var(--color-primary)]/30'
                      : 'bg-[var(--color-surface)] border-[var(--color-border)] hover:border-[var(--color-border-hover)]'
                  }`}
                >
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    isActive ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)]' : 'bg-[var(--color-card)] text-[var(--color-primary)] border border-[var(--color-border)]'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-[var(--color-text-muted)]">{m.tag}</span>
                    </div>
                    <h3 className="text-sm font-bold text-[var(--color-text-contrast)] mt-0.5">{m.title}</h3>
                    <p className="text-xs text-[var(--color-text-secondary)] mt-1 line-clamp-2 leading-relaxed">
                      {m.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Interactive Live Preview Card */}
          <div className="lg:col-span-7">
            <div className="bg-[var(--color-card)] rounded-2xl border border-[var(--color-card-border)] p-6 shadow-sm">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[var(--color-border)]">
                <div>
                  <h4 className="text-base font-bold text-[var(--color-text-contrast)]">
                    {activeModule.title}
                  </h4>
                  <span className="text-xs text-[var(--color-text-secondary)]">
                    {activeModule.category}
                  </span>
                </div>
                <Link href={activeModule.route}>
                  <Button variant="outline" size="sm" icon={<ArrowRight className="w-3.5 h-3.5" />}>
                    Open Feature
                  </Button>
                </Link>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeModule.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeModule.preview}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
