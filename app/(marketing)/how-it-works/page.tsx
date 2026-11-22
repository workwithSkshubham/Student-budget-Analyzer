import React from 'react';
import Link from 'next/link';
import {
  UserCheck,
  Wallet,
  Receipt,
  PieChart,
  Target,
  Bot,
  ArrowRight,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function HowItWorksPage() {
  const steps = [
    {
      number: '01',
      title: 'Register & Configure Student Profile',
      description:
        'Tell us whether you live in a college hostel, rented PG, or with your family, and set your regular monthly allowance or pocket money.',
      icon: UserCheck,
      details: [
        'Takes under 60 seconds',
        'Tailors rent & mess categories to your accommodation',
        'Zero bank account or KYC verification required',
      ],
    },
    {
      number: '02',
      title: 'Enter Monthly Allowance or Funds',
      description:
        'Set your baseline allowance at the start of the month, whether from parents, an internship stipend, or freelance coding gigs.',
      icon: Wallet,
      details: [
        'Supports multiple income sources',
        'Automatically calculates safe daily burn rate',
        'Establishes your monthly spending ceiling',
      ],
    },
    {
      number: '03',
      title: 'Record Daily Campus Expenses',
      description:
        'Whenever you pay via UPI QR code, grab canteen samosas, or pay for xerox prints, log it in one quick tap.',
      icon: Receipt,
      details: [
        'Instant modal with common student quick-tags',
        'Tag as UPI, Cash, Debit Card, or Net Banking',
        'Optionally add notes for roommate bill splits',
      ],
    },
    {
      number: '04',
      title: 'Review Categorized Spending',
      description:
        'Watch your expenses automatically organize into clear buckets: Rent & PG, Food & Dining, Travel & Metro, and Academic Supplies.',
      icon: PieChart,
      details: [
        'Distinguishes fixed costs from flexible spending',
        'Color-coded visual progress indicators',
        'Identifies unplanned impulse snack runs',
      ],
    },
    {
      number: '05',
      title: 'Set Monthly Budgets & Guardrails',
      description:
        'Assign spending limits to categories like Dining or Social Outings so you don’t exhaust your money before month-end.',
      icon: Target,
      details: [
        'Visual threshold alerts at 85% and 100% capacity',
        'Dynamic safe daily burn rate indicator',
        'Prevents end-of-semester financial stress',
      ],
    },
    {
      number: '06',
      title: 'Get Intelligent Student Insights',
      description:
        'Receive smart tips: when to substitute cafe deliveries for mess food, and how to save ₹2,000 before exams.',
      icon: Bot,
      details: [
        'Tailored recommendations based on actual records',
        'Encourages sensible habits without moralizing',
        'Keeps social college life intact',
      ],
    },
  ];

  return (
    <div className="py-16 sm:py-24 bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="navy">System Workflow</Badge>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[var(--color-text-contrast)] tracking-tight">
            How Student Budget Analyzer Works
          </h1>
          <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed">
            From the first rupee of your monthly allowance to achieving long-term campus goals,
            here is how our structured six-step workflow brings clarity to your college finances.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <Card
                key={s.number}
                className="p-7 border-[var(--color-card-border)] bg-[var(--color-card)] flex flex-col justify-between hover:shadow-lg transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-3xl font-black font-mono text-[var(--color-primary)]">
                      {s.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-primary)]">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-[var(--color-text-contrast)] mb-2">{s.title}</h3>
                  <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm leading-relaxed mb-5">
                    {s.description}
                  </p>

                  <div className="space-y-2 pt-4 border-t border-[var(--color-border)]">
                    {s.details.map((d, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-[var(--color-text-secondary)]">
                        <span className="text-[var(--color-primary)] font-bold font-mono">✓</span>
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--color-border)] text-xs font-mono text-[var(--color-text-muted)]">
                  Step {s.number} of 06
                </div>
              </Card>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] p-8 sm:p-12 text-center max-w-4xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-text-contrast)]">
            Ready to experience effortless student budgeting?
          </h2>
          <p className="text-[var(--color-text-secondary)] text-sm sm:text-base max-w-xl mx-auto">
            Get started in under two minutes. No bank logins, no ads, and no complicated setup.
          </p>
          <div className="pt-2">
            <Link href="/signup">
              <Button variant="primary" size="lg" icon={<ArrowRight className="w-5 h-5 ml-1" />}>
                Get Started Free
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
