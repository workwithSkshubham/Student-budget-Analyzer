'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Bot, Sparkles, MessageSquare, ArrowRight, CornerDownLeft } from 'lucide-react';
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
          'Allocate 20% of your freelance honorarium directly to your laptop vault: saves ₹900',
        ],
        verdict: 'Total saving potential: ₹1,850+ without skipping your weekend movie night.',
      },
    },
    {
      prompt: 'Can I afford to go to the Goa tech symposium next month on my current budget?',
      response: {
        highlight: 'Current November savings pace is healthy at ₹764/day surplus.',
        points: [
          'Estimated symposium trip budget (Train + Hostel stay): ~₹4,500',
          'Projected month-end buffer at current burn velocity: ~₹3,800',
          'Shortfall is only ~₹700, easily covered by capping ad-hoc Swiggy orders next week.',
        ],
        verdict: 'Approved: You are on track if you maintain sub-₹250 daily casual spend.',
      },
    },
    {
      prompt: 'Am I on track for my coding laptop upgrade goal by April 2027?',
      response: {
        highlight: '62% funded (₹34,000 saved out of ₹55,000 target).',
        points: [
          'Remaining needed: ₹21,000 across 5 remaining months',
          'Required monthly contribution: ₹4,200/month',
          'Your average freelance gig inflow covers ₹4,000 of this commitment.',
        ],
        verdict: 'High probability of completion: You are 12 days ahead of original schedule!',
      },
    },
  ];

  return (
    <section className="py-24 bg-[var(--color-background)] text-[var(--color-text)] relative overflow-hidden border-t border-[var(--color-border)]">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: AI Feature Description */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-xs font-mono font-bold text-[var(--color-primary)] uppercase tracking-wider">
              [04 // INTELLIGENCE COPILOT]
            </div>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[var(--color-text-contrast)] leading-tight uppercase font-sans">
              FINANCIAL INTELLIGENCE <br />
              <span className="text-[var(--color-primary)]">TUNED TO STUDENT REALITIES</span>
            </h2>

            <p className="text-[var(--color-text-secondary)] text-base sm:text-lg leading-relaxed">
              Managing cash during college is uniquely complex: erratic pocket money, split PG Wi-Fi bills, surprise lab records fees, and social canteen outings. Our embedded engine converts messy records into disciplined clarity.
            </p>

            <div className="space-y-3.5 pt-2 text-sm text-[var(--color-text-secondary)]">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[var(--color-primary)]/20 text-[var(--color-primary)] flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                  ✓
                </div>
                <span>Calculates dynamic daily safe burn rates based on remaining days.</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[var(--color-primary)]/20 text-[var(--color-primary)] flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                  ✓
                </div>
                <span>Categorizes hostel rent vs ad-hoc canteen snacks automatically.</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[var(--color-primary)]/20 text-[var(--color-primary)] flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                  ✓
                </div>
                <span>Flags upcoming semester fees and security deposit deadlines in advance.</span>
              </div>
            </div>

            <div className="pt-4 flex items-center gap-4">
              <Link href="/assistant">
                <Button
                  variant="primary"
                  size="md"
                  icon={<MessageSquare className="w-4 h-4 mr-1" />}
                >
                  Open Financial Advisor
                </Button>
              </Link>
              <Link href="/planner" className="text-xs font-mono text-[var(--color-text-secondary)] hover:text-[var(--color-text-contrast)] transition-colors flex items-center gap-1">
                Semester Timeline <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Illustrative Interactive Chat UI */}
          <div className="lg:col-span-6">
            <div className="bg-[var(--color-card)] rounded-3xl border border-[var(--color-card-border)] p-5 sm:p-7 shadow-2xl backdrop-blur-xl">
              {/* Header */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[var(--color-border)]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)] text-[var(--color-text-on-primary)] flex items-center justify-center shadow-md">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[var(--color-text-contrast)] tracking-wide">Campus Financial Engine</h3>
                    <span className="text-[10px] text-[var(--color-primary)] flex items-center gap-1 font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] animate-pulse" />
                      SYSTEM ONLINE • 12 TRANSACTIONS INDEXED
                    </span>
                  </div>
                </div>
                <span className="font-mono text-[10px] text-[var(--color-text-muted)] bg-[var(--color-surface)] px-2 py-1 rounded-md border border-[var(--color-border)]">
                  MODEL: ADVISOR-V2
                </span>
              </div>

              {/* Chat Thread */}
              <div className="space-y-4 text-xs min-h-[220px]">
                {/* User Message */}
                <div className="flex justify-end">
                  <div className="bg-[var(--color-primary)] text-[var(--color-text-on-primary)] p-4 rounded-2xl rounded-tr-xs max-w-sm font-medium shadow-md leading-relaxed">
                    {sampleConversations[selectedPromptIndex].prompt}
                  </div>
                </div>

                {/* AI Response */}
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[var(--color-surface)] flex items-center justify-center text-[var(--color-primary)] shrink-0 border border-[var(--color-border)] mt-1">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="bg-[var(--color-surface)] text-[var(--color-text-contrast)] p-4 rounded-2xl rounded-tl-xs max-w-md space-y-2.5 border border-[var(--color-border)] leading-relaxed">
                    <p className="font-semibold text-[var(--color-text-contrast)]">
                      {sampleConversations[selectedPromptIndex].response.highlight}
                    </p>
                    <ul className="list-disc list-inside space-y-1.5 text-[var(--color-text-secondary)]">
                      {sampleConversations[selectedPromptIndex].response.points.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                    <p className="text-[11px] text-[var(--color-primary)] pt-1 font-mono border-t border-[var(--color-border)] mt-2">
                      💡 {sampleConversations[selectedPromptIndex].response.verdict}
                    </p>
                  </div>
                </div>
              </div>

              {/* Clickable Suggested Prompts */}
              <div className="mt-6 pt-4 border-t border-[var(--color-border)]">
                <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-[var(--color-text-muted)] block mb-2.5">
                  Interactive Simulation Prompts (Click to Test):
                </span>
                <div className="flex flex-col gap-2">
                  {sampleConversations.map((item, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedPromptIndex(i)}
                      className={`text-left text-xs p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                        selectedPromptIndex === i
                          ? 'bg-[var(--color-primary)]/20 border-[var(--color-primary)] text-[var(--color-text-contrast)] font-semibold'
                          : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-contrast)] hover:bg-[var(--color-surface-elevated)]'
                      }`}
                    >
                      <span className="truncate pr-2 font-mono text-[11px]">
                        &quot;{item.prompt}&quot;
                      </span>
                      <CornerDownLeft className="w-3.5 h-3.5 shrink-0 opacity-60" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
