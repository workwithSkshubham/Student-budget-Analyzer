'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Zap } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function FinalCtaSection() {
  return (
    <section className="py-24 bg-[var(--color-surface)] relative overflow-hidden border-t border-[var(--color-border)] text-[var(--color-text)]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[var(--color-primary)]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] text-xs font-mono font-bold text-[var(--color-primary)] uppercase tracking-wider mb-6">
          <Zap className="w-3.5 h-3.5" />
          <span>JOIN CAMPUS FINANCIAL CLARITY</span>
        </div>

        <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-[var(--color-text-contrast)] uppercase leading-tight font-sans">
          YOUR NEXT FINANCIAL <br />
          <span className="text-[var(--color-primary)]">DECISION STARTS HERE</span>
        </h2>

        <p className="text-[var(--color-text-secondary)] text-base sm:text-xl max-w-2xl mx-auto mt-6 leading-relaxed">
          Transform irregular pocket money and student living costs into disciplined, automated confidence. Live within your means while still enjoying college life.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
          <Link href="/signup" className="w-full sm:w-auto">
            <Button
              variant="primary"
              size="lg"
              className="w-full sm:w-auto text-base px-9 py-4 font-bold uppercase tracking-wider shadow-sm"
              icon={<ArrowRight className="w-5 h-5 ml-1" />}
            >
              Get Started Free
            </Button>
          </Link>
          <Link href="/dashboard" className="w-full sm:w-auto">
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto text-base px-8 py-4 font-bold tracking-wider"
            >
              Launch Live Workspace
            </Button>
          </Link>
        </div>

        <div className="pt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-mono text-[var(--color-text-muted)]">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[var(--color-primary)]" />
            100% Free For All Students
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[var(--color-primary)]" />
            No Credit Card or KYC Required
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[var(--color-primary)]" />
            Local Storage Safe & Private
          </span>
        </div>
      </div>
    </section>
  );
}
