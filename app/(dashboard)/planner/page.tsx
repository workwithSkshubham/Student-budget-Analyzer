'use client';

import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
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
    setDueDate('');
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
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-contrast)] tracking-tight">
              Semester Planner
            </h1>
            <span className="sample-badge">[Sample data]</span>
          </div>
          <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm mt-0.5">
            Keep track of major academic fees, semester security deposits, books, and trips home
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => setIsAddOpen(true)}
          icon={<Plus className="w-4 h-4" />}
        >
          Add Fee / Commitment
        </Button>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-medium text-[var(--color-text-secondary)]">Academic Year Commitments</span>
          <div className="text-2xl font-bold text-[var(--color-text-contrast)] mt-1.5 font-mono tabular-nums">
            {formatCurrency(totalAcademicCost)}
          </div>
          <span className="text-[11px] text-[var(--color-text-muted)] mt-1 block">
            Across both monsoon & spring terms
          </span>
        </Card>

        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-medium text-[var(--color-text-secondary)]">Paid Fees</span>
          <div className="text-2xl font-bold text-[var(--color-positive)] mt-1.5 font-mono tabular-nums">
            {formatCurrency(paidAcademicCost)}
          </div>
          <span className="text-[11px] text-[var(--color-positive)] mt-1 block font-medium">
            Settled obligations
          </span>
        </Card>

        <Card className="p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
          <span className="text-xs font-medium text-[var(--color-text-secondary)]">Upcoming Commitments</span>
          <div className="text-2xl font-bold text-[var(--color-primary)] mt-1.5 font-mono tabular-nums">
            {formatCurrency(upcomingAcademicCost)}
          </div>
          <span className="text-[11px] text-[var(--color-text-muted)] mt-1 block">
            Due in upcoming months
          </span>
        </Card>
      </div>

      {/* Tab Filter */}
      <div className="flex items-center gap-1.5 bg-[var(--color-surface)] p-1 rounded-xl text-xs font-medium border border-[var(--color-border)] w-fit">
        {(['All', 'Semester 1 (Monsoon)', 'Semester 2 (Spring)'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === tab
                ? 'bg-[var(--color-card)] text-[var(--color-primary)] font-semibold shadow-xs'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-contrast)]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Commitments Table Card */}
      <Card className="border-[var(--color-card-border)] bg-[var(--color-card)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-[var(--color-text-muted)] uppercase tracking-wider font-medium bg-[var(--color-surface)]">
                <th className="py-3 px-4 font-medium">Commitment</th>
                <th className="py-3 px-4 font-medium">Category</th>
                <th className="py-3 px-4 font-medium">Semester</th>
                <th className="py-3 px-4 font-medium">Due Date</th>
                <th className="py-3 px-4 font-medium text-right">Amount</th>
                <th className="py-3 px-4 font-medium text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {filteredExpenses.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 px-4 text-center text-[var(--color-text-secondary)]">
                    No commitments in this term yet. Use “Add Fee / Commitment” to schedule one.
                  </td>
                </tr>
              )}
              {filteredExpenses.map((item) => (
                <tr key={item.id} className="hover:bg-[var(--color-surface)] transition-colors">
                  <td className="py-3 px-4 font-medium text-[var(--color-text-contrast)]">{item.title}</td>
                  <td className="py-3 px-4 text-[var(--color-text-secondary)]">{item.category}</td>
                  <td className="py-3 px-4 text-[var(--color-text-muted)]">{item.semester}</td>
                  <td className="py-3 px-4 text-[var(--color-text-muted)] whitespace-nowrap">{item.dueDate}</td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-[var(--color-text-contrast)] tabular-nums">
                    {formatCurrency(item.amount)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => toggleAcademicExpenseStatus(item.id)}
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                        item.status === 'Paid'
                          ? 'bg-[var(--color-positive-bg)] text-[var(--color-positive)] border border-[var(--color-positive)]/30'
                          : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:border-[var(--color-primary)]'
                      }`}
                    >
                      {item.status === 'Paid' ? 'Paid ✓' : 'Mark as Paid'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add Commitment Modal */}
      <Modal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        title="Add Academic Fee or Expense"
        description="Schedule a known university payment or semester requirement."
      >
        <form onSubmit={handleAddCommitment} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
              Title
            </label>
            <input
              type="text"
              placeholder="e.g. Semester 2 Lab Fee, Hostel Mess Advance"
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
              <input
                type="number"
                placeholder="e.g. 15000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                Due Date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                Semester Term
              </label>
              <select
                value={semester}
                onChange={(e) => setSemester(e.target.value as 'Semester 1 (Monsoon)' | 'Semester 2 (Spring)' | 'Annual')}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
              >
                <option value="Semester 1 (Monsoon)">Semester 1 (Monsoon)</option>
                <option value="Semester 2 (Spring)">Semester 2 (Spring)</option>
                <option value="Annual">Annual / General</option>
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
                <option value="Hostel & PG Rent">Hostel & PG Rent</option>
                <option value="Books & Supplies">Books & Supplies</option>
                <option value="Tech & Equipment">Tech & Equipment</option>
                <option value="Travel & Commute">Travel & Commute</option>
                <option value="Emergency Buffer">Emergency Buffer</option>
              </select>
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-2 border-t border-[var(--color-border)]">
            <Button variant="ghost" size="sm" type="button" onClick={() => setIsAddOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit">
              Save Commitment
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
