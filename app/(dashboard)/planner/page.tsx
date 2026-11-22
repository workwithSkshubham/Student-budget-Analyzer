'use client';

import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { useApp } from '@/lib/AppContext';
import { AcademicExpense } from '@/types';

export default function PlannerPage() {
  const {
    academicExpenses,
    addAcademicExpense,
    toggleAcademicExpenseStatus,
    formatCurrency,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'All' | 'Semester 1 (Monsoon)' | 'Semester 2 (Spring)'>('All');
  const [isAddOpen, setIsAddOpen] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [semester, setSemester] = useState<'Semester 1 (Monsoon)' | 'Semester 2 (Spring)' | 'Annual'>('Semester 2 (Spring)');
  const [category, setCategory] = useState<AcademicExpense['category']>('Tuition & College Fees');
  const [dueDate, setDueDate] = useState('');

  const handleAddCommitment = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(amount);
    if (!title.trim() || isNaN(val) || val <= 0) return;

    addAcademicExpense({
      title: title.trim(),
      amount: val,
      semester,
      category,
      dueDate: dueDate || '2027-01-15',
      status: 'Upcoming',
    });

    setTitle('');
    setAmount('');
    setIsAddOpen(false);
  };

  const filteredExpenses = academicExpenses.filter((e) => {
    if (activeTab === 'All') return true;
    return e.semester === activeTab;
  });

  const totalAcademicCost = academicExpenses.reduce((a, b) => a + b.amount, 0);
  const paidAcademicCost = academicExpenses
    .filter((e) => e.status === 'Paid')
    .reduce((a, b) => a + b.amount, 0);
  const upcomingAcademicCost = totalAcademicCost - paidAcademicCost;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-text-contrast)] tracking-tight">
            Academic Year Financial Planner
          </h1>
          <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm mt-0.5 font-mono">
            Designed specifically for college students: tuition, hostel security, semester living costs, and travel home
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => setIsAddOpen(true)}
          icon={<Plus className="w-4 h-4" />}
        >
          Add Semester Commitment
        </Button>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-semibold text-[var(--color-text-muted)] font-mono uppercase">Academic Year Outflow</span>
          <div className="text-2xl font-bold text-[var(--color-text-contrast)] mt-1.5 font-mono">
            {formatCurrency(totalAcademicCost)}
          </div>
          <span className="text-[11px] text-[var(--color-text-secondary)] mt-1 block font-mono">
            Across both monsoon & spring terms
          </span>
        </Card>

        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-semibold text-[var(--color-text-muted)] font-mono uppercase">Settled / Paid Obligations</span>
          <div className="text-2xl font-bold text-[var(--color-positive)] mt-1.5 font-mono">
            {formatCurrency(paidAcademicCost)}
          </div>
          <span className="text-[11px] text-[var(--color-positive)] mt-1 block font-mono font-medium">
            Semester I tuition & deposits settled
          </span>
        </Card>

        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-semibold text-[var(--color-text-muted)] font-mono uppercase">Pending Spring Commitments</span>
          <div className="text-2xl font-bold text-[var(--color-accent)] mt-1.5 font-mono">
            {formatCurrency(upcomingAcademicCost)}
          </div>
          <span className="text-[11px] text-[var(--color-text-secondary)] mt-1 block font-mono">
            Due in upcoming Jan & Apr terms
          </span>
        </Card>
      </div>

      {/* Term Filter Pills */}
      <div className="flex items-center gap-2 p-1 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] w-fit text-xs font-semibold">
        {(['All', 'Semester 1 (Monsoon)', 'Semester 2 (Spring)'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === tab
                ? 'bg-[var(--color-card)] text-[var(--color-primary)] font-bold shadow-xs'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-contrast)]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Commitments Table */}
      <Card className="p-0 border-[var(--color-card-border)] bg-[var(--color-card)] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[var(--color-surface)] border-b border-[var(--color-border)] text-[11px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] font-mono">
                <th className="py-3 px-4 sm:px-6">Obligation / Fee</th>
                <th className="py-3 px-4">Semester Term</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4 font-mono">Scheduled Date</th>
                <th className="py-3 px-4 text-right font-mono">Amount</th>
                <th className="py-3 px-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)] font-medium">
              {filteredExpenses.map((exp) => (
                <tr key={exp.id} className="hover:bg-[var(--color-surface)] transition-colors">
                  <td className="py-3.5 px-4 sm:px-6 font-semibold text-[var(--color-text-contrast)]">
                    {exp.title}
                  </td>
                  <td className="py-3.5 px-4 text-[var(--color-text-secondary)] font-mono text-xs">{exp.semester}</td>
                  <td className="py-3.5 px-4">
                    <Badge variant="default" size="sm">
                      {exp.category}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-[var(--color-text-muted)]">
                    {exp.dueDate}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono font-bold text-[var(--color-text-contrast)]">
                    {formatCurrency(exp.amount)}
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <button
                      onClick={() => toggleAcademicExpenseStatus(exp.id)}
                      className="cursor-pointer"
                    >
                      <Badge
                        variant={exp.status === 'Paid' ? 'success' : 'warning'}
                        size="sm"
                      >
                        {exp.status === 'Paid' ? '✓ Paid' : '⏳ Upcoming'}
                      </Badge>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add Commitment Modal */}
      {isAddOpen && (
        <Modal
          isOpen={true}
          onClose={() => setIsAddOpen(false)}
          title="Add Academic Year Commitment"
          description="Log tuition fees, hostel caution money, semester exam deposits, or book purchases."
        >
          <form onSubmit={handleAddCommitment} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                Obligation Title
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Semester VII Lab Fees, Hostel Caution Deposit"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                  Amount (₹)
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-2.5 text-[var(--color-text-muted)] font-mono text-sm">
                    ₹
                  </span>
                  <input
                    type="number"
                    min="100"
                    step="100"
                    required
                    placeholder="25000"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full pl-8 pr-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)] font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                  Due Date
                </label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)] font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                  Term / Semester
                </label>
                <select
                  value={semester}
                  onChange={(e) =>
                    setSemester(e.target.value as 'Semester 1 (Monsoon)' | 'Semester 2 (Spring)' | 'Annual')
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
                >
                  <option value="Semester 1 (Monsoon)">Semester 1 (Monsoon)</option>
                  <option value="Semester 2 (Spring)">Semester 2 (Spring)</option>
                  <option value="Annual">Annual Commitment</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as AcademicExpense['category'])}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
                >
                  <option value="Tuition & College Fees">Tuition & College Fees</option>
                  <option value="Hostel & Accommodation">Hostel & Accommodation</option>
                  <option value="Books & Courseware">Books & Courseware</option>
                  <option value="Exam & Registration Fees">Exam & Registration Fees</option>
                  <option value="Travel Home">Travel Home</option>
                  <option value="Project & Lab Kits">Project & Lab Kits</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-[var(--color-border)]">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setIsAddOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Add Commitment
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
