import React from 'react';
import { Card } from '@/components/ui/Card';
import { Eye, TrendingUp, PiggyBank, CalendarRange } from 'lucide-react';

export function BenefitsSection() {
  const benefits = [
    {
      index: '01',
      title: 'Fast Daily Expense Logging',
      description:
        'Log UPI transactions, canteen meals, and printout expenses in seconds. Stay aware of where your monthly pocket money flows.',
      icon: Eye,
      tag: '69.8% Most Requested',
    },
    {
      index: '02',
      title: 'Monthly Budget & Food Alerts',
      description:
        'Visual category breakdowns separate your essential rent and mess commitments from ad-hoc food delivery orders.',
      icon: TrendingUp,
      tag: '52.8% Food Outflow',
    },
    {
      index: '03',
      title: 'Student Savings Goals',
      description:
        'Set achievable milestones for coding laptops, semester road trips, and certification exams without missing out on student life.',
      icon: PiggyBank,
      tag: 'Targeted Vaults',
    },
    {
      index: '04',
      title: 'Semester Fee Planning',
      description:
        'Map out tuition deadlines, hostel caution deposits, and travel home across semesters so big payments never catch you unprepared.',
      icon: CalendarRange,
      tag: 'Semester Calendar',
    },
  ];

  return (
    <section className="py-20 bg-[var(--color-surface)] border-t border-[var(--color-border)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-primary)] block mb-1.5">
              Built From 53 Student Interviews
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-text-contrast)] tracking-tight">
              Designed for actual student habits
            </h2>
          </div>
          <p className="text-[var(--color-text-secondary)] text-sm sm:text-base max-w-md">
            Focuses on what students asked for: fast UPI tracking, food budget warnings, and a clear daily safe spending amount.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <Card
                key={b.index}
                className="flex flex-col justify-between border-[var(--color-card-border)] bg-[var(--color-card)] p-6 relative group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-lg font-bold text-[var(--color-text-muted)] group-hover:text-[var(--color-primary)] transition-colors">
                      {b.index}
                    </span>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-primary)]">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <span className="text-[11px] font-semibold text-[var(--color-primary)] block mb-1">
                    {b.tag}
                  </span>
                  <h3 className="text-base font-bold text-[var(--color-text-contrast)] mb-2">{b.title}</h3>
                  <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm leading-relaxed">{b.description}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
