'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { useApp } from '@/lib/AppContext';

const inputClass = (focused: boolean) =>
  `w-full px-4 py-3 rounded-xl border text-sm text-[var(--color-text-contrast)] bg-transparent outline-none placeholder-[var(--color-text-muted)] transition-all ${
    focused
      ? 'border-[var(--color-primary)]/50 bg-[var(--color-surface)]'
      : 'border-[var(--color-input-border)] bg-[var(--color-input-bg)]'
  }`;

export default function SignupPage() {
  const router = useRouter();
  const { updateUserProfile } = useApp();

  const [fields, setFields] = useState({
    fullName: '',
    email: '',
    college: '',
    password: '',
    confirmPassword: '',
    livingArrangement: 'PG / Rented Flat' as 'College Hostel' | 'PG / Rented Flat' | 'Living with Family',
    monthlyAllowance: '18000',
  });
  const [focused, setFocused] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const set = (k: keyof typeof fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setFields((p) => ({ ...p, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!fields.fullName.trim() || !fields.email.trim() || !fields.password) {
      setError('Please fill in all required fields.');
      return;
    }
    if (fields.password !== fields.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (fields.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setIsLoading(true);
    updateUserProfile({
      name: fields.fullName.trim(),
      email: fields.email,
      college: fields.college || 'National Institute of Technology',
      livingArrangement: fields.livingArrangement,
      monthlyAllowance: Number(fields.monthlyAllowance) || 18000,
    });
    setTimeout(() => {
      setIsLoading(false);
      router.push('/dashboard');
    }, 500);
  };

  return (
    <div className="w-full max-w-md">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-[var(--color-text-contrast)]">
          Create your profile
        </h1>
        <p className="text-sm text-[var(--color-text-muted)] mt-1.5">
          Set up your student workspace in seconds
        </p>
      </div>

      {error && (
        <div className="mb-5 p-3 bg-[var(--color-negative-bg)] border border-[var(--color-negative)]/20 text-[var(--color-negative)] text-xs rounded-xl">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            required
            placeholder="Full name"
            value={fields.fullName}
            onChange={set('fullName')}
            onFocus={() => setFocused('fullName')}
            onBlur={() => setFocused(null)}
            className={inputClass(focused === 'fullName')}
          />
          <input
            type="email"
            required
            placeholder="Campus email"
            value={fields.email}
            onChange={set('email')}
            onFocus={() => setFocused('email')}
            onBlur={() => setFocused(null)}
            className={inputClass(focused === 'email')}
          />
        </div>

        <input
          type="text"
          placeholder="College / University name"
          value={fields.college}
          onChange={set('college')}
          onFocus={() => setFocused('college')}
          onBlur={() => setFocused(null)}
          className={inputClass(focused === 'college')}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <select
            value={fields.livingArrangement}
            onChange={set('livingArrangement')}
            className={`${inputClass(focused === 'living')} cursor-pointer`}
            onFocus={() => setFocused('living')}
            onBlur={() => setFocused(null)}
          >
            <option value="PG / Rented Flat">Private PG / Flat</option>
            <option value="College Hostel">College Hostel</option>
            <option value="Living with Family">Day Scholar</option>
          </select>

          <div className={`flex items-center rounded-xl border transition-all ${focused === 'allowance' ? 'border-[var(--color-primary)]/50 bg-[var(--color-surface)]' : 'border-[var(--color-input-border)] bg-[var(--color-input-bg)]'}`}>
            <span className="pl-4 text-[var(--color-text-muted)] text-sm font-mono shrink-0">₹</span>
            <input
              type="number"
              min="1000"
              step="500"
              value={fields.monthlyAllowance}
              onChange={set('monthlyAllowance')}
              onFocus={() => setFocused('allowance')}
              onBlur={() => setFocused(null)}
              placeholder="Monthly"
              className="flex-1 min-w-0 px-2 py-3 bg-transparent text-sm text-[var(--color-text-contrast)] outline-none tabular-nums font-mono"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="password"
            required
            placeholder="Password"
            value={fields.password}
            onChange={set('password')}
            onFocus={() => setFocused('password')}
            onBlur={() => setFocused(null)}
            className={inputClass(focused === 'password')}
          />
          <input
            type="password"
            required
            placeholder="Confirm password"
            value={fields.confirmPassword}
            onChange={set('confirmPassword')}
            onFocus={() => setFocused('confirm')}
            onBlur={() => setFocused(null)}
            className={inputClass(focused === 'confirm')}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full h-11 mt-1 rounded-xl bg-[var(--color-primary)] text-[var(--color-text-on-primary)] text-sm font-semibold hover:bg-[var(--color-primary-hover)] transition-all hover:shadow-[0_0_20px_rgba(200,230,160,0.15)] disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <span className="w-4 h-4 border-2 border-[var(--color-text-on-primary)]/30 border-t-[var(--color-text-on-primary)] rounded-full animate-spin" />
              Creating workspace...
            </>
          ) : (
            <>
              Create workspace
              <ArrowUpRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-[var(--color-text-muted)]">
        Already have an account?{' '}
        <Link href="/login" className="text-[var(--color-primary)] hover:underline font-medium">
          Sign in
        </Link>
      </p>
    </div>
  );
}
