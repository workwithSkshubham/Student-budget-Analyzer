'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  User,
  Trash2,
  ShieldCheck,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useApp } from '@/lib/AppContext';

export default function AssistantPage() {
  const { chatMessages, sendChatMessage, clearChat, isAiTyping, userProfile } = useApp();
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const samplePrompts = [
    'Where did I spend the most this month?',
    'How can I save ₹2,000 without cutting my dining?',
    'Am I on track for my coding laptop upgrade?',
    'What are my upcoming big academic commitments?',
  ];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isAiTyping) return;
    sendChatMessage(inputText.trim());
    setInputText('');
  };

  const handlePromptClick = (prompt: string) => {
    if (isAiTyping) return;
    sendChatMessage(prompt);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isAiTyping]);

  return (
    <div className="max-w-4xl mx-auto space-y-4 h-[calc(100vh-7.5rem)] flex flex-col text-[var(--color-text)]">
      {/* Header Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-[var(--color-border)] shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)] text-[var(--color-text-on-primary)] flex items-center justify-center shadow-sm">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[var(--color-text-contrast)] flex items-center gap-2">
              AI Student Financial Advisor
              <Badge variant="navy" size="sm">
                Pattern Engine
              </Badge>
            </h1>
            <span className="text-xs text-[var(--color-text-secondary)] font-mono">
              Personalized for {userProfile.name} ({userProfile.livingArrangement})
            </span>
          </div>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={clearChat}
          className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text-contrast)]"
          icon={<Trash2 className="w-3.5 h-3.5" />}
        >
          Reset Chat
        </Button>
      </div>

      {/* Prototype Notice */}
      <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl px-4 py-2.5 text-xs text-[var(--color-text-secondary)] flex items-center justify-between shrink-0 font-mono">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[var(--color-primary)]" />
          <span>Simulated Local Advisor • Analyzes your actual spending, envelopes & goals</span>
        </div>
      </div>

      {/* Chat Thread Container */}
      <Card className="flex-1 p-4 sm:p-6 border-[var(--color-card-border)] bg-[var(--color-card)] overflow-y-auto space-y-4">
        {chatMessages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${
                  isUser
                    ? 'bg-[var(--color-accent)] text-[var(--color-text-on-accent)]'
                    : 'bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-primary)]'
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-lg rounded-2xl p-4 text-xs sm:text-sm leading-relaxed shadow-xs ${
                  isUser
                    ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] font-medium rounded-tr-xs'
                    : 'bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-contrast)] rounded-tl-xs whitespace-pre-wrap'
                }`}
              >
                {msg.text}
                <div
                  className={`text-[10px] mt-1.5 font-mono ${
                    isUser ? 'text-[var(--color-text-on-primary)]/70' : 'text-[var(--color-text-muted)]'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>
            </div>
          );
        })}

        {isAiTyping && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-primary)] flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-4 text-xs text-[var(--color-text-muted)] rounded-tl-xs flex items-center gap-1.5 font-mono">
              <span>Advisor computing response</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] animate-ping" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </Card>

      {/* Suggested Quick Prompts */}
      <div className="shrink-0 space-y-2">
        <div className="flex flex-wrap gap-2">
          {samplePrompts.map((p, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handlePromptClick(p)}
              className="text-xs bg-[var(--color-surface)] hover:bg-[var(--color-surface-elevated)] border border-[var(--color-border)] hover:border-[var(--color-border-hover)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-contrast)] px-3 py-1.5 rounded-xl transition-all cursor-pointer font-mono"
            >
              &quot;{p}&quot;
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="flex gap-2">
          <input
            type="text"
            placeholder="Ask your student financial advisor anything..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isAiTyping}
            className="flex-1 px-4 py-3 rounded-xl border border-[var(--color-input-border)] bg-[var(--color-input-bg)] text-[var(--color-text-contrast)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)] disabled:opacity-50 placeholder-[var(--color-text-muted)]"
          />
          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={!inputText.trim() || isAiTyping}
            icon={<Send className="w-4 h-4" />}
          >
            Send
          </Button>
        </form>
      </div>
    </div>
  );
}
