import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function AboutPage() {
  return (
    <div className="py-16 sm:py-24 bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <Badge variant="navy">Our Mission & Purpose</Badge>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[var(--color-text-contrast)] tracking-tight leading-tight">
            Financial awareness should start during student life.
          </h1>
          <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed max-w-2xl mx-auto">
            College is often the first time young adults manage a monthly budget, pay rent, and make
            everyday trade-offs. We believe responsible money habits shouldn’t require financial
            stress.
          </p>
        </div>

        {/* Narrative Section */}
        <div className="space-y-8 text-[var(--color-text-secondary)] leading-relaxed text-base">
          <Card className="p-8 border-[var(--color-card-border)] bg-[var(--color-card)] space-y-4">
            <h2 className="text-2xl font-bold text-[var(--color-text-contrast)]">
              The Reality of Student Finances
            </h2>
            <p>
              Whether studying far from home in a university hostel, sharing a PG apartment with
              batchmates, or commuting daily as a day scholar, college students face a unique set of
              financial challenges. Pocket money arrives in lump sums, bills are split across UPI,
              and academic expenses like semester exam fees, reference textbooks, and lab kits arise
              unexpectedly.
            </p>
            <p>
              Traditional financial software is designed for salaried professionals with mortgages,
              investments, and corporate expense reports. They are cluttered, overwhelming, and
              unhelpful for a student trying to decide if they have enough balance to enjoy a weekend
              dinner without running out of cash before the month ends.
            </p>
          </Card>

          <Card className="p-8 border-[var(--color-card-border)] bg-[var(--color-card)] space-y-4">
            <h2 className="text-2xl font-bold text-[var(--color-text-contrast)]">
              The Purpose of Student Budget Analyzer
            </h2>
            <p>
              <strong>Student Budget Analyzer</strong> was conceived to solve this exact gap: a
              focused, student-first platform where every rupee has a purpose, but no student feels
              guilty for enjoying their college years.
            </p>
            <p>
              Our philosophy is rooted in three foundational principles:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-[var(--color-surface)] p-4 rounded-xl border border-[var(--color-border)]">
                <span className="text-xs font-bold text-[var(--color-primary)] uppercase font-mono">Principle 1</span>
                <h4 className="font-bold text-[var(--color-text-contrast)] mt-1 mb-1">Total Transparency</h4>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  Knowing where your allowance went removes anxiety and replaces it with control.
                </p>
              </div>
              <div className="bg-[var(--color-surface)] p-4 rounded-xl border border-[var(--color-border)]">
                <span className="text-xs font-bold text-[var(--color-primary)] uppercase font-mono">Principle 2</span>
                <h4 className="font-bold text-[var(--color-text-contrast)] mt-1 mb-1">Realistic Habits</h4>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  Budgeting should never mean missing out on friendships, campus events, or travel.
                </p>
              </div>
              <div className="bg-[var(--color-surface)] p-4 rounded-xl border border-[var(--color-border)]">
                <span className="text-xs font-bold text-[var(--color-primary)] uppercase font-mono">Principle 3</span>
                <h4 className="font-bold text-[var(--color-text-contrast)] mt-1 mb-1">Foresight Over Regret</h4>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  Planning semester milestones prevents end-of-term financial scrambles.
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* CTA */}
        <div className="text-center pt-4">
          <Link href="/signup">
            <Button variant="primary" size="lg" icon={<ArrowRight className="w-5 h-5 ml-1" />}>
              Get Started Free
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
