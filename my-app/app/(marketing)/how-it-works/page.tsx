import React from 'react';
import Link from 'next/link';
import {
  UserCheck,
  Wallet,
  Receipt,
  PieChart,
  Target,
  Lightbulb,
  ArrowRight,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function HowItWorksPage() {
  const steps = [
    {
      number: '01',
      title: 'Set Student Profile',
      description:
        'Tell us whether you live in a college hostel, rented PG, or with your family, and set your regular monthly allowance.',
      icon: UserCheck,
      details: [
        'Takes under 30 seconds',
        'Tailors rent & mess categories to your living arrangement',
        'Zero bank account or KYC verification required',
      ],
    },
    {
      number: '02',
      title: 'Enter Monthly Allowance',
      description:
        'Set your baseline allowance at the start of the month from parents, stipends, or part-time projects.',
      icon: Wallet,
      details: [
        'Supports multiple income sources',
        'Calculates safe daily spending pace',
        'Establishes your monthly spending ceiling',
      ],
    },
    {
      number: '03',
      title: 'Record Daily Campus Expenses',
      description:
        'Whenever you pay via UPI QR code, grab canteen food, or pay for xerox prints, log it in one quick tap.',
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
        'Watch your expenses automatically organize into clear buckets: Rent & PG, Food & Dining, Travel, and Academic Supplies.',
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
        'Assign spending limits to categories like Dining or Outings so you don’t exhaust your money before month-end.',
      icon: Target,
      details: [
        'Visual threshold alerts at 85% and 100% capacity',
        'Dynamic safe daily spend indicator',
        'Prevents end-of-semester financial stress',
      ],
    },
    {
      number: '06',
      title: 'Get Helpful Student Tips',
      description:
        'Receive smart tips: when to substitute cafe deliveries for mess food, and how to save ₹2,000 before exams.',
      icon: Lightbulb,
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
          <Badge variant="default">Simple Workflow</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--color-text-contrast)] tracking-tight">
            How Student Budget Works
          </h1>
          <p className="text-[var(--color-text-secondary)] text-base sm:text-lg leading-relaxed">
            From your first day on campus to semester finals, here is how our application brings
            calm and control to your money.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <Card
                key={s.number}
                className="p-7 border-[var(--color-card-border)] bg-[var(--color-card)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-[var(--color-text-muted)]">
                      {s.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-primary)]">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-[var(--color-text-contrast)] mb-2">
                    {s.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">
                    {s.description}
                  </p>

                  <ul className="space-y-1.5 pt-3 border-t border-[var(--color-border)] text-xs text-[var(--color-text-secondary)]">
                    {s.details.map((d, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-[var(--color-primary)]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center pt-4">
          <Link href="/signup">
            <Button variant="primary" size="lg" icon={<ArrowRight className="w-4 h-4 ml-1" />}>
              Start Tracking Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
