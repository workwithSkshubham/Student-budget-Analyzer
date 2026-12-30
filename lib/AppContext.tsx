'use client';

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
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
import { createPersisted } from './store';
import {
  DAYS_ELAPSED,
  DEMO_MONTH,
  DEMO_TODAY,
  checkPaymentLimits,
  expensesIn,
  formatDate,
  percent,
  sumAmounts,
} from './finance';

const profileStore = createPersisted('sba_profile', initialUserProfile);
const transactionStore = createPersisted('sba_transactions', initialTransactions);
const budgetStore = createPersisted('sba_budgets', initialBudgetCategories);
const goalStore = createPersisted('sba_goals', initialSavingsGoals);
const academicStore = createPersisted('sba_academic', initialAcademicExpenses);
const appStore = createPersisted('sba_connected_apps', initialConnectedApps);
const limitStore = createPersisted('sba_payment_limits', initialPaymentLimits);

const newId = (prefix: string) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
const clockTime = () => new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
/** Older saved records used a shorter card name than the linked app. */
const sourceName = (name?: string) => (name === 'HDFC Debit' ? 'HDFC Millennia Debit' : name);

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
  const userProfile = profileStore.useValue();
  const storedTransactions = transactionStore.useValue();
  const storedBudgets = budgetStore.useValue();
  const savingsGoals = goalStore.useValue();
  const academicExpenses = academicStore.useValue();
  const storedApps = appStore.useValue();
  const paymentLimits = limitStore.useValue();

  // Transactions are the single source of truth; every spend figure is derived from them.
  const transactions = storedTransactions.map((t) => ({ ...t, appSource: sourceName(t.appSource) }));
  const monthExpenses = expensesIn(transactions, DEMO_MONTH);

  const budgetCategories = storedBudgets.map((b) => ({
    ...b,
    spent: sumAmounts(monthExpenses.filter((t) => t.category === b.category)),
  }));

  const connectedApps = storedApps.map((a) => {
    const own = monthExpenses.filter((t) => t.appSource === a.name);
    return {
      ...a,
      dailySpent: sumAmounts(own.filter((t) => t.date === DEMO_TODAY)),
      monthlySpent: sumAmounts(own),
    };
  });

  const [chatLog, setChatMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const replyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stopTyping = () => {
    if (replyTimer.current) clearTimeout(replyTimer.current);
    replyTimer.current = null;
  };
  useEffect(() => stopTyping, []);

  const firstName = userProfile.name.split(' ')[0];
  const chatMessages = chatLog.map((m) =>
    m.id === initialChatMessages[0].id ? { ...m, text: m.text.replace('Aarav', firstName) } : m
  );

  const saveProfile = (updated: Partial<UserProfile>) => {
    profileStore.set((prev) => ({ ...prev, ...updated }));
    // The allowance setting drives this month's allowance deposit.
    const allowance = updated.monthlyAllowance;
    if (allowance && allowance > 0) {
      transactionStore.set((list) => list.map((t) => (t.id === 'tx-2' ? { ...t, amount: allowance } : t)));
    }
  };

  const addTransaction = (tx: Omit<Transaction, 'id'>) => {
    transactionStore.set((list) => [{ ...tx, id: newId('tx') }, ...list]);
    if (tx.type === 'expense' && tx.appSource) {
      appStore.set((apps) => apps.map((a) => (a.name === tx.appSource ? { ...a, lastSynced: 'Just now' } : a)));
    }
  };

  const editTransaction = (id: string, updated: Partial<Transaction>) => {
    transactionStore.set((list) => list.map((t) => (t.id === id ? { ...t, ...updated } : t)));
  };

  const deleteTransaction = (id: string) => {
    transactionStore.set((list) => list.filter((t) => t.id !== id));
  };

  const updateBudgetCategory = (categoryName: string, allocated: number) => {
    budgetStore.set((list) => list.map((b) => (b.category === categoryName ? { ...b, allocated } : b)));
  };

  const addSavingsGoal = (goal: Omit<SavingsGoal, 'id' | 'currentAmount'>) => {
    goalStore.set((list) => [...list, { ...goal, id: newId('goal'), currentAmount: 0 }]);
  };

  const contributeToGoal = (goalId: string, amount: number) => {
    goalStore.set((list) =>
      list.map((g) =>
        g.id === goalId ? { ...g, currentAmount: Math.min(g.targetAmount, g.currentAmount + amount) } : g
      )
    );
  };

  const deleteSavingsGoal = (goalId: string) => {
    goalStore.set((list) => list.filter((g) => g.id !== goalId));
  };

  const addAcademicExpense = (expense: Omit<AcademicExpense, 'id'>) => {
    academicStore.set((list) => [...list, { ...expense, id: newId('acad') }]);
  };

  const toggleAcademicExpenseStatus = (id: string) => {
    academicStore.set((list) =>
      list.map((e) => (e.id === id ? { ...e, status: e.status === 'Paid' ? 'Upcoming' : 'Paid' } : e))
    );
  };

  // ── Derived financial values for the current month ──────────────────────────
  const totalIncome = sumAmounts(
    transactions.filter((t) => t.type === 'income' && t.date.startsWith(DEMO_MONTH))
  );
  const totalExpenses = sumAmounts(monthExpenses);
  const remainingBalance = totalIncome - totalExpenses;
  const totalBudgetLimit = budgetCategories.reduce((acc, b) => acc + b.allocated, 0);
  const budgetSpent = budgetCategories.reduce((acc, b) => acc + b.spent, 0);
  const savingsTotal = savingsGoals.reduce((acc, g) => acc + g.currentAmount, 0);

  const sendChatMessage = (text: string) => {
    const msgId = newId('msg');
    const userMsg: ChatMessage = {
      id: msgId,
      sender: 'user',
      text,
      timestamp: clockTime(),
    };
    setChatMessages((prev) => [...prev, userMsg]);
    setIsAiTyping(true);

    // Random typing delay feels more human
    const typingDelay = 700 + Math.random() * 800;

    replyTimer.current = setTimeout(() => {
      const lower = text.toLowerCase().trim();
      let reply = '';
      let suggestedPrompts: string[] | undefined;

      // ── Greetings & small talk ───────────────────────────────────────────────
      if (/^(hi|hey|hello|heyy|hii|helo|howdy|yo|sup)\b/.test(lower)) {
        const greetReplies = [
          `Heyyy ${userProfile.name}! 👋 Okay okay, you finally showed up 😄\n\nI've been chilling here watching your wallet — not gonna lie, your Zomato game is *strong* this month lol.\n\nWhat's up? Got a question or just passing by? 😄`,
          `Heyy!! 😄 Wassup ${userProfile.name}!\n\nYour balance is ₹${remainingBalance.toLocaleString()} right now — looking decent ngl 🤑\n\nWhat do you wanna know? Ask me anything about your spending, savings goals, or upcoming bills!`,
          `Hii! 👋 Glad you're here!\n\nFun fact: you've spent ₹${totalExpenses.toLocaleString()} so far this month. That's like... ${Math.round(totalExpenses / DAYS_ELAPSED)} per day. Not bad, not great 😅\n\nWhat's on your mind?`,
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
      else if (lower.includes('thank') || /\b(ty|thx)\b/.test(lower) || lower.includes('shukriya') || lower.includes('dhanyavaad')) {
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

      // ── UPI / payments ───────────────────────────────────────────────────────
      else if (lower.includes('upi') || lower.includes('gpay') || lower.includes('phonepe') || lower.includes('paytm') || lower.includes('payment') || /\bapps?\b/.test(lower)) {
        const connectedCount = connectedApps.filter(a => a.connected).length;
        reply = `Payment apps status! 📱\n\nYou have **${connectedCount} app${connectedCount !== 1 ? 's' : ''}** connected right now.\n\n${connectedApps.filter(a => a.connected).map(a => `✅ **${a.name}** (${a.handle || 'no handle set'})`).join('\n') || 'No apps connected yet!'}\n\nYou can set per-transaction, daily, and monthly limits on the **Payments** page — super useful for controlling impulse spending! 🎯`;
        suggestedPrompts = ["Set payment limits", "How much did I spend via UPI?", "Connect my payment apps"];
      }

      // ── Laptop / MacBook / savings goals ────────────────────────────────────
      else if (lower.includes('laptop') || lower.includes('macbook') || /\bmac\b/.test(lower) || lower.includes('goal') || lower.includes('target') || lower.includes('dream')) {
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
        const due = academicExpenses
          .filter((e) => e.status === 'Upcoming')
          .sort((x, y) => x.dueDate.localeCompare(y.dueDate));
        reply = due.length
          ? `Heads up on the upcoming bills!! 📅\n\n${due
              .map((e) => `• **${e.title}:** ₹${e.amount.toLocaleString('en-IN')}, due **${formatDate(e.dueDate)}**`)
              .join('\n')}\n\n⚠️ That's ₹${sumAmounts(due).toLocaleString('en-IN')} in total. Sort the funding early, late charges hit different 😬`
          : `Nothing marked as upcoming in your planner right now. You're clear!! 🎉`;
        suggestedPrompts = ["How much should I save monthly?", "Check my current balance", "Any savings goals?"];
      }

      // ── Save money / savings tips ────────────────────────────────────────────
      else if (lower.includes('save') || lower.includes('saving') || lower.includes('bachao') || lower.includes('reduce') || lower.includes('cut') || lower.includes('2000') || lower.includes('tips')) {
        reply = `Okay here's the real student survival guide 💡\n\n**To save ₹2,000 next month without being miserable:**\n\n1. 🍱 **Mess > Zomato** — You've spent on deliveries this month. Switching to mess dinner 4x/week saves ~₹700.\n2. 🚇 **Student Metro Pass** — Monthly concession card saves ~₹250 vs per-ride recharge.\n3. 🎬 **Split OTT with roomies** — Why pay full price solo? Split 4 ways = ₹200 saved.\n4. ☕ **Canteen > Cafe** — Campus canteen chai at ₹10 vs coffee shop at ₹120. Do the math 🧮\n5. 💻 **Freelance 20% rule** — Put 20% of any gig money straight into savings before spending.\n\nThat's ₹1,150+ saved right there, no lifestyle compromise needed! 🙌`;
        suggestedPrompts = ["Track my savings goals", "What's my food budget?", "Am I on track for MacBook?"];
      }

      // ── Food spending ────────────────────────────────────────────────────────
      else if (lower.includes('food') || lower.includes('dining') || lower.includes('mess') || lower.includes('zomato') || lower.includes('swiggy') || lower.includes('canteen') || lower.includes('khana')) {
        const foodBudget = budgetCategories.find(b => b.category === 'Food & Dining');
        const foodPct = foodBudget ? percent(foodBudget.spent, foodBudget.allocated) : 0;
        reply = `Ah yes, the food budget — the one we all struggle with 😅\n\n🍱 **Food & Dining this month:**\n• Spent: ₹${foodBudget?.spent?.toLocaleString() ?? '—'} out of ₹${foodBudget?.allocated?.toLocaleString() ?? '—'} budget\n• That's ${foodPct}% of your food budget used!\n\n${foodPct > 90 ? "Okay so... you've basically already eaten your whole food budget 👀 Time to embrace the mess!" : foodPct > 70 ? "You're running a bit hot on food spending. Maybe 2-3 less Zomato orders this week?" : "You're doing pretty well on food! Keep it up 🙌"}\n\nPro tip: Annapurna Mess full day meal at ₹120 is 🔥 value btw.`;
        suggestedPrompts = ["How can I save on food?", "What's my total spending?", "Show full budget"];
      }

      // ── Spending / where did I spend ────────────────────────────────────────
      else if (lower.includes('where') || lower.includes('most') || lower.includes('spent') || lower.includes('spending') || lower.includes('kahan') || lower.includes('expense') || lower.includes('budget')) {
        const topCat = [...budgetCategories].sort((a, b) => b.spent - a.spent)[0];
        reply = `Okay so here's the full breakdown for this month 📊\n\n${budgetCategories
          .filter(b => b.spent > 0)
          .sort((a, b) => b.spent - a.spent)
          .map(b => {
            const pct = percent(b.spent, b.allocated);
            const icon = pct > 90 ? '🔴' : pct > 70 ? '🟡' : '🟢';
            return `${icon} **${b.category}:** ₹${b.spent.toLocaleString()} / ₹${b.allocated.toLocaleString()} (${pct}%)`;
          })
          .join('\n')}\n\nYour biggest leak is **${topCat?.category}** at ₹${topCat?.spent?.toLocaleString()} 👀\n\n${topCat?.category === 'Food & Dining' ? "Bro the mess food exists for a reason 😅 kidding, kidding. But seriously, maybe try cooking once a week?" : "Worth reviewing if you can trim anything there!"}`;
        suggestedPrompts = ["How can I cut my food expenses?", "Am I within my budget?", "Show savings goals"];
      }

      // ── Balance / how much left ──────────────────────────────────────────────
      else if (lower.includes('balance') || lower.includes('how much') || lower.includes('left') || lower.includes('remaining') || lower.includes('kitna hai') || lower.includes('kitna bacha')) {
        const bufferPct = Math.round((remainingBalance / (totalIncome || 1)) * 100);
        reply = `Current balance check!! 🧾\n\n💰 **Total In:** ₹${totalIncome.toLocaleString()}\n💸 **Total Spent:** ₹${totalExpenses.toLocaleString()}\n✅ **Remaining:** ₹${remainingBalance.toLocaleString()} (${bufferPct}% left)\n\n${bufferPct >= 30 ? "Looking solid!! You're managing well this month 🙌" : bufferPct >= 15 ? "Getting a bit tight — maybe hold off on non-essentials 👀" : "Bro be careful now 😅 You're in the last stretch of budget!"}`;
        suggestedPrompts = ["Where am I spending the most?", "Am I broke?", "How can I save more?"];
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
        id: newId('msg'),
        sender: 'assistant',
        text: reply,
        timestamp: clockTime(),
        suggestedPrompts,
      };
      setChatMessages((prev) => [...prev, botMsg]);
      setIsAiTyping(false);
    }, typingDelay);
  };

  const clearChat = () => {
    stopTyping();
    setIsAiTyping(false);
    setChatMessages(initialChatMessages);
  };

  const formatCurrency = (val: number) =>
    `${val < 0 ? '-' : ''}${userProfile.currency}${Math.abs(val).toLocaleString('en-IN')}`;

  const togglePaymentApp = (id: string) => {
    appStore.set((apps) =>
      apps.map((app) =>
        app.id === id
          ? { ...app, connected: !app.connected, lastSynced: !app.connected ? 'Just now' : 'Disconnected' }
          : app
      )
    );
  };

  const toggleAppAutoSync = (id: string) => {
    appStore.set((apps) => apps.map((a) => (a.id === id ? { ...a, autoSync: !a.autoSync } : a)));
  };

  const updatePaymentAppHandle = (id: string, handle: string) => {
    appStore.set((apps) => apps.map((a) => (a.id === id ? { ...a, handle } : a)));
  };

  const updatePaymentLimits = (limits: Partial<PaymentLimits>) => {
    limitStore.set((prev) => ({ ...prev, ...limits }));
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

    if (paymentLimits.blockOverLimit) {
      const reason = checkPaymentLimits(amount, DEMO_TODAY, transactions, paymentLimits, formatCurrency);
      if (reason) return { allowed: false, reason: `Blocked: ${reason}` };
    }

    addTransaction({
      title: title.trim() || `${app.name} Payment`,
      amount,
      category,
      type: 'expense',
      date: DEMO_TODAY,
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
