'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, TrendingDown, Zap, Shield } from 'lucide-react';
import { ProgressBar } from '@/components/ui/ProgressBar';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

export function HeroSection() {
  const [activeMode, setActiveMode] = useState<'pg' | 'hostel' | 'family'>('pg');

  const modeData = {
    pg: {
      label: 'PG / Rented Flat',
      allowance: '₹18,000',
      spent: '₹11,885',
      remaining: '₹6,115',
      safeDaily: '₹764',
      pct: 66,
    },
    hostel: {
      label: 'Campus Hostel',
      allowance: '₹14,000',
      spent: '₹8,920',
      remaining: '₹5,080',
      safeDaily: '₹635',
      pct: 64,
    },
    family: {
      label: 'Day Scholar',
      allowance: '₹8,500',
      spent: '₹4,950',
      remaining: '₹3,550',
      safeDaily: '₹443',
      pct: 58,
    },
  };

  const current = modeData[activeMode];

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[var(--color-background)]">
      {/* Subtle radial background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(255,122,0,0.09) 0%, rgba(250,204,21,0.04) 40%, transparent 70%)',
        }}
      />
      {/* Dot grid */}
      <div className="absolute inset-0 dot-bg opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-20 w-full">
        <motion.div
          variants={stagger}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center"
        >
          {/* Left — Copy */}
          <div className="space-y-8">
            {/* Eyebrow */}
            <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
              <span className="inline-flex items-center gap-2 text-[11px] font-medium tracking-widest uppercase text-[var(--color-text-muted)] border border-[var(--color-border)] rounded-full px-3.5 py-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />
                Student Financial OS
              </span>
            </motion.div>

            {/* Headline */}
            <motion.div variants={fadeUp} transition={{ duration: 0.5, delay: 0.05 }}>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.0] text-[var(--color-text-contrast)]">
                Know your{' '}
                <span className="text-[var(--color-primary)]">
                  safe spend
                </span>
                {' '}today.
              </h1>
            </motion.div>

            {/* Subtext */}
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-base text-[var(--color-text-secondary)] leading-relaxed max-w-md"
            >
              Built for Indian college students — fast UPI logging, instant budget alerts, savings goals, and a live daily spending pace.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="flex flex-wrap items-center gap-3"
            >
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-accent-gradient text-[var(--color-text-on-primary)] text-sm font-semibold hover:opacity-95 transition-all accent-glow"
              >
                Start for free
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-xl border border-[var(--color-border)] text-[var(--color-text)] text-sm font-medium hover:border-[var(--color-border-hover)] hover:bg-[var(--color-surface)] transition-all"
              >
                View demo
              </Link>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap items-center gap-5 pt-2"
            >
              {[
                { icon: Shield, label: 'No bank access' },
                { icon: Zap, label: '100% free' },
                { icon: TrendingDown, label: 'Private storage' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
                  <Icon className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                  <span>{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Live Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="bg-[var(--color-card)] border border-[var(--color-card-border)] rounded-2xl overflow-hidden">
              {/* Card header */}
              <div className="flex items-center justify-between p-5 border-b border-[var(--color-border)]">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[var(--color-text-muted)] font-medium">
                    Budget Preview
                  </span>
                  <p className="text-sm font-semibold text-[var(--color-text-contrast)] mt-0.5">
                    {current.label}
                  </p>
                </div>
                <div className="flex items-center gap-1 bg-[var(--color-surface)] border border-[var(--color-border)] p-1 rounded-lg">
                  {(['pg', 'hostel', 'family'] as const).map((m) => (
                    <button
                      key={m}
                      onClick={() => setActiveMode(m)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all cursor-pointer ${
                        activeMode === m
                          ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)]'
                          : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
                      }`}
                    >
                      {m === 'pg' ? 'PG' : m === 'hostel' ? 'Hostel' : 'Home'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Safe spend hero number */}
              <div className="p-5 border-b border-[var(--color-border)]">
                <span className="text-[11px] text-[var(--color-text-muted)] font-medium uppercase tracking-wider">
                  Safe to spend today
                </span>
                <div className="flex items-end gap-3 mt-2">
                  <span className="text-5xl font-bold text-[var(--color-primary)] tabular-nums tracking-tight">
                    {current.safeDaily}
                  </span>
                  <span className="text-[var(--color-text-muted)] text-sm mb-1">/ day</span>
                </div>
                <p className="text-xs text-[var(--color-text-muted)] mt-1.5">
                  Based on {current.remaining} remaining · 8 days left
                </p>
              </div>

              {/* Metrics row */}
              <div className="grid grid-cols-3 divide-x divide-[var(--color-border)]">
                {[
                  { label: 'Allowance', value: current.allowance, color: 'text-[var(--color-text-contrast)]' },
                  { label: 'Spent', value: current.spent, color: 'text-[var(--color-negative)]' },
                  { label: 'Remaining', value: current.remaining, color: 'text-[var(--color-primary)]' },
                ].map(({ label, value, color }) => (
                  <div key={label} className="p-4 text-center">
                    <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium block">
                      {label}
                    </span>
                    <span className={`text-sm font-bold mt-1 block tabular-nums ${color}`}>
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Progress */}
              <div className="p-5 space-y-2.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[var(--color-text-muted)]">Monthly utilization</span>
                  <span className="text-[var(--color-text-contrast)] font-semibold tabular-nums">{current.pct}%</span>
                </div>
                <ProgressBar value={current.pct} color="bg-[var(--color-primary)]" height="sm" />

                {/* Alert strip */}
                <div className="flex items-center justify-between pt-1 p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-[11px]">
                  <span className="text-[var(--color-text-muted)]">
                    ⚠ Food & Dining at 89% of limit
                  </span>
                  <Link
                    href="/dashboard"
                    className="text-[var(--color-primary)] font-semibold hover:underline ml-2 shrink-0"
                  >
                    View →
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
