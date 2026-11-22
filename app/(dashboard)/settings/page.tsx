'use client';

import React, { useState } from 'react';
import {
  User,
  Building,
  RotateCcw,
  CheckCircle2,
  Save,
  Palette,
  Sun,
  Moon,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useApp } from '@/lib/AppContext';
import { useTheme } from '@/components/theme/ThemeContext';

export default function SettingsPage() {
  const { userProfile, updateUserProfile } = useApp();
  const { theme, setTheme } = useTheme();

  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [college, setCollege] = useState(userProfile.college);
  const [academicYear, setAcademicYear] = useState(userProfile.academicYear);
  const [livingArrangement, setLivingArrangement] = useState(userProfile.livingArrangement);
  const [monthlyAllowance, setMonthlyAllowance] = useState(userProfile.monthlyAllowance.toString());
  const [currency] = useState(userProfile.currency);

  const [isSaved, setIsSaved] = useState(false);
  const [isResetDone, setIsResetDone] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name,
      email,
      college,
      academicYear,
      livingArrangement,
      monthlyAllowance: parseFloat(monthlyAllowance) || 18000,
      currency,
    });

    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  const handleResetData = () => {
    if (confirm('Reset prototype storage and restore default student records?')) {
      const currentTheme = localStorage.getItem('student_budget_theme');
      localStorage.clear();
      if (currentTheme) {
        localStorage.setItem('student_budget_theme', currentTheme);
      }
      setIsResetDone(true);
      setTimeout(() => {
        window.location.reload();
      }, 600);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-text-contrast)] tracking-tight">
          User Settings & Preferences
        </h1>
        <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm mt-0.5">
          Configure your visual theme, student profile, accommodation archetype, and baseline allowance
        </p>
      </div>

      {isSaved && (
        <div className="p-3.5 bg-[var(--color-positive-bg)] border border-[var(--color-positive)]/30 text-[var(--color-positive)] rounded-xl text-xs flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Profile and financial preferences successfully updated!</span>
        </div>
      )}

      {isResetDone && (
        <div className="p-3.5 bg-[var(--color-accent)]/15 border border-[var(--color-accent)]/30 text-[var(--color-accent)] rounded-xl text-xs flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Workspace reset to default student demonstration state. Reloading...</span>
        </div>
      )}

      {/* 1. Theme Configuration Card (Dual-Theme Selection) */}
      <Card className="p-6 border-[var(--color-card-border)] bg-[var(--color-card)] space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[var(--color-border)]">
          <div className="flex items-center gap-2 text-[var(--color-text-contrast)] font-bold text-base">
            <Palette className="w-5 h-5 text-[var(--color-primary)]" />
            <span>Theme & Visual Identity</span>
          </div>
          <span className="text-xs font-mono font-semibold uppercase text-[var(--color-text-secondary)]">
            Active: {theme} mode
          </span>
        </div>

        <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
          Student Budget Analyzer features a custom dual-theme identity. Choose between our default immersive Dark Theme or crisp Light Theme.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          {/* Dark Mode Card */}
          <button
            type="button"
            onClick={() => setTheme('dark')}
            className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
              theme === 'dark'
                ? 'border-[var(--color-primary)] bg-[var(--color-surface-elevated)] ring-2 ring-[var(--color-primary)]/40'
                : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-hover)]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Moon className="w-4 h-4 text-[#b2b894]" />
                  <span className="font-bold text-sm text-[var(--color-text-contrast)]">Dark Theme (Default)</span>
                </div>
                {theme === 'dark' && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--color-primary)] text-[var(--color-text-on-primary)] font-bold">
                    ACTIVE
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[var(--color-text-secondary)] mb-3 leading-relaxed">
                Deep warm charcoal canvas (`#0e0606`) with sage primary surfaces and gold typography.
              </p>
            </div>

            {/* Color Swatches */}
            <div className="flex items-center gap-1.5 pt-2 border-t border-[var(--color-border)]">
              <span className="w-4 h-4 rounded-full bg-[#0e0606] border border-white/20" title="Background: #0e0606" />
              <span className="w-4 h-4 rounded-full bg-[#a78331]" title="Text: #a78331" />
              <span className="w-4 h-4 rounded-full bg-[#b2b894]" title="Primary: #b2b894" />
              <span className="w-4 h-4 rounded-full bg-[#54509c]" title="Secondary: #54509c" />
              <span className="w-4 h-4 rounded-full bg-[#3750a3]" title="Accent: #3750a3" />
            </div>
          </button>

          {/* Light Mode Card */}
          <button
            type="button"
            onClick={() => setTheme('light')}
            className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
              theme === 'light'
                ? 'border-[var(--color-primary)] bg-[var(--color-surface-elevated)] ring-2 ring-[var(--color-primary)]/40'
                : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-hover)]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Sun className="w-4 h-4 text-[#565a41]" />
                  <span className="font-bold text-sm text-[var(--color-text-contrast)]">Light Theme</span>
                </div>
                {theme === 'light' && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--color-primary)] text-[var(--color-text-on-primary)] font-bold">
                    ACTIVE
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[var(--color-text-secondary)] mb-3 leading-relaxed">
                Crisp soft grey canvas (`#f0f0f0`) with deep olive surfaces and royal blue accents.
              </p>
            </div>

            {/* Color Swatches */}
            <div className="flex items-center gap-1.5 pt-2 border-t border-[var(--color-border)]">
              <span className="w-4 h-4 rounded-full bg-[#f0f0f0] border border-black/20" title="Background: #f0f0f0" />
              <span className="w-4 h-4 rounded-full bg-[#ac8429]" title="Text: #ac8429" />
              <span className="w-4 h-4 rounded-full bg-[#565a41]" title="Primary: #565a41" />
              <span className="w-4 h-4 rounded-full bg-[#9f9af3]" title="Secondary: #9f9af3" />
              <span className="w-4 h-4 rounded-full bg-[#4a69d1]" title="Accent: #4a69d1" />
            </div>
          </button>
        </div>
      </Card>

      {/* Main Settings Form */}
      <form onSubmit={handleSave} className="space-y-6">
        {/* Personal & College Profile */}
        <Card className="p-6 border-[var(--color-card-border)] bg-[var(--color-card)] space-y-4">
          <h3 className="text-base font-bold text-[var(--color-text-contrast)] flex items-center gap-2">
            <User className="w-4 h-4 text-[var(--color-primary)]" />
            Personal & Academic Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                College Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                College / University
              </label>
              <input
                type="text"
                required
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                Academic Year / Semester
              </label>
              <select
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
              >
                <option value="1st Year (Freshman)">1st Year (Freshman)</option>
                <option value="2nd Year (Sophomore)">2nd Year (Sophomore)</option>
                <option value="3rd Year (Junior)">3rd Year (Junior)</option>
                <option value="4th Year (Senior)">4th Year (Senior)</option>
                <option value="Postgraduate / Master's">Postgraduate / Master&apos;s</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Accommodation Archetype & Monthly Allowance */}
        <Card className="p-6 border-[var(--color-card-border)] bg-[var(--color-card)] space-y-4">
          <h3 className="text-base font-bold text-[var(--color-text-contrast)] flex items-center gap-2">
            <Building className="w-4 h-4 text-[var(--color-primary)]" />
            Accommodation Archetype & Funds
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                Living Arrangement
              </label>
              <select
                value={livingArrangement}
                onChange={(e) =>
                  setLivingArrangement(
                    e.target.value as 'College Hostel' | 'PG / Rented Flat' | 'Living with Family'
                  )
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
              >
                <option value="PG / Rented Flat">Private PG / Flat</option>
                <option value="College Hostel">College Hostel (Mess included)</option>
                <option value="Living with Family">Living with Family</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                Monthly Allowance / Pocket Money
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-[var(--color-text-muted)] font-mono text-sm">
                  ₹
                </span>
                <input
                  type="number"
                  min="1000"
                  step="500"
                  value={monthlyAllowance}
                  onChange={(e) => setMonthlyAllowance(e.target.value)}
                  className="w-full pl-8 pr-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)] font-mono"
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Submit & Reset Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleResetData}
            icon={<RotateCcw className="w-4 h-4" />}
            className="text-[var(--color-negative)] hover:text-[var(--color-negative)] text-xs"
          >
            Reset Workspace Records
          </Button>

          <Button
            type="submit"
            variant="primary"
            size="md"
            icon={<Save className="w-4 h-4" />}
          >
            Save Profile Settings
          </Button>
        </div>
      </form>
    </div>
  );
}
