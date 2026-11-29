"use client";

import React, { useState, useRef, useEffect } from "react";
import { Send, X, MessageCircle, ArrowUpRight, RotateCcw } from "lucide-react";
import { getAIResponse, ChatMessage } from "./knowledgeBase";
import { profile } from "@/data/profile";

/* ==========================================================================
   AI CHATBOT MODAL INTERFACE
   Dual-Mode Architecture: Floating Assistant Panel (Desktop/Tablet >=640px)
   and Bottom-Sheet Modal Dialog with Darkened Backdrop (Mobile <640px)
   ========================================================================== */

interface AIChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  messages?: ChatMessage[];
  onSendMessage?: (text: string) => void;
  onResetChat?: () => void;
}

export const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome-msg",
    sender: "bot",
    text: "Hi! I’m Adam’s portfolio assistant. Ask me about his background, skills, workflow, or how to get in touch.",
    timestamp: "Now",
  },
];

export const QUICK_SUGGESTIONS: readonly string[] = [
  "What is Adam’s background?",
  "How does he work?",
  "How can I contact him?",
];

export default function AIChatModal({
  isOpen,
  onClose,
  messages: externalMessages,
  onSendMessage,
  onResetChat,
}: AIChatModalProps) {
  const [internalMessages, setInternalMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const messages = externalMessages || internalMessages;
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(typeof window !== "undefined" && window.innerWidth < 640);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "unset";
      return;
    }

    if (isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen, isMobile]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [messages, isOpen, isTyping]);

  if (!isOpen) return null;

  const handleSend = (textToSend?: string) => {
    const prompt = (textToSend || inputValue).trim();
    if (!prompt || isTyping) return;

    if (onSendMessage) {
      onSendMessage(prompt);
      if (!textToSend) setInputValue("");
      return;
    }

    const userMsg: ChatMessage = {
      id: "user-" + Date.now(),
      sender: "user",
      text: prompt,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setInternalMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue("");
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

      setInternalMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 450);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  const handleReset = () => {
    if (onResetChat) {
      onResetChat();
    } else {
      setInternalMessages(INITIAL_MESSAGES);
    }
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
      <div
        className="fixed inset-0 z-40 bg-black/75 sm:hidden transition-opacity"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.75)" }}
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-label="Adam Teja AI Assistant"
        aria-modal={isMobile ? "true" : "false"}
        className={`fixed z-50 flex flex-col bg-surface-card border border-border-subtle shadow-editorial backdrop-blur-2xl overflow-hidden duration-300 select-text ${
          isMobile
            ? "inset-x-0 bottom-0 w-full h-[540px] max-h-[85vh] rounded-t-2xl"
            : "fixed bottom-24 right-4 sm:right-6 w-96 h-[540px] rounded-2xl"
        } max-sm:inset-x-0 max-sm:bottom-0 max-sm:w-full max-sm:h-[540px] max-sm:max-h-[85vh] max-sm:rounded-t-2xl sm:bottom-24 sm:right-6 sm:w-96 sm:h-[540px] sm:rounded-2xl`}
      >
        <div className="w-12 h-1 bg-border-subtle rounded-full mx-auto my-2 sm:hidden shrink-0" aria-hidden="true" />

        <div className="relative px-4 py-3.5 bg-surface-card border-b border-border-subtle flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="relative w-9 h-9 rounded-xl p-0.5 bg-surface-hover border border-border-subtle shrink-0">
              <div className="w-full h-full rounded-[10px] bg-surface-canvas flex items-center justify-center relative overflow-hidden">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-2.5 bg-text-primary rounded-full shadow-[0_0_4px_rgba(222,222,222,0.5)]" />
                  <div className="w-1.5 h-2.5 bg-text-primary rounded-full shadow-[0_0_4px_rgba(222,222,222,0.5)]" />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs sm:text-sm font-bold text-text-primary tracking-wide">
                Adam Teja AI Assistant
              </h3>
              <div className="flex items-center gap-1.5 text-[10.5px] text-text-muted">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" aria-hidden="true" />
                <span>Portfolio guide</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleReset}
              title="Reset conversation"
              aria-label="Reset conversation"
              className="p-1.5 text-text-muted hover:text-text-primary rounded-lg hover:bg-surface-hover focus:outline-none focus:ring-1 focus:ring-accent-gold transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              title="Close assistant"
              aria-label="Close assistant"
              className="p-1.5 text-text-muted hover:text-text-primary rounded-lg hover:bg-surface-hover focus:outline-none focus:ring-1 focus:ring-accent-gold transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          data-lenis-prevent
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 space-y-3.5 bg-surface-card scrollbar-thin scrollbar-thumb-border-subtle scrollbar-track-transparent"
          data-testid="ai-chat-modal-messages"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[12.5px] shadow-sm ${
                  msg.sender === "user"
                    ? "bg-surface-canvas border border-border-subtle text-text-primary rounded-br-none"
                    : "bg-surface-hover text-text-primary border border-border-subtle rounded-bl-none"
                }`}
              >
                {renderFormattedText(msg.text)}

                {msg.whatsappButton && (
                  <div className="mt-3 pt-2.5 border-t border-border-subtle">
                    <a
                      href={`https://wa.me/${profile.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-accent-green hover:bg-green-8 text-surface-canvas font-medium text-xs shadow-md transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-current" />
                      <span>Continue on WhatsApp</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>

              <span className="text-[9.5px] text-text-muted mt-1 px-1">
                {msg.timestamp}
              </span>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-surface-hover border border-border-subtle w-fit text-text-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-text-muted animate-pulse [animation-delay:-0.3s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-text-muted animate-pulse [animation-delay:-0.15s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-text-muted animate-pulse" />
              <span className="text-[10px] text-text-muted ml-1">Thinking...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="px-3 py-2 bg-surface-card border-t border-border-subtle overflow-x-auto no-scrollbar flex gap-1.5 shrink-0">
          {QUICK_SUGGESTIONS.map((suggestion, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSend(suggestion)}
              className="px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap bg-surface-hover hover:bg-surface-canvas text-text-muted hover:text-text-primary border border-border-subtle hover:border-border-strong transition-all shrink-0 focus:outline-none focus:ring-1 focus:ring-accent-gold"
            >
              {suggestion}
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
              onKeyDown={handleInputKeyDown}
              placeholder="Ask about Adam’s background, skills, or workflow..."
              className="flex-1 bg-surface-canvas border border-border-subtle rounded-xl px-3.5 py-2 text-xs sm:text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-strong focus:ring-1 focus:ring-accent-gold/40 transition-all"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="p-2.5 rounded-xl bg-text-primary hover:bg-white text-surface-canvas disabled:opacity-40 disabled:hover:bg-text-primary shadow-sm transition-all shrink-0 focus:outline-none focus:ring-1 focus:ring-accent-gold"
              title="Send message"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          <p className="text-[9.5px] text-text-muted text-center mt-1.5">
            Answers are based on this portfolio only.
          </p>
        </div>
      </div>
    </>
  );
}
