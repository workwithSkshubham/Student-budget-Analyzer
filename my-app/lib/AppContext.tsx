'use client';

import React, { createContext, useContext, useState } from 'react';
import {
  Transaction,
  BudgetCategory,
  SavingsGoal,
  AcademicExpense,
  UserProfile,
  ChatMessage,
  ConnectedPaymentApp,
  PaymentLimits,
  TransactionCategory,
} from '@/types';
import {
  initialUserProfile,
  initialTransactions,
  initialBudgetCategories,
  initialSavingsGoals,
  initialAcademicExpenses,
  initialChatMessages,
  initialConnectedApps,
  initialPaymentLimits,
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
  connectedApps: ConnectedPaymentApp[];
  paymentLimits: PaymentLimits;
  togglePaymentApp: (id: string) => void;
  toggleAppAutoSync: (id: string) => void;
  updatePaymentAppHandle: (id: string, handle: string) => void;
  updatePaymentLimits: (limits: Partial<PaymentLimits>) => void;
  simulatePayment: (
    appId: string,
    title: string,
    amount: number,
    category: TransactionCategory
  ) => { allowed: boolean; reason?: string };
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

  const [connectedApps, setConnectedApps] = useState<ConnectedPaymentApp[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('sba_connected_apps');
        if (saved) return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return initialConnectedApps;
  });

  const [paymentLimits, setPaymentLimits] = useState<PaymentLimits>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('sba_payment_limits');
        if (saved) return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return initialPaymentLimits;
  });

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
      id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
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

      if (tx.appSource) {
        const today = new Date().toISOString().slice(0, 10);
        const isToday = tx.date === today;
        setConnectedApps((prev) => {
          const next = prev.map((a) =>
            a.name === tx.appSource
              ? {
                  ...a,
                  dailySpent: isToday ? a.dailySpent + tx.amount : a.dailySpent,
                  monthlySpent: a.monthlySpent + tx.amount,
                  lastSynced: 'Just now',
                }
              : a
          );
          if (typeof window !== 'undefined') {
            localStorage.setItem('sba_connected_apps', JSON.stringify(next));
          }
          return next;
        });
      }
    }
  };

  const editTransaction = (id: string, updated: Partial<Transaction>) => {
    const oldTx = transactions.find((t) => t.id === id);
    if (!oldTx) return;
    const newTx: Transaction = { ...oldTx, ...updated };

    const nextList = transactions.map((t) => (t.id === id ? newTx : t));
    setTransactions(nextList);
    if (typeof window !== 'undefined') {
      localStorage.setItem('sba_transactions', JSON.stringify(nextList));
    }

    // Reconcile budget category spent totals when amount, category, or type changes
    if (
      oldTx.amount !== newTx.amount ||
      oldTx.category !== newTx.category ||
      oldTx.type !== newTx.type
    ) {
      setBudgetCategories((prev) => {
        const nextBudgets = prev.map((b) => {
          let spent = b.spent;
          if (oldTx.type === 'expense' && b.category === oldTx.category) {
            spent = Math.max(0, spent - oldTx.amount);
          }
          if (newTx.type === 'expense' && b.category === newTx.category) {
            spent += newTx.amount;
          }
          return spent !== b.spent ? { ...b, spent } : b;
        });
        if (typeof window !== 'undefined') {
          localStorage.setItem('sba_budgets', JSON.stringify(nextBudgets));
        }
        return nextBudgets;
      });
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

      if (target.appSource) {
        const today = new Date().toISOString().slice(0, 10);
        const isToday = target.date === today;
        setConnectedApps((prev) => {
          const next = prev.map((a) =>
            a.name === target.appSource
              ? {
                  ...a,
                  dailySpent: isToday ? Math.max(0, a.dailySpent - target.amount) : a.dailySpent,
                  monthlySpent: Math.max(0, a.monthlySpent - target.amount),
                }
              : a
          );
          if (typeof window !== 'undefined') {
            localStorage.setItem('sba_connected_apps', JSON.stringify(next));
          }
          return next;
        });
      }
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
      id: `goal-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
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
      id: `acad-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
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

  // ── Derived financial values (used by sendChatMessage & context value) ──────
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

  const sendChatMessage = (text: string) => {
    const msgId = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const userMsg: ChatMessage = {
      id: msgId,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    };
    setChatMessages((prev) => [...prev, userMsg]);
    setIsAiTyping(true);

    // Random typing delay feels more human
    const typingDelay = 700 + Math.random() * 800;

    setTimeout(() => {
      const lower = text.toLowerCase().trim();
      let reply = '';
      let suggestedPrompts: string[] | undefined;

      // ── Greetings & small talk ───────────────────────────────────────────────
      if (/^(hi|hey|hello|heyy|hii|helo|howdy|yo|sup)\b/.test(lower)) {
        const greetReplies = [
          `Heyyy ${userProfile.name}! 👋 Okay okay, you finally showed up 😄\n\nI've been chilling here watching your wallet — not gonna lie, your Zomato game is *strong* this month lol.\n\nWhat's up? Got a question or just passing by? 😄`,
          `Heyy!! 😄 Wassup ${userProfile.name}!\n\nYour balance is ₹${remainingBalance.toLocaleString()} right now — looking decent ngl 🤑\n\nWhat do you wanna know? Ask me anything about your spending, savings goals, or upcoming bills!`,
          `Hii! 👋 Glad you're here!\n\nFun fact: you've spent ₹${totalExpenses.toLocaleString()} so far this month. That's like... ${Math.round(totalExpenses / 30)} per day. Not bad, not great 😅\n\nWhat's on your mind?`,
        ];
        reply = greetReplies[Math.floor(Math.random() * greetReplies.length)];
        suggestedPrompts = ["Where did I spend the most?", "Am I broke?", "How's my savings going?", "Show my budget"];
      }

      // ── How are you ─────────────────────────────────────────────────────────
      else if (lower.includes('how are you') || lower.includes('how r u') || lower.includes('kaisa hai') || lower.includes('kaise ho')) {
        reply = `I'm doing amazing, thanks for asking!! 🥳\n\nTbh I was a bit stressed looking at your Food & Dining spend (₹${budgetCategories.find(b => b.category === 'Food & Dining')?.spent?.toLocaleString() ?? '—'} already this month 👀) but I'm fine now lol.\n\nHow are YOU doing? Eating well? Saving something? 😄`;
        suggestedPrompts = ["How much did I spend on food?", "Am I saving enough?", "What's my biggest expense?"];
      }

      // ── Who are you / what can you do ────────────────────────────────────────
      else if (lower.includes('who are you') || lower.includes('what are you') || lower.includes('what can you do') || lower.includes('your name') || lower.includes('introduce')) {
        reply = `I'm **Spendly AI** 🧠✨ — your personal campus finance buddy!\n\nHere's what I can do for you:\n• 💸 Tell you where your money's disappearing to\n• 🎯 Track your savings goals (MacBook wala dream = alive!)\n• 📅 Warn you about upcoming big bills\n• 💡 Give money-saving tips that actually make sense for a student\n• 🧾 Analyze your UPI & spending habits\n\nBasically I'm that one friend who actually *reads* the bank statement 😄\n\nWhat do you wanna explore?`;
        suggestedPrompts = ["Where did I spend the most?", "Track my MacBook goal", "Any upcoming bills?", "How can I save ₹2000?"];
      }

      // ── Thanks / appreciation ────────────────────────────────────────────────
      else if (lower.includes('thank') || lower.includes('thanks') || lower.includes('ty') || lower.includes('shukriya') || lower.includes('dhanyavaad')) {
        const thankReplies = [
          `Aww, anytime!! 😄🧡 That's literally what I'm here for!\n\nIs there anything else you want to check? Your savings goals? Budget breakdown? Or just vibing? 😄`,
          `No problem at all!! Happy to help 🥳\n\nFun question — do you think you'll hit your MacBook target by April? Because the math is *almost* working out 👀`,
          `Of course!! You're doing great btw — most people don't even *look* at their spending this closely. Keep it up!! 🌟`,
        ];
        reply = thankReplies[Math.floor(Math.random() * thankReplies.length)];
        suggestedPrompts = ["Check my balance", "Any savings tips?", "Am I on track?"];
      }

      // ── Bye / goodbye ────────────────────────────────────────────────────────
      else if (/\b(bye|goodbye|cya|see you|see ya|later|alvida)\b/.test(lower)) {
        reply = `Byeee!! 👋😄 Come back soon!\n\nRemember — ₹${remainingBalance.toLocaleString()} left this month, don't go too wild at the canteen 😄🧡\n\nTake care ${userProfile.name}!`;
        suggestedPrompts = ["One last question!", "Actually wait — my balance?"];
      }

      // ── Am I broke ──────────────────────────────────────────────────────────
      else if (lower.includes('broke') || lower.includes('no money') || lower.includes('paisa nahi') || lower.includes('paise khatam')) {
        const bufferPct = Math.round((remainingBalance / (totalIncome || 1)) * 100);
        if (bufferPct < 20) {
          reply = `Okay okay, not gonna panic but... things are a lil tight ngl 😅\n\nYou have ₹${remainingBalance.toLocaleString()} left (${bufferPct}% of your monthly income). That's cutting it close for the rest of the month.\n\n💡 Quick moves:\n• Pause Zomato/Swiggy this week\n• Use mess food for dinners\n• Skip the canteen evening snack (I know, I know 😭)\n\nYou got this!! 💪`;
        } else {
          reply = `Nah, you're not broke!! 😄 Chill.\n\nYou still have ₹${remainingBalance.toLocaleString()} left (${bufferPct}% of monthly income). That's actually a healthy buffer!\n\nJust keep an eye on food spending — that's where the leaks usually happen 👀`;
        }
        suggestedPrompts = ["How can I save ₹2000?", "What's my biggest expense?", "Show my budget status"];
      }

      // ── Balance / how much left ──────────────────────────────────────────────
      else if (lower.includes('balance') || lower.includes('how much') || lower.includes('left') || lower.includes('remaining') || lower.includes('kitna hai') || lower.includes('kitna bacha')) {
        const bufferPct = Math.round((remainingBalance / (totalIncome || 1)) * 100);
        reply = `Current balance check!! 🧾\n\n💰 **Total In:** ₹${totalIncome.toLocaleString()}\n💸 **Total Spent:** ₹${totalExpenses.toLocaleString()}\n✅ **Remaining:** ₹${remainingBalance.toLocaleString()} (${bufferPct}% left)\n\n${bufferPct >= 30 ? "Looking solid!! You're managing well this month 🙌" : bufferPct >= 15 ? "Getting a bit tight — maybe hold off on non-essentials 👀" : "Bro be careful now 😅 You're in the last stretch of budget!"}`;
        suggestedPrompts = ["Where am I spending the most?", "Am I broke?", "How can I save more?"];
      }

      // ── Spending / where did I spend ────────────────────────────────────────
      else if (lower.includes('where') || lower.includes('most') || lower.includes('spent') || lower.includes('spending') || lower.includes('kahan') || lower.includes('expense')) {
        const topCat = [...budgetCategories].sort((a, b) => b.spent - a.spent)[0];
        reply = `Okay so here's the full breakdown for this month 📊\n\n${budgetCategories
          .filter(b => b.spent > 0)
          .sort((a, b) => b.spent - a.spent)
          .map(b => {
            const pct = Math.round((b.spent / b.allocated) * 100);
            const icon = pct > 90 ? '🔴' : pct > 70 ? '🟡' : '🟢';
            return `${icon} **${b.category}:** ₹${b.spent.toLocaleString()} / ₹${b.allocated.toLocaleString()} (${pct}%)`;
          })
          .join('\n')}\n\nYour biggest leak is **${topCat?.category}** at ₹${topCat?.spent?.toLocaleString()} 👀\n\n${topCat?.category === 'Food & Dining' ? "Bro the mess food exists for a reason 😅 kidding, kidding. But seriously, maybe try cooking once a week?" : "Worth reviewing if you can trim anything there!"}`;
        suggestedPrompts = ["How can I cut my food expenses?", "Am I within my budget?", "Show savings goals"];
      }

      // ── Save money / savings tips ────────────────────────────────────────────
      else if (lower.includes('save') || lower.includes('saving') || lower.includes('bachao') || lower.includes('reduce') || lower.includes('cut') || lower.includes('2000') || lower.includes('tips')) {
        reply = `Okay here's the real student survival guide 💡\n\n**To save ₹2,000 next month without being miserable:**\n\n1. 🍱 **Mess > Zomato** — You've spent on deliveries this month. Switching to mess dinner 4x/week saves ~₹700.\n2. 🚇 **Student Metro Pass** — Monthly concession card saves ~₹250 vs per-ride recharge.\n3. 🎬 **Split OTT with roomies** — Why pay full price solo? Split 4 ways = ₹200 saved.\n4. ☕ **Canteen > Cafe** — Campus canteen chai at ₹10 vs coffee shop at ₹120. Do the math 🧮\n5. 💻 **Freelance 20% rule** — Put 20% of any gig money straight into savings before spending.\n\nThat's ₹1,150+ saved right there, no lifestyle compromise needed! 🙌`;
        suggestedPrompts = ["Track my savings goals", "What's my food budget?", "Am I on track for MacBook?"];
      }

      // ── Laptop / MacBook / savings goals ────────────────────────────────────
      else if (lower.includes('laptop') || lower.includes('macbook') || lower.includes('mac') || lower.includes('goal') || lower.includes('target') || lower.includes('dream')) {
        const laptopGoal = savingsGoals.find((g) => g.title.toLowerCase().includes('laptop') || g.title.toLowerCase().includes('mac'));
        if (laptopGoal) {
          const pct = Math.round((laptopGoal.currentAmount / laptopGoal.targetAmount) * 100);
          const remaining = laptopGoal.targetAmount - laptopGoal.currentAmount;
          reply = `MacBook check!! 💻✨\n\n🎯 **Goal:** ${laptopGoal.title}\n💰 **Saved:** ₹${laptopGoal.currentAmount.toLocaleString()} / ₹${laptopGoal.targetAmount.toLocaleString()}\n📊 **Progress:** ${pct}% done!\n💸 **Still need:** ₹${remaining.toLocaleString()}\n\n${pct >= 75 ? "YOOO you're SO close!! 🥳 Almost there!" : pct >= 50 ? "Halfway there!! Solid progress 🙌 Keep the momentum going!" : "Still a journey ahead, but every rupee counts! 💪"}\n\nIf you save ₹${Math.ceil(remaining / 5).toLocaleString()}/month for the next 5 months, you'll hit the target right before final year. Let's gooo!! 🚀`;
        } else {
          reply = `You have **${savingsGoals.length} active savings goals** with ₹${savingsTotal.toLocaleString()} saved across all of them! 🎯\n\nWant me to break down any specific goal?`;
        }
        suggestedPrompts = ["How can I save faster?", "What are my other goals?", "Show my full budget"];
      }

      // ── Academic / tuition / semester bills ─────────────────────────────────
      else if (lower.includes('academic') || lower.includes('tuition') || lower.includes('semester') || lower.includes('fee') || lower.includes('upcoming') || lower.includes('bills') || lower.includes('college')) {
        reply = `Heads up on the BIG upcoming bills!! 📅\n\n🏫 **Sem VI Tuition + Exam Fee:** ₹42,000 — due **Jan 10, 2027**\n🏠 **Spring PG Rent Advance:** ₹39,000 — due **Jan 05, 2027**\n🚂 **Semester Break Travel:** ₹2,800 — due **Dec 18, 2026**\n\n⚠️ That's ₹83,800 hitting in January — make sure the family transfer or education loan disbursement is sorted BEFORE Jan 1st. Late registration charges hit different 😬\n\nSet a reminder? I gotchu 🧡`;
        suggestedPrompts = ["How much should I save monthly?", "Check my current balance", "Any savings goals?"];
      }

      // ── Food spending ────────────────────────────────────────────────────────
      else if (lower.includes('food') || lower.includes('dining') || lower.includes('mess') || lower.includes('zomato') || lower.includes('swiggy') || lower.includes('canteen') || lower.includes('khana')) {
        const foodBudget = budgetCategories.find(b => b.category === 'Food & Dining');
        const foodPct = foodBudget ? Math.round((foodBudget.spent / foodBudget.allocated) * 100) : 0;
        reply = `Ah yes, the food budget — the one we all struggle with 😅\n\n🍱 **Food & Dining this month:**\n• Spent: ₹${foodBudget?.spent?.toLocaleString() ?? '—'} out of ₹${foodBudget?.allocated?.toLocaleString() ?? '—'} budget\n• That's ${foodPct}% of your food budget used!\n\n${foodPct > 90 ? "Okay so... you've basically already eaten your whole food budget 👀 Time to embrace the mess!" : foodPct > 70 ? "You're running a bit hot on food spending. Maybe 2-3 less Zomato orders this week?" : "You're doing pretty well on food! Keep it up 🙌"}\n\nPro tip: Annapurna Mess full day meal at ₹120 is 🔥 value btw.`;
        suggestedPrompts = ["How can I save on food?", "What's my total spending?", "Show full budget"];
      }

      // ── UPI / payments ───────────────────────────────────────────────────────
      else if (lower.includes('upi') || lower.includes('gpay') || lower.includes('phonepe') || lower.includes('paytm') || lower.includes('payment') || lower.includes('app')) {
        const connectedCount = connectedApps.filter(a => a.connected).length;
        reply = `Payment apps status! 📱\n\nYou have **${connectedCount} app${connectedCount !== 1 ? 's' : ''}** connected right now.\n\n${connectedApps.filter(a => a.connected).map(a => `✅ **${a.name}** (${a.handle || 'no handle set'})`).join('\n') || 'No apps connected yet!'}\n\nYou can set per-transaction, daily, and monthly limits on the **Payments** page — super useful for controlling impulse spending! 🎯`;
        suggestedPrompts = ["Set payment limits", "How much did I spend via UPI?", "Connect my payment apps"];
      }

      // ── Random fun / what should I eat ──────────────────────────────────────
      else if (lower.includes('what should i eat') || lower.includes('lunch') || lower.includes('dinner') || lower.includes('hungry') || lower.includes('bhookha')) {
        reply = `😄 Okay this isn't really my department but — your budget says **go to the mess!** 🍱\n\nSeriously though, you've spent ₹${budgetCategories.find(b => b.category === 'Food & Dining')?.spent?.toLocaleString() ?? '—'} on food this month. The Annapurna Mess thali is budget-friendly AND actually decent.\n\nIf you're treating yourself — Sharma Ji's canteen has the best chai-samosa combo at ₹25. Trust me (I've seen the transactions 👀)`;
        suggestedPrompts = ["Show my food budget", "Am I overspending on food?"];
      }

      // ── General financial question (fallback) ────────────────────────────────
      else {
        const fallbackReplies = [
          `Hmm, interesting question! 🤔 Let me think...\n\nSo your current vibe is:\n💰 Balance: ₹${remainingBalance.toLocaleString()}\n📊 Budget used: ${Math.round((budgetSpent / (totalBudgetLimit || 1)) * 100)}% of monthly limits\n🎯 Savings: ₹${savingsTotal.toLocaleString()} across ${savingsGoals.length} goals\n\nI might not have understood your question exactly — can you rephrase it? Or pick one of the suggestions below! 😊`,
          `Ooh that's a good one! But I'm a lil confused about what you're asking 😅\n\nHere's what I *do* know right now:\n• You have ₹${remainingBalance.toLocaleString()} left this month\n• Your biggest spending category is ${[...budgetCategories].sort((a, b) => b.spent - a.spent)[0]?.category ?? 'Food'}\n• You're ${Math.round((savingsTotal / savingsGoals.reduce((acc, g) => acc + g.targetAmount, 1)) * 100)}% toward your savings goals!\n\nTry asking me something specific about your money? 😄`,
          `I'm not 100% sure what you mean there 🤔 but let me give you a quick snapshot!\n\nYour finances this month:\n✅ Income: ₹${totalIncome.toLocaleString()}\n💸 Spent: ₹${totalExpenses.toLocaleString()}\n🏦 Left: ₹${remainingBalance.toLocaleString()}\n\nAsk me anything specific — spending breakdown, savings goals, upcoming bills, or money tips! 🧡`,
        ];
        reply = fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];
        suggestedPrompts = ["Where did I spend the most?", "Am I on track for my goals?", "Any upcoming bills?", "How can I save more?"];
      }

      const botMsg: ChatMessage = {
        id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sender: 'assistant',
        text: reply,
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        suggestedPrompts,
      };
      setChatMessages((prev) => [...prev, botMsg]);
      setIsAiTyping(false);
    }, typingDelay);
  };

  const clearChat = () => {
    setChatMessages(initialChatMessages);
  };

  const formatCurrency = (val: number) => {
    return `${userProfile.currency}${val.toLocaleString('en-IN')}`;
  };

  const togglePaymentApp = (id: string) => {
    setConnectedApps((prev) => {
      const next = prev.map((app) =>
        app.id === id
          ? {
              ...app,
              connected: !app.connected,
              lastSynced: !app.connected ? 'Just now' : 'Disconnected',
            }
          : app
      );
      if (typeof window !== 'undefined') {
        localStorage.setItem('sba_connected_apps', JSON.stringify(next));
      }
      return next;
    });
  };

  const toggleAppAutoSync = (id: string) => {
    setConnectedApps((prev) => {
      const next = prev.map((app) =>
        app.id === id ? { ...app, autoSync: !app.autoSync } : app
      );
      if (typeof window !== 'undefined') {
        localStorage.setItem('sba_connected_apps', JSON.stringify(next));
      }
      return next;
    });
  };

  const updatePaymentAppHandle = (id: string, handle: string) => {
    setConnectedApps((prev) => {
      const next = prev.map((app) => (app.id === id ? { ...app, handle } : app));
      if (typeof window !== 'undefined') {
        localStorage.setItem('sba_connected_apps', JSON.stringify(next));
      }
      return next;
    });
  };

  const updatePaymentLimits = (limits: Partial<PaymentLimits>) => {
    setPaymentLimits((prev) => {
      const next = { ...prev, ...limits };
      if (typeof window !== 'undefined') {
        localStorage.setItem('sba_payment_limits', JSON.stringify(next));
      }
      return next;
    });
  };

  const simulatePayment = (
    appId: string,
    title: string,
    amount: number,
    category: TransactionCategory
  ): { allowed: boolean; reason?: string } => {
    const app = connectedApps.find((a) => a.id === appId);
    if (!app || !app.connected) {
      return { allowed: false, reason: 'This payment app is currently disconnected.' };
    }

    const todaySpentTotal = connectedApps.reduce((acc, a) => acc + a.dailySpent, 0);
    const monthSpentTotal = connectedApps.reduce((acc, a) => acc + a.monthlySpent, 0);

    if (paymentLimits.blockOverLimit) {
      if (amount > paymentLimits.perTransactionLimit) {
        return {
          allowed: false,
          reason: `Blocked: ${formatCurrency(amount)} exceeds your per-transaction limit of ${formatCurrency(paymentLimits.perTransactionLimit)}.`,
        };
      }
      if (todaySpentTotal + amount > paymentLimits.dailyLimit) {
        return {
          allowed: false,
          reason: `Blocked: Daily spend would reach ${formatCurrency(todaySpentTotal + amount)}, exceeding your ${formatCurrency(paymentLimits.dailyLimit)} daily limit.`,
        };
      }
      if (monthSpentTotal + amount > paymentLimits.monthlyLimit) {
        return {
          allowed: false,
          reason: `Blocked: Monthly spend would reach ${formatCurrency(monthSpentTotal + amount)}, exceeding your ${formatCurrency(paymentLimits.monthlyLimit)} monthly cap.`,
        };
      }
    }

    addTransaction({
      title: title.trim() || `${app.name} Payment`,
      amount,
      category,
      type: 'expense',
      date: new Date().toISOString().slice(0, 10),
      paymentMethod: app.providerType === 'Card' ? 'Debit Card' : 'UPI',
      appSource: app.name,
      notes: `Synced via ${app.name} (${app.handle})`,
    });

    return { allowed: true };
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
        connectedApps,
        paymentLimits,
        togglePaymentApp,
        toggleAppAutoSync,
        updatePaymentAppHandle,
        updatePaymentLimits,
        simulatePayment,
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
