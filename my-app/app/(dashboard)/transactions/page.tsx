'use client';

import React, { useState, useMemo } from 'react';
import {
  Plus,
  Search,
  Trash2,
  Edit2,
  Receipt,
  Smartphone,
  Banknote,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { useApp } from '@/lib/AppContext';
import { Transaction, TransactionCategory, PaymentMethod } from '@/types';
import { AddTransactionModal } from '@/components/dashboard/AddTransactionModal';
import { QuickAddTransaction } from '@/components/dashboard/QuickAddTransaction';

export default function TransactionsPage() {
  const { transactions, deleteTransaction, editTransaction, formatCurrency } = useApp();

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedMethod, setSelectedMethod] = useState<string>('All');
  const [sortField, setSortField] = useState<'date' | 'amount'>('date');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');

  // Edit Modal State
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editAmount, setEditAmount] = useState('');
  const [editCategory, setEditCategory] = useState<TransactionCategory>('Food & Dining');
  const [editPaymentMethod, setEditPaymentMethod] = useState<PaymentMethod>('UPI');
  const [editDate, setEditDate] = useState('');
  const [editNotes, setEditNotes] = useState('');

  // Delete Confirmation State
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Filtered & Sorted Transactions
  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((t) => {
        const matchesSearch =
          t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (t.notes && t.notes.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesCat = selectedCategory === 'All' || t.category === selectedCategory;
        const matchesMethod = selectedMethod === 'All' || t.paymentMethod === selectedMethod;
        return matchesSearch && matchesCat && matchesMethod;
      })
      .sort((a, b) => {
        if (sortField === 'date') {
          return sortOrder === 'desc'
            ? b.date.localeCompare(a.date)
            : a.date.localeCompare(b.date);
        } else {
          return sortOrder === 'desc' ? b.amount - a.amount : a.amount - b.amount;
        }
      });
  }, [transactions, searchTerm, selectedCategory, selectedMethod, sortField, sortOrder]);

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

  const openEditModal = (tx: Transaction) => {
    setEditingTx(tx);
    setEditTitle(tx.title);
    setEditAmount(tx.amount.toString());
    setEditCategory(tx.category);
    setEditPaymentMethod(tx.paymentMethod);
    setEditDate(tx.date);
    setEditNotes(tx.notes || '');
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTx) return;

    editTransaction(editingTx.id, {
      title: editTitle,
      amount: parseFloat(editAmount) || editingTx.amount,
      category: editCategory,
      paymentMethod: editPaymentMethod,
      date: editDate,
      notes: editNotes || undefined,
    });

    setEditingTx(null);
  };

  const totalFilteredExpense = filteredTransactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const upiCount = filteredTransactions.filter((t) => t.paymentMethod === 'UPI').length;

  return (
    <div className="space-y-6">
      {/* Header & Main Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-contrast)] tracking-tight">
              Transactions
            </h1>
            <span className="sample-badge">[Sample data]</span>
          </div>
          <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm mt-0.5">
            Log, categorize, and review your daily campus spending
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsAddOpen(true)}
            icon={<Plus className="w-4 h-4" />}
          >
            Modal Entry
          </Button>
        </div>
      </div>

      {/* Understandable Inline Add Transaction Section */}
      <QuickAddTransaction />

      {/* Filter & Search Bar Card */}
      <Card className="p-4 sm:p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[var(--color-text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search expenses (e.g. Chai, Xerox, Mess)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)] placeholder-[var(--color-text-muted)]"
            />
          </div>

          {/* Category Filter */}
          <div className="md:col-span-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter transactions by category"
              className="w-full px-3 py-2 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
            >
              <option value="All">All Categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Payment Method Filter */}
          <div className="md:col-span-2">
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              aria-label="Filter transactions by payment method"
              className="w-full px-3 py-2 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
            >
              <option value="All">All Methods</option>
              {paymentMethods.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Order Toggle */}
          <div className="md:col-span-2 flex justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                if (sortField === 'date') {
                  setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc');
                } else {
                  setSortField('date');
                  setSortOrder('desc');
                }
              }}
              className="w-full text-xs"
            >
              Sort: {sortField === 'date' ? (sortOrder === 'desc' ? 'Newest' : 'Oldest') : 'Amount'}
            </Button>
          </div>
        </div>

        {/* Quick Summary Pill Row */}
        <div className="mt-3 pt-3 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-text-secondary)]">
          <div className="flex items-center gap-3">
            <span>
              Showing <strong className="text-[var(--color-text-contrast)] tabular-nums">{filteredTransactions.length}</strong> transactions
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Smartphone className="w-3.5 h-3.5 text-[var(--color-primary)]" />
              <span>{upiCount} paid by UPI (64% survey avg)</span>
            </span>
          </div>

          <div>
            <span>Filtered Expenses: </span>
            <strong className="text-[var(--color-negative)] font-mono font-bold tabular-nums">
              {formatCurrency(totalFilteredExpense)}
            </strong>
          </div>
        </div>
      </Card>

      {/* Transactions Table Card */}
      <Card className="border-[var(--color-card-border)] bg-[var(--color-card)] overflow-hidden">
        {filteredTransactions.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <Receipt className="w-10 h-10 text-[var(--color-text-muted)] mx-auto" />
            <h4 className="font-bold text-[var(--color-text-contrast)] text-sm">No transactions match your search</h4>
            <p className="text-xs text-[var(--color-text-secondary)]">
              Try adjusting your search keywords or resetting category filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--color-border)] text-[var(--color-text-muted)] uppercase tracking-wider font-medium bg-[var(--color-surface)]">
                  <th className="py-3 px-4 font-medium">Date</th>
                  <th className="py-3 px-4 font-medium">Description</th>
                  <th className="py-3 px-4 font-medium">Category</th>
                  <th className="py-3 px-4 font-medium">Method</th>
                  <th className="py-3 px-4 font-medium text-right">Amount</th>
                  <th className="py-3 px-4 font-medium text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-[var(--color-surface)] transition-colors">
                    <td className="py-3 px-4 text-[var(--color-text-muted)] whitespace-nowrap">{tx.date}</td>
                    <td className="py-3 px-4">
                      <div className="font-medium text-[var(--color-text-contrast)]">{tx.title}</div>
                      {tx.notes && (
                        <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5">{tx.notes}</div>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="default" size="sm">
                        {tx.category}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium ${
                        tx.paymentMethod === 'UPI'
                          ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]'
                          : tx.paymentMethod === 'Cash'
                          ? 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] border border-[var(--color-border)]'
                          : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)]'
                      }`}>
                        {tx.paymentMethod === 'UPI' && <Smartphone className="w-3 h-3" />}
                        {tx.paymentMethod === 'Cash' && <Banknote className="w-3 h-3" />}
                        <span>{tx.paymentMethod}</span>
                      </span>
                    </td>
                    <td
                      className={`py-3 px-4 text-right font-mono font-bold whitespace-nowrap tabular-nums ${
                        tx.type === 'income' ? 'text-[var(--color-positive)]' : 'text-[var(--color-negative)]'
                      }`}
                    >
                      {tx.type === 'income' ? '+' : '-'}
                      {formatCurrency(tx.amount)}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => openEditModal(tx)}
                          className="p-1.5 text-[var(--color-text-muted)] hover:text-[var(--color-primary)] rounded-lg hover:bg-[var(--color-surface-elevated)] transition-colors cursor-pointer"
                          aria-label={`Edit ${tx.title}`}
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeletingId(tx.id)}
                          className="p-1.5 text-[var(--color-text-muted)] hover:text-[var(--color-negative)] rounded-lg hover:bg-[var(--color-surface-elevated)] transition-colors cursor-pointer"
                          aria-label={`Delete ${tx.title}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Create Modal */}
      <AddTransactionModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} />

      {/* Edit Modal */}
      <Modal
        isOpen={!!editingTx}
        onClose={() => setEditingTx(null)}
        title="Edit Transaction"
        description="Update transaction details."
      >
        <form onSubmit={handleSaveEdit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
              Description
            </label>
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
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
                step="any"
                value={editAmount}
                onChange={(e) => setEditAmount(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                Date
              </label>
              <input
                type="date"
                value={editDate}
                onChange={(e) => setEditDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                Category
              </label>
              <select
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value as TransactionCategory)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                Payment Method
              </label>
              <select
                value={editPaymentMethod}
                onChange={(e) => setEditPaymentMethod(e.target.value as PaymentMethod)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
              >
                {paymentMethods.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
              Notes
            </label>
            <input
              type="text"
              value={editNotes}
              onChange={(e) => setEditNotes(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2 border-t border-[var(--color-border)]">
            <Button variant="ghost" size="sm" type="button" onClick={() => setEditingTx(null)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit">
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deletingId}
        onClose={() => setDeletingId(null)}
        title="Delete Transaction?"
        description="Are you sure you want to remove this record? This action cannot be undone."
        maxWidth="max-w-sm"
      >
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="ghost" size="sm" onClick={() => setDeletingId(null)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => {
              if (deletingId) {
                deleteTransaction(deletingId);
                setDeletingId(null);
              }
            }}
          >
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}
