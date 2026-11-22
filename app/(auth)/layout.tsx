import React from 'react';
import Link from 'next/link';
import { Wallet, ArrowLeft, ShieldCheck } from 'lucide-react';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] flex flex-col justify-between py-10 px-4 sm:px-6 lg:px-8">
      {/* Top Header */}
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-primary)] shadow-xs group-hover:scale-105 transition-transform">
            <Wallet className="w-5 h-5 text-[var(--color-primary)]" />
          </div>
          <div>
            <span className="text-base font-bold tracking-tight text-[var(--color-text-contrast)] block leading-tight">
              Student Budget<span className="text-[var(--color-primary)]">.</span>
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-text-contrast)] transition-colors font-mono"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>

      {/* Main Form Center */}
      <div className="my-auto py-8">{children}</div>

      {/* Bottom Footer Notice */}
      <div className="max-w-md mx-auto text-center space-y-2 text-xs text-[var(--color-text-muted)] font-mono">
        <div className="flex items-center justify-center gap-1.5 font-medium text-[var(--color-text-secondary)]">
          <ShieldCheck className="w-4 h-4 text-[var(--color-primary)]" />
          <span>Interactive Student FinTech Workspace</span>
        </div>
        <p>Zero bank credentials or sensitive KYC documents required.</p>
      </div>
    </div>
  );
}
