'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';

export function HeroSection() {
  // Interactive Living Mode Selector for Live Telemetry
  const [activeMode, setActiveMode] = useState<'pg' | 'hostel' | 'family'>('pg');

  const modeData = {
    pg: {
      label: 'PG / Rented Flat',
      allowance: '₹18,000',
      rent: '₹6,500',
      spent: '₹11,885',
      remaining: '₹6,115',
      safeDaily: '₹764/day',
      pct: 66,
      topNote: 'Parent allowance + Coding honorarium',
    },
    hostel: {
      label: 'Campus Hostel',
      allowance: '₹14,000',
      rent: '₹4,500',
      spent: '₹8,920',
      remaining: '₹5,080',
      safeDaily: '₹635/day',
      pct: 64,
      topNote: 'Hostel mess fees settled advance',
    },
    family: {
      label: 'Day Scholar / Family',
      allowance: '₹8,500',
      rent: '₹0 (Zero)',
      spent: '₹4,950',
      remaining: '₹3,550',
      safeDaily: '₹443/day',
      pct: 58,
      topNote: 'Metro smart pass & campus study buffer',
    },
  };

  const current = modeData[activeMode];

  return (
    <section className="relative overflow-hidden bg-[var(--color-background)] text-[var(--color-text)] py-16 lg:py-24 select-none border-b border-[var(--color-border)]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[var(--color-primary)]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 right-0 w-96 h-96 bg-[var(--color-accent)]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Hero Copy & Kinetic Call to Action */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            {/* Architectural Eyebrow Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-xs font-mono font-bold tracking-widest uppercase text-[var(--color-primary)] shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] animate-pulse" />
              <span>FINANCIAL FREEDOM STARTS WITH A PLAN</span>
            </motion.div>

            {/* Massive Expressive Typography */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-[var(--color-text-contrast)] leading-[1.05] uppercase"
            >
              MAKE EVERY{' '}
              <span className="text-[var(--color-primary)] underline decoration-[var(--color-accent)]/40 underline-offset-8">
                RUPEE
              </span>{' '}
              COUNT.
            </motion.h1>

            {/* Supporting Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal"
            >
              Take control of your daily spending, plan your academic year, and save for the things
              that matter. Manage your money intelligently without missing out on student life.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <Link href="/signup" className="w-full sm:w-auto">
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto text-base px-8 py-4 font-bold"
                  icon={<ArrowRight className="w-5 h-5 ml-1" />}
                >
                  Start Managing Money
                </Button>
              </Link>
              <Link href="/features" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto text-base px-7 py-4"
                >
                  Explore Features
                </Button>
              </Link>
            </motion.div>

            {/* Value / Trust Statement */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs font-mono text-[var(--color-text-muted)]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--color-primary)]" />
                Zero Bank Credentials Required
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--color-primary)]" />
                Hostel & PG Expense Optimized
              </span>
            </div>
          </div>

          {/* Right Column: Realistic Financial Dashboard Preview & Interactive Mode Switcher */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 relative"
          >
            {/* Interactive Mode Toggle Bar */}
            <div className="mb-4 flex items-center justify-between p-1.5 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--color-text-muted)] px-3 hidden sm:inline">
                MODE:
              </span>
              <div className="flex items-center gap-1.5 w-full sm:w-auto justify-between sm:justify-end">
                <button
                  onClick={() => setActiveMode('pg')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    activeMode === 'pg'
                      ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-sm font-bold'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-contrast)]'
                  }`}
                >
                  PG Flat
                </button>
                <button
                  onClick={() => setActiveMode('hostel')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    activeMode === 'hostel'
                      ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-sm font-bold'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-contrast)]'
                  }`}
                >
                  Hostel
                </button>
                <button
                  onClick={() => setActiveMode('family')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    activeMode === 'family'
                      ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-sm font-bold'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-contrast)]'
                  }`}
                >
                  Day Scholar
                </button>
              </div>
            </div>

            {/* Architectural Telemetry HUD Card */}
            <div className="rounded-3xl bg-[var(--color-card)] border border-[var(--color-card-border)] p-6 sm:p-7 shadow-2xl space-y-6">
              {/* Card Header with Status */}
              <div className="flex items-center justify-between pb-4 border-b border-[var(--color-border)]">
                <div>
                  <span className="text-[10px] font-mono text-[var(--color-primary)] font-bold tracking-wider uppercase block">
                    TELEMETRY • {current.label}
                  </span>
                  <h3 className="text-base font-bold text-[var(--color-text-contrast)] mt-0.5">
                    November 2026 Student Cashflow
                  </h3>
                </div>
                <Badge variant="navy" size="sm">
                  Active Term
                </Badge>
              </div>

              {/* 3 Key Financial Indicators */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
                  <span className="text-[10px] text-[var(--color-text-muted)] font-mono block">ALLOWANCE</span>
                  <span className="text-base sm:text-lg font-black text-[var(--color-text-contrast)] mt-1 block">
                    {current.allowance}
                  </span>
                </div>
                <div className="p-3 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
                  <span className="text-[10px] text-[var(--color-text-muted)] font-mono block">OUTFLOW</span>
                  <span className="text-base sm:text-lg font-black text-[var(--color-negative)] mt-1 block">
                    {current.spent}
                  </span>
                </div>
                <div className="p-3 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
                  <span className="text-[10px] text-[var(--color-text-muted)] font-mono block">SAFE BUFFER</span>
                  <span className="text-base sm:text-lg font-black text-[var(--color-primary)] mt-1 block">
                    {current.remaining}
                  </span>
                </div>
              </div>

              {/* Progress utilization bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[var(--color-text-secondary)]">Budget Consumed ({current.pct}%)</span>
                  <span className="text-[var(--color-primary)] font-bold">Burn Velocity: {current.safeDaily}</span>
                </div>
                <ProgressBar value={current.pct} height="md" />
              </div>

              {/* Simulated mini ledger transactions */}
              <div className="space-y-2 pt-2 border-t border-[var(--color-border)]">
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider text-[var(--color-text-muted)] block">
                  Recent Campus Activity ({current.label}):
                </span>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-[var(--color-surface)] text-xs">
                  <span className="text-[var(--color-text-contrast)] font-medium">Campus Canteen & Xerox</span>
                  <span className="font-mono text-[var(--color-negative)] font-bold">-₹185</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-[var(--color-surface)] text-xs">
                  <span className="text-[var(--color-text-contrast)] font-medium">Accommodation / Mess Advance</span>
                  <span className="font-mono text-[var(--color-negative)] font-bold">-{current.rent}</span>
                </div>
              </div>

              {/* Bottom Card CTA */}
              <div className="pt-2 flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
                <span className="font-mono text-[11px]">{current.topNote}</span>
                <Link href="/dashboard" className="text-[var(--color-primary)] font-bold flex items-center gap-1 hover:underline">
                  Launch Demo <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
