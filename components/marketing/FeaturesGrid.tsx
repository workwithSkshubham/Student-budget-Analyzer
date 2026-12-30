'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Receipt,
  PieChart,
  BarChart3,
  Target,
  GraduationCap,
  Bot,
  ArrowUpRight,
} from 'lucide-react';

const features = [
  {
    icon: Receipt,
    title: 'Expense Tracking',
    description: 'Log UPI, cash, and debit payments instantly. Auto-categorized for college life.',
    route: '/transactions',
  },
  {
    icon: PieChart,
    title: 'Budget Limits',
    description: 'Set monthly caps per category. Get alerts before you overspend.',
    route: '/budget',
  },
  {
    icon: BarChart3,
    title: 'Analytics',
    description: 'Visual burn rates, category splits, and month-over-month comparisons.',
    route: '/analytics',
  },
  {
    icon: Target,
    title: 'Savings Goals',
    description: 'Save for laptops, trips, or certifications with live progress tracking.',
    route: '/goals',
  },
  {
    icon: GraduationCap,
    title: 'Semester Planner',
    description: 'Anticipate tuition, hostel fees, and academic deadlines far in advance.',
    route: '/planner',
  },
  {
    icon: Bot,
    title: 'AI Advisor',
    description: 'Get personalized saving strategies based on your spending habits.',
    route: '/assistant',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } },
};

export function FeaturesGrid() {
  return (
    <section className="py-24 bg-[var(--color-background)] border-t border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-[11px] uppercase tracking-widest font-medium text-[var(--color-text-muted)] block mb-4">
            Everything you need
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--color-text-contrast)] leading-tight">
            Built for how{' '}
            <span className="text-[var(--color-primary)]">students</span> actually spend.
          </h2>
          <p className="text-[var(--color-text-secondary)] mt-5 text-base leading-relaxed">
            A complete personal finance OS — from daily UPI tracking to semester-level planning.
          </p>
        </div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--color-border)] rounded-2xl overflow-hidden border border-[var(--color-border)]"
        >
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <motion.div key={feat.title} variants={item}>
                <Link
                  href={feat.route}
                  className="group flex flex-col p-8 bg-[var(--color-background)] hover:bg-[var(--color-surface)] transition-colors duration-200 h-full"
                >
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-surface-elevated)] border border-[var(--color-border)] flex items-center justify-center mb-5 group-hover:border-[var(--color-primary)]/30 group-hover:bg-[var(--color-primary-dim)] transition-all duration-200">
                    <Icon className="w-5 h-5 text-[var(--color-text-muted)] group-hover:text-[var(--color-primary)] transition-colors duration-200" />
                  </div>
                  <h3 className="text-sm font-semibold text-[var(--color-text-contrast)] mb-2 group-hover:text-[var(--color-primary)] transition-colors duration-200">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed flex-1">
                    {feat.description}
                  </p>
                  <div className="flex items-center gap-1 mt-5 text-[11px] font-medium text-[var(--color-text-muted)] group-hover:text-[var(--color-primary)] transition-colors duration-200">
                    <span>Explore</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
