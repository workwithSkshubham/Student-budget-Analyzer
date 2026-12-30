import React from 'react';
import Link from 'next/link';
import {
  Receipt,
  Tags,
  Sliders,
  BarChart3,
  Target,
  GraduationCap,
  Bot,
  ArrowRight,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';

export function CoreFeaturesSection() {
  const features = [
    {
      title: 'Daily Expense Tracking',
      description:
        'Log cash, UPI, and debit payments with dates and payment methods in one clean transaction ledger.',
      icon: Receipt,
      route: '/transactions',
      badge: 'Core Ledger',
    },
    {
      title: 'Smart Expense Categorization',
      description:
        'Organized into student-tailored buckets: Rent & Hostel, Mess, Books, Metro Transit, and Social Outings.',
      icon: Tags,
      route: '/budget',
      badge: 'Organized',
    },
    {
      title: 'Monthly Budget Management',
      description:
        'Set category budget caps and receive intuitive alerts before you overspend your monthly pocket money.',
      icon: Sliders,
      route: '/budget',
      badge: 'Budget Caps',
    },
    {
      title: 'Spending Analytics',
      description:
        'Interactive charts showing daily burn rates, category distributions, and month-over-month comparisons.',
      icon: BarChart3,
      route: '/analytics',
      badge: 'Visual Insights',
    },
    {
      title: 'Savings Goals',
      description:
        'Set targets for gadgets, trips, and certifications with live progress rings and target completion dates.',
      icon: Target,
      route: '/goals',
      badge: 'Goal Tracking',
    },
    {
      title: 'Academic-Year Planning',
      description:
        'Anticipate semester tuition fees, hostel rent, and travel costs so semester deadlines never surprise you.',
      icon: GraduationCap,
      route: '/planner',
      badge: 'Student Focused',
    },
    {
      title: 'AI-Powered Recommendations',
      description:
        'Consult an intelligent assistant that reviews your habits and provides realistic saving strategies.',
      icon: Bot,
      route: '/assistant',
      badge: 'AI Advisor',
    },
  ];

  return (
    <section className="py-20 bg-[var(--color-surface)] border-y border-[var(--color-border)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
          <div className="max-w-2xl">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--color-primary)]">
              FinTech Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--color-text-contrast)] tracking-tight mt-2">
              Everything a student needs to master money.
            </h2>
            <p className="text-[var(--color-text-secondary)] mt-3 text-base">
              A comprehensive suite of personal finance tools built specifically around college
              life, campus expenditures, and academic planning.
            </p>
          </div>
          <Link
            href="/features"
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:underline"
          >
            Explore all features in depth <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Card
                key={idx}
                hover
                className="group relative flex flex-col justify-between border-[var(--color-card-border)] bg-[var(--color-card)] transition-all hover:border-[var(--color-border-hover)] hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-primary)] flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-[var(--color-surface)] text-[var(--color-text-secondary)] border border-[var(--color-border)]">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[var(--color-text-contrast)] mb-2 group-hover:text-[var(--color-primary)] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--color-border)] flex items-center justify-between text-xs font-semibold text-[var(--color-text-muted)] group-hover:text-[var(--color-text-contrast)]">
                  <span>Open in Workspace</span>
                  <Link href={item.route} className="flex items-center gap-1 text-[var(--color-primary)]">
                    Open <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
