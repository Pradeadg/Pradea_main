"use client";

import React, { useState, useEffect, useRef } from "react";
import { Bot, MessageCircle, Send, X, RotateCcw, ArrowUpRight } from "lucide-react";
import { getAIResponse, ChatMessage } from "./ai-bot/knowledgeBase";
import { PROFILE_EXPERIENCE } from "@/data/profile";

/* ==========================================================================
   REFINED EDITORIAL RETRO AI ASSISTANT (RetroAIBot)
   Non-blocking floating popover assistant widget framed in editorial tokens.
   ========================================================================== */

export const PRESET_PROMPT_CHIPS: readonly string[] = [
  "What is Adam's background?",
  "Tell me about Ngelola",
  "How can I contact him?",
];

export const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome-msg",
    sender: "bot",
    text: `Hello! 👋 I am **Adam's Editorial AI Assistant**.\n\nI can answer questions regarding his **${PROFILE_EXPERIENCE.yearsText}** of product design experience, featured case studies like **Ngelola**, design tokens, and direct contact options.\n\nWhat would you like to explore?`,
    timestamp: "Now",
  },
];

export default function RetroAIBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll inside chat log when new messages arrive (without locking body scroll)
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, isTyping]);

  // Focus input when popover opens
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Keyboard accessibility: ESC key closes the assistant popover
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Send message through simulated response engine
  const handleSend = (textToSend?: string) => {
    const prompt = (textToSend || inputValue).trim();
    if (!prompt || isTyping) return;

    const userMsg: ChatMessage = {
      id: "user-" + Date.now(),
      sender: "user",
      text: prompt,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) {
      setInputValue("");
    }
    setIsTyping(true);

    // Simulated response engine with 450ms delay
    setTimeout(() => {
      const response = getAIResponse(prompt);
      const botMsg: ChatMessage = {
        id: "bot-" + Date.now(),
        sender: "bot",
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        whatsappButton: response.whatsappButton,
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 450);
  };

  const handleResetChat = () => {
    setMessages(INITIAL_MESSAGES);
    setInputValue("");
    setIsTyping(false);
  };

  // Helper to render markdown bold, italic, and links cleanly in editorial typography
  const renderFormattedText = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, lIdx) => {
      if (!line.trim()) {
        return <div key={lIdx} className="h-2" />;
      }

      // Parse bold, italic, and markdown links [text](url)
      const parts = line.split(/(\*\*.*?\*\*|_.*?_|\[.*?\]\(.*?\))/g);

      return (
        <p key={lIdx} className="leading-relaxed mb-1 last:mb-0">
          {parts.map((part, pIdx) => {
            if (part.startsWith("**") && part.endsWith("**")) {
              return (
                <strong key={pIdx} className="font-semibold text-text-primary">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            if (part.startsWith("_") && part.endsWith("_")) {
              return (
                <em key={pIdx} className="italic text-text-muted">
                  {part.slice(1, -1)}
                </em>
              );
            }
            const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/);
            if (linkMatch) {
              const [, label, url] = linkMatch;
              return (
                <a
                  key={pIdx}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-gold underline underline-offset-2 hover:text-text-primary transition-colors"
                >
                  {label}
                </a>
              );
            }
            return part;
          })}
        </p>
      );
    });
  };

  return (
    <>
      {/* ─── Discreet Floating Action Button (FAB) in Bottom-Right Corner ─── */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`fixed bottom-24 md:bottom-6 right-5 md:right-6 z-[var(--z-overlay)] flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-surface-card border border-border-subtle shadow-work-card hover:border-yellow-9 hover:bg-surface-hover transition-all duration-200 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold ${
          isOpen ? "hidden" : "flex"
        }`}
        aria-label="Open AI Assistant"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        data-testid="retro-ai-fab"
      >
        <div className="relative flex items-center justify-center">
          {/* Avatar glyph */}
          <Bot className="w-5 h-5 sm:w-6 sm:h-6 text-text-primary group-hover:text-yellow-9 transition-colors" />
          {/* Status dot */}
          <span
            className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-green-7 border-2 border-surface-card"
            aria-hidden="true"
            data-testid="retro-ai-status-dot"
          />
        </div>
      </button>

      {/* ─── Non-Blocking Floating Popover Assistant Dialog ─── */}
      <div
        role="dialog"
        aria-label="Editorial AI Assistant"
        data-testid="retro-ai-popover"
        className={`fixed bottom-24 md:bottom-6 right-4 md:right-6 z-[var(--z-modal)] w-[calc(100vw-2rem)] sm:w-[390px] md:w-[420px] h-[540px] max-h-[78vh] flex flex-col rounded-[var(--radius-lg)] bg-surface-card border border-border-subtle shadow-work-card overflow-hidden transition-all duration-200 select-text ${
          isOpen ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none hidden"
        }`}
      >
        {/* ─── Dialog Header ─── */}
        <div className="px-4 py-3 bg-surface-card border-b border-border-subtle flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            {/* Avatar glyph badge */}
            <div className="relative w-8 h-8 rounded-lg bg-surface-hover border border-border-subtle flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-violet-9" />
              <span
                className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-green-7 border border-surface-card"
                aria-hidden="true"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xs sm:text-sm font-semibold text-text-primary tracking-tight">
                  Adam Teja AI
                </h3>
                <span className="px-1.5 py-0.5 rounded-full text-[9px] uppercase tracking-wider bg-surface-hover text-violet-9 border border-border-subtle">
                  Assistant
                </span>
              </div>
              <p className="text-[10px] text-text-muted flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-7" />
                <span>Portfolio Guide • Online</span>
              </p>
            </div>
          </div>

          {/* Action Controls: Reset & Close */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleResetChat}
              title="Reset conversation"
              aria-label="Reset conversation"
              className="p-1.5 text-text-muted hover:text-text-primary rounded-lg hover:bg-surface-hover transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              title="Close assistant"
              aria-label="Close assistant"
              className="p-1.5 text-text-muted hover:text-text-primary rounded-lg hover:bg-surface-hover transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ─── Chat Message Scroll Body ─── */}
        <div
          className="flex-1 overflow-y-auto p-4 space-y-3"
          data-testid="chat-messages-container"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] shadow-sm ${
                  msg.sender === "user"
                    ? "bg-wine-4 text-text-primary rounded-br-none"
                    : "bg-surface-canvas border border-border-subtle text-text-body rounded-bl-none"
                }`}
                data-testid={msg.sender === "user" ? "user-bubble" : "bot-bubble"}
              >
                {renderFormattedText(msg.text)}

                {/* Optional WhatsApp Direct Action Button */}
                {msg.whatsappButton && (
                  <div className="mt-2.5 pt-2 border-t border-border-subtle">
                    <a
                      href="https://wa.me/6285819699796"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-card hover:bg-surface-hover text-text-primary hover:text-green-9 border border-border-subtle hover:border-green-9 text-xs font-medium transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-green-9" />
                      <span>Continue on WhatsApp</span>
                      <ArrowUpRight className="w-3 h-3 text-text-muted" />
                    </a>
                  </div>
                )}
              </div>

              <span className="text-[9.5px] text-text-muted mt-1 px-1">
                {msg.timestamp}
              </span>
            </div>
          ))}

          {/* ─── Animated Three-Dot Wave Indicator ─── */}
          {isTyping && (
            <div
              className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-surface-canvas border border-border-subtle text-text-muted w-fit"
              data-testid="three-dot-wave-indicator"
              aria-label="Assistant is typing"
            >
              <span className="text-[10px] uppercase tracking-wider text-text-muted">
                Thinking
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-text-muted dot-wave-1" />
                <span className="w-1.5 h-1.5 rounded-full bg-text-muted dot-wave-2" />
                <span className="w-1.5 h-1.5 rounded-full bg-text-muted dot-wave-3" />
              </span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* ─── Preset Prompt Suggestion Chips ─── */}
        <div
          className="px-3 py-2 bg-surface-card border-t border-border-subtle overflow-x-auto flex gap-1.5 shrink-0"
          data-testid="prompt-chips-container"
        >
          {PRESET_PROMPT_CHIPS.map((chip, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSend(chip)}
              className="px-3 py-1 rounded-full text-[11px] font-medium whitespace-nowrap bg-surface-hover hover:bg-wine-4 text-text-muted hover:text-yellow-9 border border-border-subtle hover:border-border-strong transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold"
              data-testid={`prompt-chip-${idx}`}
            >
              {chip}
            </button>
          ))}
        </div>

        {/* ─── Input Bar ─── */}
        <div className="p-3 bg-surface-card border-t border-border-subtle shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about Adam's experience, Ngelola, or tools..."
              className="flex-1 bg-surface-canvas border border-border-subtle rounded-xl px-3.5 py-2 text-xs sm:text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-yellow-9 focus:ring-1 focus:ring-yellow-9 transition-all"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              aria-label="Send prompt"
              className="p-2.5 rounded-xl bg-surface-hover hover:bg-wine-4 text-text-primary hover:text-yellow-9 border border-border-subtle disabled:opacity-40 disabled:hover:text-text-primary transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          <p className="text-[9.5px] text-text-muted text-center mt-1.5">
            Strictly grounded on portfolio knowledge • Non-blocking assistant
          </p>
        </div>
      </div>
    </>
  );
}
