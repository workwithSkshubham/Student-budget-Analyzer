'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  ArrowRight,
  ShieldCheck,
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
  preview: React.ReactNode;
}

export function InteractiveFeatureGallery() {
  const [activeId, setActiveId] = useState('tracking');

  const modules: GalleryModule[] = [
    {
      id: 'tracking',
      tag: '01 // LEDGER',
      title: 'Daily Expense Pulse',
      shortDesc:
        'Fast, frictionless campus transaction logging. Seamlessly records UPI payments, canteen chai, and xerox prints with automatic category classification.',
      category: 'Expense Tracking',
      route: '/transactions',
      preview: (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs pb-3 border-b border-[var(--color-border)]">
            <span className="font-mono text-[var(--color-primary)] font-bold">STATUS: LIVE LEDGER ACTIVE</span>
            <span className="text-[var(--color-text-muted)] font-mono">November 2026</span>
          </div>

          <div className="space-y-2">
            <div className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-between hover:bg-[var(--color-surface-elevated)] transition-colors">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[var(--color-negative-bg)] text-[var(--color-negative)] flex items-center justify-center font-bold text-xs">
                  -
                </div>
                <div>
                  <span className="text-sm font-semibold text-[var(--color-text-contrast)] block">Canteen Tea & Snacks</span>
                  <span className="text-[10px] text-[var(--color-text-muted)] font-mono">UPI • Study Group • Food</span>
                </div>
              </div>
              <span className="text-sm font-mono font-bold text-[var(--color-negative)]">-₹185</span>
            </div>

            <div className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-between hover:bg-[var(--color-surface-elevated)] transition-colors">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[var(--color-positive-bg)] text-[var(--color-positive)] flex items-center justify-center font-bold text-xs">
                  +
                </div>
                <div>
                  <span className="text-sm font-semibold text-[var(--color-text-contrast)] block">Freelance Code Fix Gig</span>
                  <span className="text-[10px] text-[var(--color-text-muted)] font-mono">Net Banking • Senior Project</span>
                </div>
              </div>
              <span className="text-sm font-mono font-bold text-[var(--color-positive)]">+₹4,500</span>
            </div>

            <div className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-between hover:bg-[var(--color-surface-elevated)] transition-colors">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[var(--color-negative-bg)] text-[var(--color-negative)] flex items-center justify-center font-bold text-xs">
                  -
                </div>
                <div>
                  <span className="text-sm font-semibold text-[var(--color-text-contrast)] block">Metro Smart Card Auto-Topup</span>
                  <span className="text-[10px] text-[var(--color-text-muted)] font-mono">UPI • Campus Transit</span>
                </div>
              </div>
              <span className="text-sm font-mono font-bold text-[var(--color-negative)]">-₹600</span>
            </div>
          </div>

          <div className="pt-2 flex justify-between items-center text-xs text-[var(--color-text-secondary)]">
            <span>Running Campus Balance</span>
            <span className="text-[var(--color-primary)] font-bold font-mono">₹6,115 Safe Buffer</span>
          </div>
        </div>
      ),
    },
    {
      id: 'budget',
      tag: '02 // ARMOR',
      title: 'Smart Category Envelopes',
      shortDesc:
        'Prevents end-of-month panic. Set dynamic caps on dining and social outings while protecting fixed hostel rent and tuition obligations.',
      category: 'Budgeting Guardrails',
      route: '/budget',
      preview: (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs pb-3 border-b border-[var(--color-border)]">
            <span className="font-mono text-[var(--color-primary)] font-bold">MONTHLY ALLOCATION STATUS</span>
            <span className="text-[var(--color-text-muted)] font-mono">66% Utilized</span>
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-[var(--color-text-contrast)]">Hostel Rent & PG Mess (₹6,500)</span>
                <span className="text-[var(--color-text-muted)] font-mono">100% (Settled)</span>
              </div>
              <ProgressBar value={100} height="sm" />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-[var(--color-text-contrast)]">Canteen & Mess Dinners (₹4,005 / ₹4,500)</span>
                <span className="text-[var(--color-warning)] font-mono font-bold">89% (Nearing Cap)</span>
              </div>
              <ProgressBar value={89} height="sm" />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-[var(--color-text-contrast)]">Books & Stationery (₹450 / ₹1,500)</span>
                <span className="text-[var(--color-positive)] font-mono font-bold">30% (Safe)</span>
              </div>
              <ProgressBar value={30} height="sm" />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-xs text-[var(--color-text-secondary)] flex items-center justify-between">
            <span>Total Monthly Limit</span>
            <span className="font-mono font-bold text-[var(--color-text-contrast)]">₹18,000 Cap</span>
          </div>
        </div>
      ),
    },
    {
      id: 'analytics',
      tag: '03 // RADAR',
      title: 'Burn Velocity Radar',
      shortDesc:
        'Granular visual intelligence. Reveals whether you spend more on weekdays or weekend cafe outings, preventing mid-semester dry spells.',
      category: 'Visual Analytics',
      route: '/analytics',
      preview: (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs pb-3 border-b border-[var(--color-border)]">
            <span className="font-mono text-[var(--color-primary)] font-bold">DAILY OUTFLOW DISCIPLINE</span>
            <span className="text-[var(--color-text-muted)] font-mono">₹764/Day Target</span>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center py-2">
            {[
              { d: 'M', h: '60%', a: '₹680' },
              { d: 'T', h: '25%', a: '₹120' },
              { d: 'W', h: '40%', a: '₹260' },
              { d: 'T', h: '15%', a: '₹90' },
              { d: 'F', h: '45%', a: '₹340' },
              { d: 'S', h: '35%', a: '₹210' },
              { d: 'S', h: '30%', a: '₹150' },
            ].map((col, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <div className="w-full h-20 bg-[var(--color-surface)] rounded-lg flex items-end justify-center p-1 border border-[var(--color-border)]">
                  <div
                    className="w-full bg-[var(--color-primary)] rounded-md transition-all duration-500"
                    style={{ height: col.h }}
                  />
                </div>
                <span className="font-mono text-[10px] text-[var(--color-text-muted)] font-bold">{col.d}</span>
                <span className="font-mono text-[9px] text-[var(--color-text-secondary)]">{col.a}</span>
              </div>
            ))}
          </div>

          <div className="pt-2 flex justify-between items-center text-xs text-[var(--color-text-secondary)]">
            <span>Average Daily Spend</span>
            <span className="text-[var(--color-text-contrast)] font-bold font-mono">₹264/Day (41% under cap)</span>
          </div>
        </div>
      ),
    },
    {
      id: 'goals',
      tag: '04 // VAULT',
      title: 'Target Savings Vaults',
      shortDesc:
        'Ring-fence money for coding laptops, hackathons, and semester trips without feeling guilty about daily spending.',
      category: 'Savings Goals',
      route: '/goals',
      preview: (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs pb-3 border-b border-[var(--color-border)]">
            <span className="font-mono text-[var(--color-primary)] font-bold">ACTIVE STUDENT VAULTS (4)</span>
            <span className="text-[var(--color-text-muted)] font-mono">Total Saved: ₹52,700</span>
          </div>

          <div className="space-y-3">
            <div className="p-3.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] space-y-2">
              <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-[var(--color-text-contrast)]">Coding Laptop Upgrade</span>
                <span className="text-[var(--color-primary)] font-mono font-bold">62% (₹34,000 / ₹55,000)</span>
              </div>
              <ProgressBar value={62} height="sm" />
              <div className="flex justify-between text-[11px] text-[var(--color-text-muted)] font-mono">
                <span>Target: April 2027</span>
                <span>₹21,000 to go</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] space-y-2">
              <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-[var(--color-text-contrast)]">Semester End Trip (Goa)</span>
                <span className="text-[var(--color-primary)] font-mono font-bold">63% (₹7,500 / ₹12,000)</span>
              </div>
              <ProgressBar value={63} height="sm" />
              <div className="flex justify-between text-[11px] text-[var(--color-text-muted)] font-mono">
                <span>Target: Dec 2026</span>
                <span>₹4,500 to go</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'planner',
      tag: '05 // ROADMAP',
      title: 'Academic Term Planner',
      shortDesc:
        'Map out semester tuition fees, hostel caution deposits, and exam registrations across all 12 months in advance.',
      category: 'Academic Year Roadmap',
      route: '/planner',
      preview: (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs pb-3 border-b border-[var(--color-border)]">
            <span className="font-mono text-[var(--color-primary)] font-bold">TERM 2026-2027 TIMELINE</span>
            <span className="text-[var(--color-text-muted)] font-mono">₹89,500 Planned</span>
          </div>

          <div className="space-y-2.5">
            <div className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-[var(--color-text-contrast)] block">Semester VI Tuition Fee</span>
                <span className="text-[10px] text-[var(--color-text-muted)] font-mono">Due: Jan 10, 2027 • Academic</span>
              </div>
              <span className="text-xs font-mono font-bold text-[var(--color-accent)]">₹42,000</span>
            </div>

            <div className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-[var(--color-text-contrast)] block">PG Flat Security Deposit</span>
                <span className="text-[10px] text-[var(--color-text-muted)] font-mono">Due: Jul 01, 2027 • Housing</span>
              </div>
              <span className="text-xs font-mono font-bold text-[var(--color-accent)]">₹15,000</span>
            </div>
          </div>

          <div className="pt-2 flex justify-between items-center text-xs text-[var(--color-text-secondary)]">
            <span>Commitments Tracked</span>
            <span className="text-[var(--color-text-contrast)] font-bold font-mono">5 Milestones Scheduled</span>
          </div>
        </div>
      ),
    },
    {
      id: 'assistant',
      tag: '06 // CO-PILOT',
      title: 'Contextual AI Advisor',
      shortDesc:
        'Smart simulated assistant providing advice on hostel budgets, ad-hoc expenses, and realistic student savings pacing.',
      category: 'AI Assistant',
      route: '/assistant',
      preview: (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs pb-3 border-b border-[var(--color-border)]">
            <span className="font-mono text-[var(--color-primary)] font-bold">ADVISOR COPILOT • ONLINE</span>
            <span className="text-[var(--color-text-muted)] font-mono">Model: Student FinTech</span>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="p-3 rounded-xl bg-[var(--color-primary)] text-[var(--color-text-on-primary)] max-w-xs ml-auto font-medium shadow-sm">
              How can I save ₹2,000 before exams without cutting mess dinners?
            </div>

            <div className="p-3.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-contrast)] max-w-sm space-y-2">
              <div className="flex items-center gap-1.5 text-[var(--color-primary)] font-mono font-bold text-[11px]">
                <Bot className="w-3.5 h-3.5" />
                <span>ADVISOR RECOMMENDATION</span>
              </div>
              <p className="text-[11px] text-[var(--color-text-secondary)] leading-relaxed">
                1. Switch 3 late-night cafe delivery orders to mess food: saves ~₹650.<br />
                2. Use the monthly student metro pass: saves ~₹250.<br />
                3. Allocate 20% of your freelance gig honorarium: ₹1,100.
              </p>
            </div>
          </div>
        </div>
      ),
    },
  ];

  const activeModule = modules.find((m) => m.id === activeId) || modules[0];

  return (
    <section className="py-20 lg:py-28 bg-[var(--color-background)] text-[var(--color-text)] relative overflow-hidden border-b border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[var(--color-border)] gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-xs font-mono font-bold text-[var(--color-primary)] uppercase tracking-wider mb-3">
              [SYSTEM WORK GALLERY]
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[var(--color-text-contrast)] uppercase leading-tight font-sans">
              ENGINEERED FOR <br />
              <span className="text-[var(--color-primary)]">COLLEGE REALITIES</span>
            </h2>
            <p className="text-[var(--color-text-secondary)] mt-3 text-base sm:text-lg">
              Explore the 6 core interactive modules designed specifically for campus cashflow, shared PG rents, and hostel budgets.
            </p>
          </div>

          <div className="hidden md:block text-right font-mono text-xs text-[var(--color-text-muted)]">
            <span>SELECT MODULE TO TEST</span>
            <div className="text-[var(--color-primary)] font-bold mt-1">INTERACTIVE GALLERY</div>
          </div>
        </div>

        {/* Gallery Interactive Component */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Selector List */}
          <div className="lg:col-span-5 space-y-2.5">
            {modules.map((mod) => {
              const isActive = mod.id === activeId;
              return (
                <button
                  key={mod.id}
                  onClick={() => setActiveId(mod.id)}
                  className={`w-full text-left p-4.5 rounded-2xl transition-all duration-200 cursor-pointer flex flex-col justify-between border ${
                    isActive
                      ? 'bg-[var(--color-surface-elevated)] border-[var(--color-primary)] shadow-lg ring-1 ring-[var(--color-primary)]/40'
                      : 'bg-[var(--color-surface)] border-[var(--color-border)] hover:border-[var(--color-border-hover)]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-xs font-bold text-[var(--color-primary)] tracking-widest uppercase">
                      {mod.tag}
                    </span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] font-bold'
                          : 'bg-[var(--color-border)] text-[var(--color-text-muted)]'
                      }`}
                    >
                      {mod.category}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-[var(--color-text-contrast)]">
                    {mod.title}
                  </h4>

                  <p className="text-xs text-[var(--color-text-secondary)] mt-1.5 line-clamp-2 leading-relaxed">
                    {mod.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Column: Live Interactive Viewport */}
          <div className="lg:col-span-7">
            <div className="sticky top-24 rounded-3xl bg-[var(--color-card)] border border-[var(--color-card-border)] p-6 sm:p-8 shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeModule.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  {/* Top Bar of Active Card */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-mono text-xs font-bold text-[var(--color-primary)] uppercase tracking-wider block">
                        MODULE TELEMETRY
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-[var(--color-text-contrast)] mt-0.5">
                        {activeModule.title}
                      </h3>
                    </div>

                    <Link href={activeModule.route}>
                      <Button
                        variant="primary"
                        size="sm"
                        className="text-xs font-mono"
                        icon={<ArrowRight className="w-3.5 h-3.5 ml-0.5" />}
                      >
                        Open In Workspace
                      </Button>
                    </Link>
                  </div>

                  {/* Dynamic Interactive Component View */}
                  <div className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] p-5 shadow-inner">
                    {activeModule.preview}
                  </div>

                  {/* Feature Breakdown Notes */}
                  <div className="pt-2 border-t border-[var(--color-border)] flex flex-col sm:flex-row sm:items-center justify-between text-xs text-[var(--color-text-secondary)] gap-2">
                    <span className="flex items-center gap-1.5 text-[var(--color-text-muted)] font-mono">
                      <ShieldCheck className="w-4 h-4 text-[var(--color-primary)]" />
                      Zero Bank Credentials Required • Student-First
                    </span>
                    <Link
                      href={activeModule.route}
                      className="text-[var(--color-primary)] hover:underline font-semibold flex items-center gap-1"
                    >
                      Explore {activeModule.category} →
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
