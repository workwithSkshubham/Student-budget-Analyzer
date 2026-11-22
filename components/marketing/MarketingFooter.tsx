import React from 'react';
import Link from 'next/link';
import { Wallet, ShieldCheck, Heart } from 'lucide-react';

export function MarketingFooter() {
  return (
    <footer className="bg-[var(--color-surface)] text-[var(--color-text)] pt-16 pb-12 border-t border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[var(--color-border)]">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[var(--color-surface-elevated)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-primary)]">
                <Wallet className="w-5 h-5 text-[var(--color-primary)]" />
              </div>
              <span className="text-xl font-bold tracking-tight text-[var(--color-text-contrast)]">
                Student Budget<span className="text-[var(--color-primary)]">.</span>
              </span>
            </div>
            <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed max-w-sm">
              Empowering college students across hostels, rented PGs, and families to take charge
              of their money, manage daily expenses, and build lifelong financial freedom.
            </p>
            <div className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)] pt-1">
              <ShieldCheck className="w-4 h-4 text-[var(--color-primary)]" />
              <span>Student Privacy First • Zero Advertising</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-xs uppercase font-mono tracking-wider font-bold text-[var(--color-text-contrast)] mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[var(--color-text)]">
              <li>
                <Link href="/" className="hover:text-[var(--color-primary)] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-[var(--color-primary)] transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-[var(--color-primary)] transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[var(--color-primary)] transition-colors">
                  About Mission
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--color-primary)] transition-colors">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Dashboard Direct Links */}
          <div>
            <h4 className="text-xs uppercase font-mono tracking-wider font-bold text-[var(--color-text-contrast)] mb-4">
              Dashboard
            </h4>
            <ul className="space-y-2.5 text-sm text-[var(--color-text)]">
              <li>
                <Link href="/dashboard" className="hover:text-[var(--color-primary)] transition-colors">
                  Overview
                </Link>
              </li>
              <li>
                <Link href="/transactions" className="hover:text-[var(--color-primary)] transition-colors">
                  Transactions
                </Link>
              </li>
              <li>
                <Link href="/budget" className="hover:text-[var(--color-primary)] transition-colors">
                  My Budget
                </Link>
              </li>
              <li>
                <Link href="/analytics" className="hover:text-[var(--color-primary)] transition-colors">
                  Analytics
                </Link>
              </li>
              <li>
                <Link href="/goals" className="hover:text-[var(--color-primary)] transition-colors">
                  Savings Goals
                </Link>
              </li>
              <li>
                <Link href="/planner" className="hover:text-[var(--color-primary)] transition-colors">
                  Year Planner
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal / Disclaimers */}
          <div>
            <h4 className="text-xs uppercase font-mono tracking-wider font-bold text-[var(--color-text-contrast)] mb-4">
              Transparency
            </h4>
            <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
              Student Budget Analyzer is an educational financial tool. Not a registered bank or investment advisor. All metrics are computed locally.
            </p>
            <div className="mt-4 p-3 rounded-xl bg-[var(--color-surface-elevated)] border border-[var(--color-border)] text-[11px] text-[var(--color-text-muted)] font-mono">
              STATUS: DEMO V1.0 ACTIVE
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--color-text-secondary)]">
          <p>© 2026 Student Budget Analyzer. Built for college financial independence.</p>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-[var(--color-accent)] inline fill-current" />
            <span>for campus life</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
