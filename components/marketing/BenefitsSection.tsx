import React from 'react';
import { Card } from '@/components/ui/Card';
import { Eye, TrendingUp, PiggyBank, CalendarRange } from 'lucide-react';

export function BenefitsSection() {
  const benefits = [
    {
      index: '01',
      title: 'Track Every Outflow',
      description:
        'Log UPI transactions, canteen meals, and cash xerox expenses in seconds. Stay aware of where your monthly allowance actually flows.',
      icon: Eye,
      tag: 'Real-time Awareness',
    },
    {
      index: '02',
      title: 'Understand Your Spending',
      description:
        'Visual category breakdowns separate your essential rent and mess commitments from impulsive weekend outings and late-night food delivery.',
      icon: TrendingUp,
      tag: 'Clear Categorization',
    },
    {
      index: '03',
      title: 'Build Better Saving Habits',
      description:
        'Set achievable milestones for coding laptops, semester road trips, and certification exams without starving your daily student life.',
      icon: PiggyBank,
      tag: 'Targeted Milestones',
    },
    {
      index: '04',
      title: 'Plan Ahead With Foresight',
      description:
        'Map out tuition deadlines, hostel caution deposits, and travel home across semesters so big payments never catch you unprepared.',
      icon: CalendarRange,
      tag: 'Semester Preparedness',
    },
  ];

  return (
    <section className="py-24 bg-[var(--color-surface)] border-t border-[var(--color-border)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[var(--color-primary)] block mb-2">
              [SYSTEM CORE VALUE] • STUDENT ADVANTAGE
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--color-text-contrast)] tracking-tight uppercase">
              Your Finances, Finally Under Control.
            </h2>
          </div>
          <p className="text-[var(--color-text-secondary)] text-sm sm:text-base max-w-md">
            Designed specifically for student allowances, irregular gig incomes, and real college
            expenses. No complex corporate finance jargon.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <Card
                key={b.index}
                hover
                className="flex flex-col justify-between border-[var(--color-card-border)] bg-[var(--color-card)] transition-all duration-300 hover:-translate-y-1.5 p-7 relative group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xl font-black text-[var(--color-text-muted)] group-hover:text-[var(--color-primary)] transition-colors">
                      {b.index}
                    </span>
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-primary)] group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-text-on-primary)] transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <span className="text-[10px] font-mono font-bold text-[var(--color-primary)] uppercase tracking-wider block mb-1">
                    {b.tag}
                  </span>
                  <h3 className="text-lg font-bold text-[var(--color-text-contrast)] mb-2">{b.title}</h3>
                  <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm leading-relaxed">{b.description}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--color-border)] flex items-center justify-between text-[11px] font-mono text-[var(--color-text-muted)] group-hover:text-[var(--color-text-contrast)]">
                  <span>SYSTEM FEATURE</span>
                  <span>READY →</span>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
