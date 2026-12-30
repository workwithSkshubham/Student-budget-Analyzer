'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Trash2, Sparkles, Bot } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useApp } from '@/lib/AppContext';

/* ─── Typing dots animation ────────────────────────────────────────────── */
function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-2 h-2 rounded-full bg-[var(--color-primary)] inline-block"
          style={{
            animation: `typingBounce 1.1s ease-in-out ${i * 0.18}s infinite`,
          }}
        />
      ))}
      <style>{`
        @keyframes typingBounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
          40%            { transform: translateY(-6px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

/* ─── **bold** and *emphasis* in replies ─────────────────────────────── */
function renderBold(text: string) {
  return text.split(/(\*\*[^*\n]+\*\*|\*[^*\n]+\*)/g).map((part, i) => {
    if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (/^\*[^*]+\*$/.test(part)) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}

/* ─── Bot avatar ────────────────────────────────────────────────────────── */
function BotAvatar() {
  return (
    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[#FACC15] flex items-center justify-center shrink-0 shadow-sm">
      <Bot className="w-4.5 h-4.5 text-black" />
    </div>
  );
}

function UserAvatar() {
  return (
    <div className="w-9 h-9 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-center shrink-0">
      <User className="w-4 h-4 text-[var(--color-primary)]" />
    </div>
  );
}

export default function AssistantPage() {
  const { chatMessages, sendChatMessage, clearChat, isAiTyping, userProfile } = useApp();
  const [inputText, setInputText] = useState('');
  const threadRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // The input is disabled while a reply is typing, so hand focus back afterwards.
  const wasTyping = useRef(false);
  useEffect(() => {
    if (wasTyping.current && !isAiTyping) inputRef.current?.focus();
    wasTyping.current = isAiTyping;
  }, [isAiTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isAiTyping) return;
    sendChatMessage(inputText.trim());
    setInputText('');
    inputRef.current?.focus();
  };

  const handlePromptClick = (prompt: string) => {
    if (isAiTyping) return;
    sendChatMessage(prompt);
    inputRef.current?.focus();
  };

  useEffect(() => {
    const thread = threadRef.current?.firstElementChild;
    thread?.scrollTo({ top: thread.scrollHeight, behavior: 'smooth' });
  }, [chatMessages, isAiTyping]);

  return (
    <div className="max-w-3xl mx-auto h-[calc(100dvh-5.5rem)] sm:h-[calc(100dvh-6.5rem)] lg:h-[calc(100dvh-7.5rem)] min-h-[26rem] flex flex-col gap-3 text-[var(--color-text)]">

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[#FACC15] flex items-center justify-center shadow-sm">
            <Sparkles className="w-5 h-5 text-black" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[var(--color-text-contrast)] leading-tight">
              Spendly AI
            </h1>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-[11px] text-[var(--color-text-muted)]">
                Active · talking to {userProfile.name}
              </span>
            </div>
          </div>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={clearChat}
          className="text-xs text-[var(--color-text-muted)] hover:text-red-400 hover:border-red-400/30"
          icon={<Trash2 className="w-3.5 h-3.5" />}
        >
          Clear Chat
        </Button>
      </div>

      {/* ── Chat Thread ─────────────────────────────────────────────────────── */}
      <div ref={threadRef} className="flex-1 min-h-0 flex flex-col">
      <Card className="flex-1 min-h-0 p-4 sm:p-5 border-[var(--color-card-border)] bg-[var(--color-card)] overflow-y-auto space-y-5">

        {chatMessages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-end gap-2.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              {isUser ? <UserAvatar /> : <BotAvatar />}

              {/* Bubble + prompts */}
              <div className={`flex flex-col gap-2 max-w-[78%] ${isUser ? 'items-end' : 'items-start'}`}>

                {/* Text bubble */}
                <div
                  className={`rounded-2xl px-4 py-3 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line break-words transition-all ${
                    isUser
                      ? 'bg-[var(--color-primary)] text-black rounded-br-sm font-medium'
                      : 'bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-contrast)] rounded-bl-sm'
                  }`}
                >
                  {isUser ? msg.text : renderBold(msg.text)}
                </div>

                {/* Timestamp */}
                <span className={`text-[10px] text-[var(--color-text-muted)] px-1 ${isUser ? 'text-right' : 'text-left'}`}>
                  {msg.timestamp}
                </span>

                {/* Suggested prompts (bot only) */}
                {!isUser && msg.suggestedPrompts && msg.suggestedPrompts.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-0.5">
                    {msg.suggestedPrompts.map((p, i) => (
                      <button
                        key={i}
                        onClick={() => handlePromptClick(p)}
                        disabled={isAiTyping}
                        className="text-[11px] px-3 py-1 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] transition-all disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Typing indicator */}
        {isAiTyping && (
          <div className="flex items-end gap-2.5">
            <BotAvatar />
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl rounded-bl-sm">
              <TypingDots />
            </div>
          </div>
        )}

      </Card>
      </div>

      {/* ── Input Bar ───────────────────────────────────────────────────────── */}
      <form
        onSubmit={handleSend}
        className="flex gap-2 items-center shrink-0 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl px-3 py-2 focus-within:border-[var(--color-primary)] transition-colors"
      >
        <input
          ref={inputRef}
          type="text"
          aria-label="Message Spendly AI"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={isAiTyping ? 'Spendly is typing...' : 'Ask anything — hi, balance, food budget, goals...'}
          disabled={isAiTyping}
          className="flex-1 bg-transparent text-[var(--color-text-contrast)] text-xs sm:text-sm focus:outline-none placeholder-[var(--color-text-muted)] disabled:opacity-50"
        />
        <button
          type="submit"
          aria-label="Send message"
          disabled={!inputText.trim() || isAiTyping}
          className="w-8 h-8 rounded-xl bg-[var(--color-primary)] flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[var(--color-primary-hover)] transition-all shrink-0 cursor-pointer"
        >
          <Send className="w-3.5 h-3.5 text-black" />
        </button>
      </form>

      <p className="text-[10px] text-center text-[var(--color-text-muted)] shrink-0 pb-1">
        Rule-based demo · no data leaves your device 🔒
      </p>
    </div>
  );
}
