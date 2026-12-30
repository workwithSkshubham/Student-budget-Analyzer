'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function FinalCtaSection() {
  return (
    <section className="py-32 bg-[var(--color-background)] border-t border-[var(--color-border)]">
      {/* Radial glow behind content */}
      <div className="relative max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(255,122,0,0.09) 0%, rgba(250,204,21,0.04) 45%, transparent 70%)',
          }}
        />

        <span className="inline-block text-[11px] uppercase tracking-widest font-medium text-[var(--color-text-muted)] mb-6">
          Start today
        </span>

        <h2 className="relative text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[var(--color-text-contrast)] leading-tight mb-6">
          Take control of your{' '}
          <span className="text-[var(--color-primary)]">money.</span>
        </h2>

        <p className="relative text-[var(--color-text-secondary)] text-base max-w-lg mx-auto leading-relaxed mb-10">
          Join students who finally know their safe spend limit — every single day.
        </p>

        <div className="relative flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 h-12 px-8 rounded-xl bg-accent-gradient text-[var(--color-text-on-primary)] text-sm font-semibold hover:opacity-95 transition-all accent-glow w-full sm:w-auto justify-center"
          >
            Get started free
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center h-12 px-8 rounded-xl border border-[var(--color-border)] text-[var(--color-text)] text-sm font-medium hover:border-[var(--color-border-hover)] hover:bg-[var(--color-surface)] transition-all w-full sm:w-auto justify-center"
          >
            View demo →
          </Link>
        </div>

        <p className="relative mt-8 text-xs text-[var(--color-text-muted)]">
          Free forever · No bank credentials · Private local storage
        </p>
      </div>
    </section>
  );
}
