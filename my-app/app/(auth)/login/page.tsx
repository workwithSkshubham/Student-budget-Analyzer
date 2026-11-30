'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowUpRight, Zap, Eye, EyeOff, UserCheck } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password.trim()) {
      setError('Please enter both your campus email and password.');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push('/dashboard');
    }, 450);
  };

  const handleDemoLogin = () => {
    setIsLoading(true);
    setEmail('aarav.sharma@campus.edu.in');
    setPassword('student123');
    setTimeout(() => router.push('/dashboard'), 320);
  };

  const fillDemoCredentials = () => {
    setEmail('aarav.sharma@campus.edu.in');
    setPassword('student123');
    setError('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-md"
    >
      {/* Header */}
      <div className="mb-7">
        <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[var(--color-primary)] mb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />
          Student Workspace Login
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--color-text-contrast)]">
          Sign in to Spendly
        </h1>
        <p className="text-sm text-[var(--color-text-secondary)] mt-1.5">
          Track UPI spends, set payment app limits, and view your daily safe-spend pace.
        </p>
      </div>

      {/* Understandable 1-Click Demo Card */}
      <div className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-card-border)] p-4 mb-6 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)] flex items-center justify-center text-[var(--color-text-on-primary)] font-bold text-sm shrink-0">
              A
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[var(--color-text-contrast)]">
                  Aarav Sharma (Demo Profile)
                </span>
                <span className="sample-badge">Sample</span>
              </div>
              <p className="text-[11px] text-[var(--color-text-muted)] mt-0.5">
                3rd Year B.Tech · PG / Rented Flat · ₹18,000/mo
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDemoLogin}
            disabled={isLoading}
            className="flex-1 flex items-center justify-center gap-2 h-10 px-4 rounded-xl bg-[var(--color-primary)] text-[var(--color-text-on-primary)] text-xs font-semibold hover:bg-[var(--color-primary-hover)] transition-all cursor-pointer disabled:opacity-50"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>1-Click Enter Demo Workspace</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={fillDemoCredentials}
            className="h-10 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-[11px] font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:border-[var(--color-border-hover)] transition-colors cursor-pointer shrink-0 flex items-center gap-1.5"
            title="Fill email & password fields"
          >
            <UserCheck className="w-3.5 h-3.5 text-[var(--color-primary)]" />
            Fill
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-3 mb-5">
        <div className="flex-1 h-px bg-[var(--color-border)]" />
        <span className="text-[11px] font-mono text-[var(--color-text-muted)]">
          or sign in manually
        </span>
        <div className="flex-1 h-px bg-[var(--color-border)]" />
      </div>

      {/* Error */}
      {error && (
        <div className="mb-4 p-3 bg-[var(--color-negative-bg)] border border-[var(--color-negative)]/25 text-[var(--color-negative)] text-xs rounded-xl">
          {error}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5">
            Campus Email
          </label>
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all ${
              focused === 'email'
                ? 'border-[var(--color-primary)]/60 bg-[var(--color-surface)]'
                : 'border-[var(--color-input-border)] bg-[var(--color-input-bg)]'
            }`}
          >
            <Mail className="w-4 h-4 text-[var(--color-text-muted)] shrink-0" />
            <input
              type="email"
              required
              placeholder="aarav.sharma@campus.edu.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocused('email')}
              onBlur={() => setFocused(null)}
              className="flex-1 bg-transparent text-sm text-[var(--color-text-contrast)] placeholder-[var(--color-text-muted)] outline-none"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-medium text-[var(--color-text-secondary)]">
              Password
            </label>
            <span className="text-[11px] text-[var(--color-text-muted)] font-mono">
              Demo: student123
            </span>
          </div>
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all ${
              focused === 'password'
                ? 'border-[var(--color-primary)]/60 bg-[var(--color-surface)]'
                : 'border-[var(--color-input-border)] bg-[var(--color-input-bg)]'
            }`}
          >
            <Lock className="w-4 h-4 text-[var(--color-text-muted)] shrink-0" />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setFocused('password')}
              onBlur={() => setFocused(null)}
              className="flex-1 bg-transparent text-sm text-[var(--color-text-contrast)] placeholder-[var(--color-text-muted)] outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors cursor-pointer"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full h-11 rounded-xl bg-[var(--color-surface-elevated)] border border-[var(--color-border-hover)] text-[var(--color-text-contrast)] text-sm font-semibold hover:border-[var(--color-primary)]/50 hover:text-[var(--color-primary)] transition-all disabled:opacity-50 cursor-pointer mt-1"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 border-2 border-[var(--color-primary)]/30 border-t-[var(--color-primary)] rounded-full animate-spin" />
              Signing in...
            </span>
          ) : (
            'Sign in with Email'
          )}
        </button>
      </form>

      {/* Footer links */}
      <div className="mt-6 flex items-center justify-between text-xs text-[var(--color-text-muted)]">
        <Link href="/" className="hover:text-[var(--color-text)] transition-colors">
          ← Back to Intro
        </Link>
        <span>
          New here?{' '}
          <Link href="/signup" className="text-[var(--color-primary)] hover:underline font-medium">
            Create profile
          </Link>
        </span>
      </div>
    </motion.div>
  );
}
