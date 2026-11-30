import React from 'react';
import Link from 'next/link';
import {
  Receipt,
  Tags,
  Sliders,
  BarChart3,
  Target,
  GraduationCap,
  Lightbulb,
  Repeat,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function FeaturesPage() {
  const featuresList = [
    {
      id: 'tracking',
      title: '1. Expense Tracking',
      subtitle: 'Effortless logging for daily campus cashflows',
      description:
        'Log cash, UPI, and debit expenses in seconds. Track payment methods, add notes for split bills, and never wonder where your pocket money vanished by the 20th of the month.',
      icon: Receipt,
      points: [
        'Quick-add modal accessible from anywhere',
        'Record UPI, Cash, Debit Card, or Net Banking',
        'Searchable ledger with real-time running balance',
      ],
    },
    {
      id: 'categorization',
      title: '2. Student Categorization',
      subtitle: 'Built around actual college life buckets',
      description:
        'Unlike generic corporate trackers, our categories mirror student existence: Hostel & PG rent, mess bills, evening canteen chai, photocopy xerox, textbooks, and weekend social outings.',
      icon: Tags,
      points: [
        'Tailored student buckets: Mess, Canteen, Books, Transit',
        'Instant distribution breakdown',
        'Distinguishes fixed hostel rent from flexible dining outflows',
      ],
    },
    {
      id: 'budget-mgmt',
      title: '3. Monthly Budget Limits',
      subtitle: 'Guardrails that prevent month-end panic',
      description:
        'Set soft caps per category. Get gentle visual alerts when your Food or Entertainment spending crosses 80% and 100% of your allocated monthly allowance.',
      icon: Sliders,
      points: [
        'Category-level limit controls',
        'Visual progress bars with threshold color changes',
        'Safe daily spending pace indicator',
      ],
    },
    {
      id: 'analytics',
      title: '4. Spending Insights',
      subtitle: 'Discover where your allowance really goes',
      description:
        'Visual charts illustrate your day-by-day cashflow pace, weekend vs weekday spending, and top discretionary categories.',
      icon: BarChart3,
      points: [
        '7-day daily spend distribution graph',
        'Month-over-month trajectory comparison',
        'Identifies unplanned snack runs and food delivery',
      ],
    },
    {
      id: 'savings',
      title: '5. Savings Goals',
      subtitle: 'Save for what actually matters to you',
      description:
        'Whether you want a new coding laptop, funds for a semester road trip, or certification exam fees, create dedicated milestone targets.',
      icon: Target,
      points: [
        'Visual progress toward each target amount',
        'Add ad-hoc contributions from freelance gig earnings',
        'Realistic completion estimations without starving daily mess food',
      ],
    },
    {
      id: 'academic-planner',
      title: '6. Semester Planner',
      subtitle: 'Plan tuition, rent deposits, and annual fees',
      description:
        'Map out tuition deadlines, hostel caution deposits, and travel home across semesters so big payments never catch you unprepared.',
      icon: GraduationCap,
      points: [
        'Structured around Monsoon & Spring semesters',
        'Track Paid vs Pending commitments',
        'Highlights upcoming semester registration fees',
      ],
    },
    {
      id: 'ai-advisor',
      title: '7. Smart Tips (Rule-Based Demo)',
      subtitle: 'Helpful recommendations tuned for college life',
      description:
        'Receive smart tips: when to substitute ad-hoc cafe delivery for mess dinners, how to save ₹2,000 before exams, and how your current daily pace tracks against month-end.',
      icon: Lightbulb,
      points: [
        'Context-aware answers based on your actual logged records',
        'Actionable habit recommendations without moralizing guilt',
        'Helps optimize student commute and food expenses',
      ],
    },
    {
      id: 'recurring',
      title: '8. Recurring Subscriptions & Bills',
      subtitle: 'Keep tabs on recurring student commitments',
      description:
        'Monitor monthly PG Wi-Fi fees, mobile recharges, OTT student subscriptions, and library membership renewals.',
      icon: Repeat,
      points: [
        'Centralized dashboard card for upcoming 10-day bills',
        'Prevent late fee penalties on internet or rent',
        'Keep flatmates aligned on shared utility costs',
      ],
    },
  ];

  return (
    <div className="py-16 sm:py-24 bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="default">Complete Capabilities</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--color-text-contrast)] tracking-tight">
            FinTech Tools Designed for College Life
          </h1>
          <p className="text-[var(--color-text-secondary)] text-base sm:text-lg leading-relaxed">
            Every feature is purpose-built to address the realities of student spending — from
            shared hostel rent and mess bills to semester project costs and pocket money management.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuresList.map((f) => {
            const Icon = f.icon;
            return (
              <Card
                key={f.id}
                className="p-7 border-[var(--color-card-border)] bg-[var(--color-card)] flex flex-col justify-between hover:shadow-md transition-all"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-primary)] mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--color-text-contrast)] mb-0.5">{f.title}</h3>
                  <span className="text-xs font-semibold text-[var(--color-primary)] block mb-2.5">
                    {f.subtitle}
                  </span>
                  <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm leading-relaxed mb-5">
                    {f.description}
                  </p>

                  <div className="space-y-2 pt-3 border-t border-[var(--color-border)]">
                    {f.points.map((pt, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[var(--color-text-contrast)] font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--color-primary)] shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-[var(--color-border)] flex justify-between items-center text-xs">
                  <span className="text-[var(--color-text-muted)] font-medium">Student Module</span>
                  <Link href="/dashboard" className="text-[var(--color-primary)] font-semibold hover:underline flex items-center gap-1">
                    Try In Workspace <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center pt-4">
          <Link href="/signup">
            <Button variant="primary" size="lg" icon={<ArrowRight className="w-4 h-4 ml-1" />}>
              Get Started Free
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
