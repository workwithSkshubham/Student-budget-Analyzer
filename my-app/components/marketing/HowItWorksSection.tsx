'use client';

import React from 'react';
import { UserCheck, Wallet2, PieChart, Target, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function HowItWorksSection() {
  const steps = [
    {
      step: '01',
      tag: 'Step 1',
      title: 'Set Your Living Style',
      description:
        'Select your arrangement: Hostel mess resident, private PG flatmate, or day scholar with family.',
      highlight: 'Takes under 30 seconds',
      icon: UserCheck,
    },
    {
      step: '02',
      tag: 'Step 2',
      title: 'Log Daily Expenses',
      description:
        'Fast transaction entry for UPI payments, canteen chai, xerox printouts, and metro transit.',
      highlight: 'Quick UPI & cash tags',
      icon: Wallet2,
    },
    {
      step: '03',
      tag: 'Step 3',
      title: 'See Safe Daily Spend',
      description:
        'Instant view of how much you can spend per day without running out of money before month end.',
      highlight: 'Prevents month-end crunch',
      icon: PieChart,
    },
    {
      step: '04',
      tag: 'Step 4',
      title: 'Reach Savings Goals',
      description:
        'Save for laptops, semester trips, and certification exams with calm milestone progress bars.',
      highlight: 'Clear progress tracking',
      icon: Target,
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-[var(--color-background)] text-[var(--color-text)] border-t border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[var(--color-border)] gap-4">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-primary)] block mb-1.5">
              Simple 4-Step Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-text-contrast)]">
              How Student Budget works
            </h2>
            <p className="text-[var(--color-text-secondary)] mt-2 text-sm sm:text-base">
              No complex formulas or confusing bank syncs. Just straightforward cashflow clarity for your semester.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-[var(--color-card)] rounded-2xl p-6 border border-[var(--color-card-border)] flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-semibold text-[var(--color-primary)] uppercase">
                      {item.tag}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-contrast)]">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-[var(--color-text-contrast)] mb-2">
                    {item.title}
                  </h3>

                  <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--color-border)] text-[11px] text-[var(--color-primary)] font-medium">
                  {item.highlight}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-10 p-5 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs sm:text-sm font-medium text-[var(--color-text-contrast)]">
            Ready to take control of your college spending?
          </span>
          <Link href="/dashboard">
            <Button variant="primary" size="sm" icon={<ArrowRight className="w-4 h-4" />}>
              Open Student Demo
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
