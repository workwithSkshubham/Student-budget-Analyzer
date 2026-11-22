'use client';

import React, { createContext, useContext, useState } from 'react';
import {
  Transaction,
  BudgetCategory,
  SavingsGoal,
  AcademicExpense,
  UserProfile,
  ChatMessage,
} from '@/types';
import {
  initialUserProfile,
  initialTransactions,
  initialBudgetCategories,
  initialSavingsGoals,
  initialAcademicExpenses,
  initialChatMessages,
} from './data';

interface AppContextType {
  userProfile: UserProfile;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  transactions: Transaction[];
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  editTransaction: (id: string, tx: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  budgetCategories: BudgetCategory[];
  updateBudgetCategory: (categoryName: string, allocated: number) => void;
  savingsGoals: SavingsGoal[];
  addSavingsGoal: (goal: Omit<SavingsGoal, 'id' | 'currentAmount'>) => void;
  contributeToGoal: (goalId: string, amount: number) => void;
  deleteSavingsGoal: (goalId: string) => void;
  academicExpenses: AcademicExpense[];
  addAcademicExpense: (expense: Omit<AcademicExpense, 'id'>) => void;
  toggleAcademicExpenseStatus: (id: string) => void;
  chatMessages: ChatMessage[];
  sendChatMessage: (text: string) => void;
  clearChat: () => void;
  isAiTyping: boolean;
  totalIncome: number;
  totalExpenses: number;
  remainingBalance: number;
  totalBudgetLimit: number;
  budgetSpent: number;
  savingsTotal: number;
  formatCurrency: (amount: number) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('sba_profile');
        if (saved) return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return initialUserProfile;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('sba_transactions');
        if (saved) return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return initialTransactions;
  });

  const [budgetCategories, setBudgetCategories] = useState<BudgetCategory[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('sba_budgets');
        if (saved) return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return initialBudgetCategories;
  });

  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('sba_goals');
        if (saved) return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return initialSavingsGoals;
  });

  const [academicExpenses, setAcademicExpenses] = useState<AcademicExpense[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('sba_academic');
        if (saved) return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return initialAcademicExpenses;
  });

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [isAiTyping, setIsAiTyping] = useState(false);

  // Save changes to localStorage
  const saveProfile = (updated: Partial<UserProfile>) => {
    const next = { ...userProfile, ...updated };
    setUserProfile(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem('sba_profile', JSON.stringify(next));
    }
  };

  const addTransaction = (tx: Omit<Transaction, 'id'>) => {
    const newTx: Transaction = {
      ...tx,
      id: `tx-${transactions.length + 1}`,
    };
    const nextList = [newTx, ...transactions];
    setTransactions(nextList);
    if (typeof window !== 'undefined') {
      localStorage.setItem('sba_transactions', JSON.stringify(nextList));
    }

    if (tx.type === 'expense') {
      setBudgetCategories((prev) => {
        const updated = prev.map((b) =>
          b.category === tx.category ? { ...b, spent: b.spent + tx.amount } : b
        );
        if (typeof window !== 'undefined') {
          localStorage.setItem('sba_budgets', JSON.stringify(updated));
        }
        return updated;
      });
    }
  };

  const editTransaction = (id: string, updated: Partial<Transaction>) => {
    const nextList = transactions.map((t) => (t.id === id ? { ...t, ...updated } : t));
    setTransactions(nextList);
    if (typeof window !== 'undefined') {
      localStorage.setItem('sba_transactions', JSON.stringify(nextList));
    }
  };

  const deleteTransaction = (id: string) => {
    const target = transactions.find((t) => t.id === id);
    const nextList = transactions.filter((t) => t.id !== id);
    setTransactions(nextList);
    if (typeof window !== 'undefined') {
      localStorage.setItem('sba_transactions', JSON.stringify(nextList));
    }

    if (target && target.type === 'expense') {
      setBudgetCategories((prev) => {
        const updated = prev.map((b) =>
          b.category === target.category
            ? { ...b, spent: Math.max(0, b.spent - target.amount) }
            : b
        );
        if (typeof window !== 'undefined') {
          localStorage.setItem('sba_budgets', JSON.stringify(updated));
        }
        return updated;
      });
    }
  };

  const updateBudgetCategory = (categoryName: string, allocated: number) => {
    setBudgetCategories((prev) => {
      const updated = prev.map((b) =>
        b.category === categoryName ? { ...b, allocated } : b
      );
      if (typeof window !== 'undefined') {
        localStorage.setItem('sba_budgets', JSON.stringify(updated));
      }
      return updated;
    });
  };

  const addSavingsGoal = (goal: Omit<SavingsGoal, 'id' | 'currentAmount'>) => {
    const newGoal: SavingsGoal = {
      ...goal,
      id: `goal-${savingsGoals.length + 1}`,
      currentAmount: 0,
    };
    const next = [...savingsGoals, newGoal];
    setSavingsGoals(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem('sba_goals', JSON.stringify(next));
    }
  };

  const contributeToGoal = (goalId: string, amount: number) => {
    const next = savingsGoals.map((g) =>
      g.id === goalId ? { ...g, currentAmount: Math.min(g.targetAmount, g.currentAmount + amount) } : g
    );
    setSavingsGoals(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem('sba_goals', JSON.stringify(next));
    }
  };

  const deleteSavingsGoal = (goalId: string) => {
    const next = savingsGoals.filter((g) => g.id !== goalId);
    setSavingsGoals(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem('sba_goals', JSON.stringify(next));
    }
  };

  const addAcademicExpense = (expense: Omit<AcademicExpense, 'id'>) => {
    const newExpense: AcademicExpense = {
      ...expense,
      id: `acad-${academicExpenses.length + 1}`,
    };
    const next = [...academicExpenses, newExpense];
    setAcademicExpenses(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem('sba_academic', JSON.stringify(next));
    }
  };

  const toggleAcademicExpenseStatus = (id: string) => {
    const next = academicExpenses.map((e) => {
      if (e.id === id) {
        const nextStatus = e.status === 'Paid' ? 'Upcoming' : e.status === 'Upcoming' ? 'Paid' : 'Upcoming';
        return { ...e, status: nextStatus as AcademicExpense['status'] };
      }
      return e;
    });
    setAcademicExpenses(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem('sba_academic', JSON.stringify(next));
    }
  };

  const sendChatMessage = (text: string) => {
    const nextIdx = chatMessages.length + 1;
    const userMsg: ChatMessage = {
      id: `msg-${nextIdx}`,
      sender: 'user',
      text,
      timestamp: 'Just now',
    };
    setChatMessages((prev) => [...prev, userMsg]);
    setIsAiTyping(true);

    setTimeout(() => {
      let reply = '';
      const lower = text.toLowerCase();

      if (lower.includes('where') || lower.includes('most') || lower.includes('spent') || lower.includes('spending')) {
        reply = `Based on your November records:\n• Your single largest recurring expense is Rent & Hostel at ₹6,500 (36% of total funds).\n• Your highest discretionary outflow is Food & Dining at ₹4,005 across mess subscriptions and canteen visits.\n• You have spent ₹11,885 total this month out of ₹18,000 monthly allowance.`;
      } else if (lower.includes('save') || lower.includes('2000') || lower.includes('cut') || lower.includes('reduce')) {
        reply = `Here is a practical student strategy to save ₹2,000 next month without ruining your social life:\n\n1. **Evening Snacks & Deliveries:** You spent ₹1,205 on ad-hoc cafe & delivery snacks. Pre-ordering mess meals or bulk canteen vouchers saves ~₹700.\n2. **Metro Card Bulk Recharges:** Use monthly student concession passes to save ~₹250 on metro transit.\n3. **Subscription Sharing:** Share OTT/coding tool plans with roommates to save ₹200.\n4. **Freelance Honorarium:** Allocate 20% of your coding gig income (₹900) directly to your savings pool.`;
      } else if (lower.includes('laptop') || lower.includes('goal') || lower.includes('track') || lower.includes('mac')) {
        const laptopGoal = savingsGoals.find((g) => g.title.toLowerCase().includes('laptop'));
        if (laptopGoal) {
          const pct = Math.round((laptopGoal.currentAmount / laptopGoal.targetAmount) * 100);
          reply = `You have saved ₹${laptopGoal.currentAmount.toLocaleString()} towards your **${laptopGoal.title}** (₹${laptopGoal.targetAmount.toLocaleString()}), which is **${pct}% completed**.\n\nWith your target date of April 2027 (5 months remaining), contributing ₹4,200/month will comfortably achieve this goal right before semester final year project begins!`;
        } else {
          reply = `You have ${savingsGoals.length} active savings goals with ₹${savingsTotal.toLocaleString()} saved so far across all targets!`;
        }
      } else if (lower.includes('academic') || lower.includes('upcoming') || lower.includes('tuition') || lower.includes('semester')) {
        reply = `Key upcoming academic commitments:\n• **Semester VI Tuition & Exam Fee:** ₹42,000 due Jan 10, 2027\n• **Spring PG Rent Advance:** ₹39,000 due Jan 05, 2027\n• **Semester Break Travel Home:** ₹2,800 due Dec 18, 2026\n\nTip: Plan ahead with your family or education loan disbursement before January 1st to avoid late registration charges.`;
      } else {
        reply = `Great question! Looking at your current balance of ₹${remainingBalance.toLocaleString()} and monthly spending rate, you are maintaining a healthy 34% buffer. Always keep at least ₹3,000 in your UPI-linked emergency pool for unexpected medical or project expenses.`;
      }

      const botMsg: ChatMessage = {
        id: `msg-${nextIdx + 1}`,
        sender: 'assistant',
        text: reply,
        timestamp: 'Just now',
      };
      setChatMessages((prev) => [...prev, botMsg]);
      setIsAiTyping(false);
    }, 850);
  };

  const clearChat = () => {
    setChatMessages(initialChatMessages);
  };

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const remainingBalance = totalIncome - totalExpenses;
  const totalBudgetLimit = budgetCategories.reduce((acc, b) => acc + b.allocated, 0);
  const budgetSpent = budgetCategories.reduce((acc, b) => acc + b.spent, 0);
  const savingsTotal = savingsGoals.reduce((acc, g) => acc + g.currentAmount, 0);

  const formatCurrency = (val: number) => {
    return `${userProfile.currency}${val.toLocaleString('en-IN')}`;
  };

  return (
    <AppContext.Provider
      value={{
        userProfile,
        updateUserProfile: saveProfile,
        transactions,
        addTransaction,
        editTransaction,
        deleteTransaction,
        budgetCategories,
        updateBudgetCategory,
        savingsGoals,
        addSavingsGoal,
        contributeToGoal,
        deleteSavingsGoal,
        academicExpenses,
        addAcademicExpense,
        toggleAcademicExpenseStatus,
        chatMessages,
        sendChatMessage,
        clearChat,
        isAiTyping,
        totalIncome,
        totalExpenses,
        remainingBalance,
        totalBudgetLimit,
        budgetSpent,
        savingsTotal,
        formatCurrency,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
