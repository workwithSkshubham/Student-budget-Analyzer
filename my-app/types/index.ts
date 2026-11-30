export type TransactionCategory =
  | 'Food & Dining'
  | 'Rent & Hostel'
  | 'Academic & Books'
  | 'Travel & Transit'
  | 'Entertainment & Social'
  | 'Personal Care & Health'
  | 'Utilities & Subscriptions'
  | 'Miscellaneous';

export type PaymentMethod = 'UPI' | 'Cash' | 'Debit Card' | 'Credit Card' | 'Net Banking';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  category: TransactionCategory;
  type: 'expense' | 'income';
  date: string;
  paymentMethod: PaymentMethod;
  notes?: string;
  isRecurring?: boolean;
  appSource?: string;
}

export interface BudgetCategory {
  category: TransactionCategory;
  allocated: number;
  spent: number;
  color: string;
  iconName: string;
}

export interface SavingsGoal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  category: string;
  color: string;
  notes?: string;
}

export interface AcademicExpense {
  id: string;
  title: string;
  semester: 'Semester 1 (Monsoon)' | 'Semester 2 (Spring)' | 'Annual';
  amount: number;
  category:
    | 'Tuition & College Fees'
    | 'Hostel & PG Rent'
    | 'Books & Supplies'
    | 'Tech & Equipment'
    | 'Travel & Commute'
    | 'Emergency Buffer';
  dueDate: string;
  status: 'Paid' | 'Upcoming' | 'Planned';
}

export interface UserProfile {
  name: string;
  email: string;
  college: string;
  academicYear: string;
  livingArrangement: 'College Hostel' | 'PG / Rented Flat' | 'Living with Family';
  monthlyAllowance: number;
  currency: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  category?: string;
  suggestedPrompts?: string[];
}

export interface ConnectedPaymentApp {
  id: string;
  name: string;
  handle: string;
  providerType: 'UPI' | 'Card' | 'Wallet';
  connected: boolean;
  autoSync: boolean;
  lastSynced: string;
  dailySpent: number;
  monthlySpent: number;
  badgeText: string;
}

export interface PaymentLimits {
  perTransactionLimit: number;
  dailyLimit: number;
  monthlyLimit: number;
  blockOverLimit: boolean;
  alertAtPercent: number;
}
