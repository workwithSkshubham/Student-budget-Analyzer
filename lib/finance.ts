import type { PaymentLimits, PaymentMethod, Transaction, TransactionCategory } from '@/types';

/** The demo workspace is a snapshot of November 2026. Every screen dates from here. */
export const DEMO_TODAY = '2026-11-22';
export const DEMO_MONTH = DEMO_TODAY.slice(0, 7);
export const DAYS_ELAPSED = Number(DEMO_TODAY.slice(8));
export const DAYS_LEFT = 30 - DAYS_ELAPSED;

export const CATEGORIES: TransactionCategory[] = [
  'Food & Dining',
  'Rent & Hostel',
  'Academic & Books',
  'Travel & Transit',
  'Entertainment & Social',
  'Personal Care & Health',
  'Utilities & Subscriptions',
  'Miscellaneous',
];

export const PAYMENT_METHODS: PaymentMethod[] = ['UPI', 'Cash', 'Debit Card', 'Credit Card', 'Net Banking'];

export const sumAmounts = (list: { amount: number }[]) => list.reduce((acc, x) => acc + x.amount, 0);

export const percent = (part: number, whole: number) => (whole > 0 ? Math.round((part / whole) * 100) : 0);

export const formatDate = (iso: string) => {
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
};

export const expensesIn = (transactions: Transaction[], datePrefix: string) =>
  transactions.filter((t) => t.type === 'expense' && t.date.startsWith(datePrefix));

/** The one place payment guardrails are evaluated, shared by every entry form. */
export function checkPaymentLimits(
  amount: number,
  date: string,
  transactions: Transaction[],
  limits: PaymentLimits,
  format: (n: number) => string
): string | null {
  if (amount > limits.perTransactionLimit) {
    return `${format(amount)} exceeds your per-transaction limit of ${format(limits.perTransactionLimit)}.`;
  }
  // Limits cover money moved through linked apps, matching the Payments page totals.
  const viaApps = (prefix: string) => sumAmounts(expensesIn(transactions, prefix).filter((t) => t.appSource));
  const day = viaApps(date) + amount;
  if (date === DEMO_TODAY && day > limits.dailyLimit) {
    return `Daily spend would reach ${format(day)}, exceeding your ${format(limits.dailyLimit)} daily limit.`;
  }
  const month = viaApps(DEMO_MONTH) + amount;
  if (date.startsWith(DEMO_MONTH) && month > limits.monthlyLimit) {
    return `Monthly spend would reach ${format(month)}, exceeding your ${format(limits.monthlyLimit)} monthly cap.`;
  }
  return null;
}
