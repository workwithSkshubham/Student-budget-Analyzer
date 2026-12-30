'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Lightbulb, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function AiAssistantSection() {
  const [selectedPromptIndex, setSelectedPromptIndex] = useState(0);

  const sampleConversations = [
    {
      prompt: 'Where did I spend the most this month, and how can I save ₹2,000 before exams?',
      response: {
        highlight: 'Food & Dining at ₹4,005 is your primary variable expense.',
        points: [
          'Shift 4 late-night cafe orders to hostel mess dinners: saves ~₹700',
          'Avail the monthly student metro concession pass: saves ~₹250',
          'Allocate 20% of your freelance gig directly to savings: saves ₹900',
        ],
        verdict: 'Total saving potential: ~₹1,850+ without skipping your weekend social life.',
      },
    },
    {
      prompt: 'Can I afford to attend the tech symposium next month on my current budget?',
      response: {
        highlight: 'Current November savings pace is healthy at ₹764/day surplus.',
        points: [
          'Estimated symposium trip budget (Train + Hostel): ~₹4,500',
          'Projected month-end buffer at current pace: ~₹3,800',
          'Shortfall is ~₹700, easily covered by capping ad-hoc food delivery next week.',
        ],
        verdict: 'On track: You can attend if you maintain sub-₹250 daily casual spend.',
      },
    },
    {
      prompt: 'Am I on track for my coding laptop upgrade goal by June 2027?',
      response: {
        highlight: '62% funded (₹34,000 saved out of ₹55,000 target).',
        points: [
          'Remaining needed: ₹21,000 across 7 remaining months',
          'Required monthly contribution: ₹3,000/month',
          'Your freelance project allowance comfortably covers this pace.',
        ],
        verdict: 'Healthy pace: You are on track to achieve this milestone before semester end.',
      },
    },
  ];

  return (
    <section className="py-20 bg-[var(--color-background)] text-[var(--color-text)] border-t border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Description */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-xs font-semibold text-[var(--color-primary)]">
              <Lightbulb className="w-3.5 h-3.5" />
              <span>Smart Tips (Rule-Based Demo)</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-text-contrast)]">
              Helpful student financial suggestions
            </h2>

            <p className="text-[var(--color-text-secondary)] text-sm sm:text-base leading-relaxed">
              Managing money during college is unique: irregular pocket money, split Wi-Fi bills, hostel mess plans, and semester exam fees. Our advisor demo analyzes your logged records to give practical suggestions.
            </p>

            <div className="space-y-2.5 pt-1 text-xs sm:text-sm text-[var(--color-text-secondary)]">
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">✓</span>
                <span>Calculates safe daily spend based on remaining days in the month.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">✓</span>
                <span>Compares hostel mess dinners versus food delivery savings.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">✓</span>
                <span>Tracks upcoming semester fees and laptop targets.</span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <Link href="/assistant">
                <Button variant="primary" size="sm" icon={<MessageSquare className="w-4 h-4 mr-1" />}>
                  Try Smart Tips
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive Chat Preview */}
          <div className="lg:col-span-6">
            <div className="bg-[var(--color-card)] rounded-2xl border border-[var(--color-card-border)] p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--color-border)]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[var(--color-primary)] text-[var(--color-text-on-primary)] flex items-center justify-center font-bold text-xs">
                    💡
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[var(--color-text-contrast)]">Student Advisor Demo</h4>
                    <span className="text-[10px] text-[var(--color-text-muted)]">Rule-based recommendations</span>
                  </div>
                </div>
                <span className="sample-badge">[Sample data]</span>
              </div>

              {/* Sample prompt pills */}
              <div className="flex flex-wrap gap-1.5">
                {sampleConversations.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedPromptIndex(idx)}
                    className={`px-2.5 py-1 rounded-lg text-xs transition-all text-left cursor-pointer ${
                      selectedPromptIndex === idx
                        ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] font-semibold'
                        : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:text-[var(--color-text-contrast)]'
                    }`}
                  >
                    Q{idx + 1}: {item.prompt.slice(0, 32)}...
                  </button>
                ))}
              </div>

              {/* Active Conversation Bubble */}
              <div className="space-y-3 pt-1">
                <div className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-xs text-[var(--color-text-contrast)]">
                  <strong className="text-[var(--color-text-muted)] block text-[10px] uppercase mb-1">Student question:</strong>
                  {sampleConversations[selectedPromptIndex].prompt}
                </div>

                <div className="p-3.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-xs space-y-2">
                  <strong className="text-[var(--color-primary)] block text-xs">
                    {sampleConversations[selectedPromptIndex].response.highlight}
                  </strong>
                  <ul className="space-y-1 text-[var(--color-text-secondary)] pl-3 list-disc">
                    {sampleConversations[selectedPromptIndex].response.points.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                  <div className="pt-2 border-t border-[var(--color-border)] text-[11px] font-medium text-[var(--color-positive)]">
                    {sampleConversations[selectedPromptIndex].response.verdict}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
