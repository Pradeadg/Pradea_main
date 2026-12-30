"use client";

import styles from "./Assistant.module.css";
import React, { useState, useEffect, useRef } from "react";
import { Bot, MessageCircle, Send, X, RotateCcw, ArrowUpRight } from "lucide-react";
import { getAIResponse, ChatMessage } from "./ai-bot/knowledgeBase";
import { profile } from "@/data/profile";

/* ==========================================================================
   ADAM TEJA AI ASSISTANT (RetroAIBot)
   Non-blocking floating popover assistant grounded in Copy v2 portfolio data.
   ========================================================================== */

export const PRESET_PROMPT_CHIPS: readonly string[] = [
  "What is Adam’s background?",
  "How does he work?",
  "How can I contact him?",
];

export const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome-msg",
    sender: "bot",
    text: "Hi! I’m Adam’s portfolio assistant. Ask me about his background, skills, workflow, or how to get in touch.",
    timestamp: "Now",
  },
];

export default function RetroAIBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const launcher = useRef<HTMLButtonElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, isTyping]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
        requestAnimationFrame(() => launcher.current?.focus({ preventScroll: true }));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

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

  const renderFormattedText = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, lIdx) => {
      if (!line.trim()) {
        return <div key={lIdx} className="h-2" />;
      }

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
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`fixed bottom-24 md:bottom-6 right-5 md:right-6 z-[var(--z-overlay)] flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-transparent cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold ${
          isOpen ? "hidden" : "flex"
        }`}
        ref={launcher}
        aria-label="Open Adam Teja AI Assistant"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        data-testid="retro-ai-fab"
      >
        <svg className={styles.bubble} viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <linearGradient id="chat-blue" x2=".7" y2="1">
              <stop stopColor="#106aff" />
              <stop offset="1" stopColor="#45b2ff" />
            </linearGradient>
            <radialGradient id="chat-light" cy=".45" r=".58">
              <stop offset=".57" stopColor="white" stopOpacity="0" />
              <stop offset="1" stopColor="#c5ecff" stopOpacity=".64" />
            </radialGradient>
          </defs>
          <defs><path id="chat-shape" d="M32 3C11 3 3 9 3 29S12 54 35 54L52 61V50Q61 45 61 29C61 9 53 3 32 3Z" /></defs>
          <use href="#chat-shape" fill="url(#chat-blue)" />
          <use href="#chat-shape" fill="url(#chat-light)" />
          <g className={styles.eyes} fill="white">
            <rect x="17" y="18" width="9" height="21" rx="4.5" />
            <rect x="38" y="18" width="9" height="21" rx="4.5" />
          </g>
        </svg>
      </button>

      <div
        role="dialog"
        aria-label="Adam Teja AI Assistant"
        data-testid="retro-ai-popover"
        className={`fixed bottom-24 md:bottom-6 right-4 md:right-6 z-[var(--z-modal)] w-[calc(100vw-2rem)] sm:w-[390px] md:w-[420px] h-[540px] max-h-[78vh] flex flex-col rounded-[var(--radius-lg)] bg-surface-card border border-border-subtle shadow-work-card overflow-hidden transition-all duration-200 select-text ${
          isOpen ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none hidden"
        }`}
      >
        <div className="px-4 py-3 bg-surface-card border-b border-border-subtle flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="relative w-8 h-8 rounded-lg bg-surface-hover border border-border-subtle flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-violet-9" />
              <span
                className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-green-7 border border-surface-card"
                aria-hidden="true"
              />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-semibold text-text-primary tracking-tight">
                Adam Teja AI Assistant
              </h3>
              <p className="text-[11px] text-text-muted flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-7" aria-hidden="true" />
                <span>Portfolio guide</span>
              </p>
            </div>
          </div>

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
              onClick={() => {
                setIsOpen(false);
                requestAnimationFrame(() => launcher.current?.focus({ preventScroll: true }));
              }}
              title="Close assistant"
              aria-label="Close assistant"
              className="p-1.5 text-text-muted hover:text-text-primary rounded-lg hover:bg-surface-hover transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          data-lenis-prevent
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 space-y-3"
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

                {msg.whatsappButton && (
                  <div className="mt-2.5 pt-2 border-t border-border-subtle">
                    <a
                      href={`https://wa.me/${profile.whatsapp}`}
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

              <span className="text-[10px] text-text-muted mt-1 px-1">
                {msg.timestamp}
              </span>
            </div>
          ))}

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
              placeholder="Ask about Adam’s background, skills, or workflow..."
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
          <p className="text-[10px] text-text-muted text-center mt-1.5">
            Answers are based on this portfolio only.
          </p>
        </div>
      </div>
    </>
  );
}
