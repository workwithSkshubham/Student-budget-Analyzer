'use client';

import React, { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { useApp } from '@/lib/AppContext';
import { TransactionCategory, PaymentMethod } from '@/types';
import { AlertCircle } from 'lucide-react';

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddTransactionModal({ isOpen, onClose }: AddTransactionModalProps) {
  const { addTransaction } = useApp();

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<TransactionCategory>('Food & Dining');
  const [type, setType] = useState<'expense' | 'income'>('expense');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [date, setDate] = useState('2026-11-22');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Please enter a description for the transaction.');
      return;
    }

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setError('Please enter a valid amount greater than zero.');
      return;
    }

    addTransaction({
      title: title.trim(),
      amount: parsedAmount,
      category,
      type,
      paymentMethod,
      date,
      notes: notes.trim() || undefined,
    });

    // Reset and close
    setTitle('');
    setAmount('');
    setNotes('');
    onClose();
  };

  const categories: TransactionCategory[] = [
    'Food & Dining',
    'Rent & Hostel',
    'Academic & Books',
    'Travel & Transit',
    'Entertainment & Social',
    'Personal Care & Health',
    'Utilities & Subscriptions',
    'Miscellaneous',
  ];

  const paymentMethods: PaymentMethod[] = [
    'UPI',
    'Cash',
    'Debit Card',
    'Credit Card',
    'Net Banking',
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Record New Transaction"
      description="Quickly record your campus expenses, mess bills, or gig allowance."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 bg-[var(--color-negative-bg)] border border-[var(--color-negative)]/30 text-[var(--color-negative)] text-xs rounded-xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Type Toggle: Expense vs Income */}
        <div className="grid grid-cols-2 gap-2 bg-[var(--color-surface)] p-1 rounded-xl text-xs font-semibold border border-[var(--color-border)]">
          <button
            type="button"
            onClick={() => setType('expense')}
            className={`py-2 rounded-lg transition-all cursor-pointer ${
              type === 'expense'
                ? 'bg-[var(--color-card)] text-[var(--color-negative)] shadow-xs font-bold'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
            }`}
          >
            Expense (-)
          </button>
          <button
            type="button"
            onClick={() => setType('income')}
            className={`py-2 rounded-lg transition-all cursor-pointer ${
              type === 'income'
                ? 'bg-[var(--color-card)] text-[var(--color-positive)] shadow-xs font-bold'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
            }`}
          >
            Inflow / Pocket Money (+)
          </button>
        </div>

        {/* Title */}
        <div>
          <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
            Description / Item
          </label>
          <input
            type="text"
            placeholder="e.g. Canteen Tea, Xerox Printouts, Flat Wi-Fi"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)] placeholder-[var(--color-text-muted)]"
          />
        </div>

        {/* Amount & Date Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                step="any"
                min="1"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full pl-8 pr-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)] font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
              Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)] font-mono"
            />
          </div>
        </div>

        {/* Category & Payment Method Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as TransactionCategory)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
              Payment Method
            </label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
            >
              {paymentMethods.map((pm) => (
                <option key={pm} value={pm}>
                  {pm}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Notes (Optional) */}
        <div>
          <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
            Notes / Split details (Optional)
          </label>
          <input
            type="text"
            placeholder="e.g. Split with Rohan, paid via phonepe"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-xs focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)] placeholder-[var(--color-text-muted)]"
          />
        </div>

        {/* Actions */}
        <div className="pt-3 flex items-center justify-end gap-2 border-t border-[var(--color-border)]">
          <Button type="button" variant="ghost" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm">
            Save Record
          </Button>
        </div>
      </form>
    </Modal>
  );
}
