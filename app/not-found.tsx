import React from 'react';
import { ArrowLeft, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] flex flex-col items-center justify-center p-6 text-center">
      <div className="w-14 h-14 rounded-2xl bg-[var(--color-primary-dim)] flex items-center justify-center text-[var(--color-primary)] mb-6 shadow-md">
        <Wallet className="w-8 h-8" />
      </div>

      <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)] mb-2">
        Error 404
      </span>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-[var(--color-text-contrast)] tracking-tight mb-3">
        Page Not Found
      </h1>
      <p className="text-[var(--color-text-secondary)] text-sm max-w-md mb-8 leading-relaxed">
        The financial page or module you are looking for does not exist or has been moved.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-3">
        <Button href="/" variant="outline" size="md" icon={<ArrowLeft className="w-4 h-4" />}>
          Back to Home
        </Button>
        <Button href="/dashboard" variant="primary" size="md">
          Go to Student Dashboard
        </Button>
      </div>
    </div>
  );
}

