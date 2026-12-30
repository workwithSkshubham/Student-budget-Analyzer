import React from 'react';
import Link from 'next/link';

export function MarketingFooter() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-background)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[var(--color-primary)] flex items-center justify-center">
                <span className="text-[var(--color-text-on-primary)] font-black text-xs tracking-tighter">S</span>
              </div>
              <span className="text-sm font-semibold tracking-tight text-[var(--color-text-contrast)]">Spendly</span>
            </div>
            <p className="text-xs text-[var(--color-text-muted)] max-w-xs leading-relaxed">
              A free, private financial OS for Indian college students. No bank access. No ads. Ever.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-x-10 gap-y-6">
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-widest font-medium text-[var(--color-text-muted)] block">Product</span>
              <ul className="space-y-2">
                {[
                  { label: 'Dashboard', href: '/dashboard' },
                  { label: 'Transactions', href: '/transactions' },
                  { label: 'Analytics', href: '/analytics' },
                  { label: 'Goals', href: '/goals' },
                ].map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href} className="text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-widest font-medium text-[var(--color-text-muted)] block">Company</span>
              <ul className="space-y-2">
                {[
                  { label: 'About', href: '/about' },
                  { label: 'Features', href: '/features' },
                  { label: 'How It Works', href: '/how-it-works' },
                  { label: 'Contact', href: '/contact' },
                ].map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href} className="text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[var(--color-text-muted)]">
          <span>© 2026 Spendly. Built for campus financial independence.</span>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-positive)]" />
            <span>Demo v1.0 · Educational tool · Not a bank</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
