'use client';

import React, { useState, useMemo } from 'react';
import {
  Plus,
  Search,
  Trash2,
  Edit2,
  ArrowUpDown,
  Receipt,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { useApp } from '@/lib/AppContext';
import { Transaction, TransactionCategory, PaymentMethod } from '@/types';
import { AddTransactionModal } from '@/components/dashboard/AddTransactionModal';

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

  return (
    <div className="space-y-6">
      {/* Header & Main Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-text-contrast)] tracking-tight">
            Transaction Ledger
          </h1>
          <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm mt-0.5 font-mono">
            Log, categorize, filter, and audit your daily campus expenses
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsAddOpen(true)}
            icon={<Plus className="w-4 h-4" />}
          >
            Record Transaction
          </Button>
        </div>
      </div>

      {/* Filter & Search Bar Card */}
      <Card className="p-4 sm:p-5 border-[var(--color-card-border)] bg-[var(--color-card)]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[var(--color-text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search expenses (e.g. Chai, PG rent, Xerox)..."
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

          {/* Sort Control */}
          <div className="md:col-span-2 flex items-center gap-1.5">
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
              className="w-full text-xs justify-center py-2"
              icon={<ArrowUpDown className="w-3.5 h-3.5" />}
            >
              {sortField === 'date' ? (sortOrder === 'desc' ? 'Newest' : 'Oldest') : 'By Amount'}
            </Button>
          </div>
        </div>

        {/* Filter Summary Stats */}
        <div className="mt-3 pt-3 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between text-xs text-[var(--color-text-secondary)] font-mono">
          <span>
            Showing <strong className="text-[var(--color-text-contrast)]">{filteredTransactions.length}</strong> of{' '}
            <strong className="text-[var(--color-text-contrast)]">{transactions.length}</strong> transactions
          </span>
          <span>
            Filtered Outflows: <strong className="text-[var(--color-text-contrast)]">{formatCurrency(totalFilteredExpense)}</strong>
          </span>
        </div>
      </Card>

      {/* Transactions Table / Card List */}
      <Card className="p-0 border-[var(--color-card-border)] bg-[var(--color-card)] overflow-hidden shadow-xs">
        {filteredTransactions.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <Receipt className="w-12 h-12 text-[var(--color-text-muted)] mx-auto opacity-50" />
            <h4 className="text-base font-bold text-[var(--color-text-contrast)]">No matching transactions found</h4>
            <p className="text-xs text-[var(--color-text-secondary)] max-w-sm mx-auto">
              Try adjusting your category or search filter, or record a new transaction above.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--color-surface)] border-b border-[var(--color-border)] text-[11px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] font-mono">
                  <th className="py-3 px-4 sm:px-6">Description</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Payment</th>
                  <th className="py-3 px-4 cursor-pointer hover:text-[var(--color-text-contrast)]" onClick={() => {
                    setSortField('date');
                    setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc');
                  }}>
                    Date
                  </th>
                  <th className="py-3 px-4 text-right cursor-pointer hover:text-[var(--color-text-contrast)]" onClick={() => {
                    setSortField('amount');
                    setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc');
                  }}>
                    Amount
                  </th>
                  <th className="py-3 px-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)] text-xs sm:text-sm">
                {filteredTransactions.map((tx) => (
                  <tr
                    key={tx.id}
                    className="hover:bg-[var(--color-surface)] transition-colors group"
                  >
                    {/* Title & Notes */}
                    <td className="py-3.5 px-4 sm:px-6">
                      <div className="font-semibold text-[var(--color-text-contrast)]">{tx.title}</div>
                      {tx.notes && (
                        <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5 line-clamp-1">
                          {tx.notes}
                        </div>
                      )}
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-4">
                      <Badge variant="default" size="sm">
                        {tx.category}
                      </Badge>
                    </td>

                    {/* Payment Method */}
                    <td className="py-3.5 px-4 text-[var(--color-text-secondary)] font-mono font-medium">
                      {tx.paymentMethod}
                    </td>

                    {/* Date */}
                    <td className="py-3.5 px-4 text-[var(--color-text-muted)] font-mono text-xs">
                      {tx.date}
                    </td>

                    {/* Amount */}
                    <td className="py-3.5 px-4 text-right font-mono">
                      <span
                        className={`font-bold ${
                          tx.type === 'income' ? 'text-[var(--color-positive)]' : 'text-[var(--color-negative)]'
                        }`}
                      >
                        {tx.type === 'income' ? '+' : '-'}
                        {formatCurrency(tx.amount)}
                      </span>
                    </td>

                    {/* Action Buttons */}
                    <td className="py-3.5 px-4 text-center">
                      <div className="flex items-center justify-center gap-1.5 opacity-80 group-hover:opacity-100">
                        <button
                          onClick={() => openEditModal(tx)}
                          className="p-1.5 text-[var(--color-text-muted)] hover:text-[var(--color-primary)] hover:bg-[var(--color-surface)] rounded-lg transition-colors cursor-pointer"
                          aria-label="Edit transaction"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeletingId(tx.id)}
                          className="p-1.5 text-[var(--color-text-muted)] hover:text-[var(--color-negative)] hover:bg-[var(--color-surface)] rounded-lg transition-colors cursor-pointer"
                          aria-label="Delete transaction"
                        >
                          <Trash2 className="w-4 h-4" />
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

      {/* Edit Transaction Modal */}
      {editingTx && (
        <Modal
          isOpen={true}
          onClose={() => setEditingTx(null)}
          title="Edit Transaction Record"
          description="Update details or re-categorize this expense."
        >
          <form onSubmit={handleSaveEdit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                Description
              </label>
              <input
                type="text"
                required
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
                  required
                  value={editAmount}
                  onChange={(e) => setEditAmount(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)] font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                  Date
                </label>
                <input
                  type="date"
                  required
                  value={editDate}
                  onChange={(e) => setEditDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)] font-mono"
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
                className="w-full px-3.5 py-2 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-xs focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
              />
            </div>

            <div className="pt-3 flex items-center justify-end gap-2 border-t border-[var(--color-border)]">
              <Button type="button" variant="ghost" size="sm" onClick={() => setEditingTx(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Save Changes
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {/* Delete Confirmation Modal */}
      {deletingId && (
        <Modal
          isOpen={true}
          onClose={() => setDeletingId(null)}
          title="Delete Transaction"
          maxWidth="max-w-sm"
        >
          <div className="space-y-4">
            <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
              Are you sure you want to delete this transaction? This will update your monthly budget utilization and remaining balance.
            </p>
            <div className="flex justify-end gap-2 pt-2 border-t border-[var(--color-border)]">
              <Button variant="ghost" size="sm" onClick={() => setDeletingId(null)}>
                Cancel
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => {
                  deleteTransaction(deletingId);
                  setDeletingId(null);
                }}
              >
                Delete Record
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Quick Add Modal */}
      <AddTransactionModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} />
    </div>
  );
}
