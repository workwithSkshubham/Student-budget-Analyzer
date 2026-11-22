'use client';

import React from 'react';
import { UserCheck, Wallet2, PieChart, ShieldAlert, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export function HowItWorksSection() {
  const steps = [
    {
      step: '01',
      tag: '[01 // PROFILE]',
      title: 'Initialize Your Profile',
      description:
        'Specify your campus, monthly allowance, and living archetype: Hostel mess resident, private PG flatmate, or family commuter.',
      highlight: 'Tailors budget baselines in < 60s',
      icon: UserCheck,
    },
    {
      step: '02',
      tag: '[02 // LOG]',
      title: 'Log Outflows in Seconds',
      description:
        'Frictionless transaction entry for UPI payments, canteen chai, photocopy printouts, metro cards, and weekend treats.',
      highlight: 'Zero latency micro-logging',
      icon: Wallet2,
    },
    {
      step: '03',
      tag: '[03 // REVEAL]',
      title: 'Uncover Spending Dynamics',
      description:
        'Interactive category distribution, daily burn velocity, and early warning radar when dining or delivery approaches limit.',
      highlight: 'Predictive run-rate analysis',
      icon: PieChart,
    },
    {
      step: '04',
      tag: '[04 // ACCELERATE]',
      title: 'Hit Real Goals Safely',
      description:
        'Ring-fence savings for tech upgrades, semester road trips, and exam prep without starving social college experiences.',
      highlight: 'Automated goal telemetry',
      icon: ShieldAlert,
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-[var(--color-background)] text-[var(--color-text)] relative overflow-hidden border-t border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-[var(--color-border)] gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-xs font-mono font-bold text-[var(--color-primary)] uppercase tracking-wider mb-4">
              [02 // EXECUTION PROTOCOL]
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[var(--color-text-contrast)] uppercase leading-tight font-sans">
              HOW THE SYSTEM <span className="text-[var(--color-primary)]">OPERATES</span>
            </h2>
            <p className="text-[var(--color-text-secondary)] mt-3 text-base sm:text-lg">
              No spreadsheets, no manual reconciliations. Four streamlined steps engineered to give college students absolute cashflow clarity.
            </p>
          </div>

          <div className="hidden md:block text-right font-mono text-xs text-[var(--color-text-muted)]">
            <span>DISCIPLINE // METRICS // INDEPENDENCE</span>
            <div className="text-[var(--color-primary)] font-bold mt-1">LATENCY: 0.04 SEC</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group relative bg-[var(--color-card)] hover:bg-[var(--color-surface-elevated)] rounded-2xl p-7 border border-[var(--color-card-border)] hover:border-[var(--color-border-hover)] transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm"
              >
                {/* Background Giant Monospace Watermark Number */}
                <span className="absolute -bottom-4 -right-2 text-7xl font-mono font-black text-[var(--color-text-muted)]/10 group-hover:text-[var(--color-primary)]/15 select-none transition-colors pointer-events-none">
                  {item.step}
                </span>

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono font-bold text-[var(--color-primary)] tracking-widest uppercase">
                      {item.tag}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-contrast)] group-hover:text-[var(--color-primary)] group-hover:border-[var(--color-primary)]/40 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-[var(--color-text-contrast)] mb-3 group-hover:text-[var(--color-primary)] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--color-border)] flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[var(--color-primary)] font-medium">
                    {item.highlight}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--color-text-muted)] group-hover:text-[var(--color-primary)] transition-colors" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-primary)] animate-ping" />
            <span className="text-sm font-medium text-[var(--color-text-contrast)]">
              Ready to take control of your college spending habits?
            </span>
          </div>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--color-primary)] text-[var(--color-text-on-primary)] font-bold text-xs uppercase tracking-wider transition-opacity hover:opacity-90 shadow-sm cursor-pointer"
          >
            Launch Free Account →
          </Link>
        </div>
      </div>
    </section>
  );
}
