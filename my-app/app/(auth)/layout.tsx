import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--color-border)]">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-lg bg-[var(--color-primary)] flex items-center justify-center group-hover:scale-105 transition-transform">
            <span className="text-[var(--color-text-on-primary)] font-black text-xs tracking-tighter">S</span>
          </div>
          <span className="text-sm font-semibold tracking-tight text-[var(--color-text-contrast)]">Spendly</span>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back
        </Link>
      </div>

      {/* Center form */}
      <div className="flex-1 flex items-center justify-center px-4 py-16">
        {children}
      </div>

      {/* Bottom note */}
      <div className="px-6 py-5 border-t border-[var(--color-border)] text-center text-[11px] text-[var(--color-text-muted)]">
        No bank credentials · Local storage only · Educational tool
      </div>
    </div>
  );
}
