'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Lock, Mail, ArrowRight, UserCheck } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please provide both your student email and password.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push('/dashboard');
    }, 500);
  };

  const handleDemoLogin = () => {
    setIsLoading(true);
    setEmail('aarav.sharma@campus.edu.in');
    setPassword('student123');
    setTimeout(() => {
      router.push('/dashboard');
    }, 400);
  };

  return (
    <div className="max-w-md mx-auto w-full">
      <Card className="p-7 sm:p-8 border-[var(--color-card-border)] bg-[var(--color-card)] shadow-xl text-[var(--color-text)]">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-[var(--color-text-contrast)] tracking-tight">
            Welcome Back
          </h1>
          <p className="text-[var(--color-text-secondary)] text-xs mt-1.5 font-mono">
            Log in to manage your campus expenses and monthly budget
          </p>
        </div>

        {/* 1-Click Demo Shortcut */}
        <div className="mb-6 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-3.5 text-center">
          <span className="text-xs text-[var(--color-text-secondary)] block mb-2 font-medium">
            Exploring the evaluation workspace?
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleDemoLogin}
            className="w-full text-xs font-semibold"
            icon={<UserCheck className="w-3.5 h-3.5 text-[var(--color-primary)]" />}
          >
            1-Click Launch Demo Workspace
          </Button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-[var(--color-negative-bg)] border border-[var(--color-negative)]/30 text-[var(--color-negative)] text-xs rounded-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
              Student / University Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[var(--color-text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                placeholder="aarav@campus.edu.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)] placeholder-[var(--color-text-muted)]"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-semibold text-[var(--color-text-secondary)]">Password</label>
              <span className="text-[11px] text-[var(--color-primary)] hover:underline cursor-pointer">
                Forgot password?
              </span>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-[var(--color-text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)] placeholder-[var(--color-text-muted)]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-[var(--color-text)] cursor-pointer"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 cursor-pointer text-[var(--color-text-secondary)]">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-[var(--color-input-border)] text-[var(--color-primary)] focus:ring-[var(--color-focus-ring)]"
              />
              <span>Remember this session</span>
            </label>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="md"
            className="w-full mt-2 font-bold justify-center"
            disabled={isLoading}
            icon={<ArrowRight className="w-4 h-4 ml-1" />}
          >
            {isLoading ? 'Authenticating...' : 'Sign In to Workspace'}
          </Button>
        </form>

        <div className="mt-6 pt-5 border-t border-[var(--color-border)] text-center text-xs text-[var(--color-text-secondary)]">
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="font-bold text-[var(--color-primary)] hover:underline">
            Register for Free →
          </Link>
        </div>
      </Card>
    </div>
  );
}
