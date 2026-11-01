"use client";

import React, { useState, useRef, useEffect } from "react";
import { Send, X, MessageCircle, Bot, ArrowUpRight, RotateCcw } from "lucide-react";
import { getAIResponse, ChatMessage } from "./knowledgeBase";

/* ==========================================================================
   AI CHATBOT MODAL INTERFACE (EDITORIAL DESIGN SYSTEM)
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
    text: "Hello! 👋 I am **Adam's Editorial AI Assistant**.\n\nI can answer questions regarding his **6+ years** of product design experience, featured case studies like **Ngelola**, design tokens, and direct contact options.\n\nWhat would you like to explore?",
    timestamp: "Now",
  },
];

export const QUICK_SUGGESTIONS: readonly string[] = [
  "What is Adam's background?",
  "Tell me about Ngelola",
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
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom of messages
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

    // Simulate AI response delay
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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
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

  // Helper to render markdown bold, bullet points, and links cleanly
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
                <strong key={pIdx} className="font-semibold text-[#dedede]">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            if (part.startsWith("_") && part.endsWith("_")) {
              return (
                <em key={pIdx} className="italic text-[#8a8a8a]">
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
                  className="text-accent-gold underline underline-offset-2 hover:text-[#dedede] transition-colors"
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
    <div
      className="fixed bottom-6 right-6 z-40 w-[calc(100vw-2rem)] sm:w-[390px] md:w-[420px] h-[550px] max-h-[82vh] flex flex-col rounded-2xl bg-[#1c1c1c] border border-[#2d2d2d] shadow-editorial overflow-hidden transition-all duration-200 select-text"
      role="dialog"
      aria-label="Editorial AI Assistant"
    >
      {/* ─── Chat Header ─── */}
      <div className="px-4 py-3 bg-[#1c1c1c] border-b border-[#2d2d2d] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="relative w-8 h-8 rounded-lg bg-[#242424] border border-[#2d2d2d] flex items-center justify-center shrink-0">
            <Bot className="w-4 h-4 text-[#dedede]" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#16ca52] border border-[#1c1c1c]" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs sm:text-sm font-semibold text-[#dedede] tracking-tight">
                Adam Teja AI
              </h3>
              <span className="px-1.5 py-0.2 rounded text-[9px] font-mono bg-[#242424] text-[#8a8a8a] border border-[#2d2d2d]">
                Editorial
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-[#8a8a8a]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16ca52]" />
              <span>Assistant • Online</span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={handleReset}
            title="Reset conversation"
            aria-label="Reset conversation"
            className="p-1.5 text-[#8a8a8a] hover:text-[#dedede] rounded-lg hover:bg-[#242424] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            title="Close assistant"
            aria-label="Close assistant"
            className="p-1.5 text-[#8a8a8a] hover:text-[#dedede] rounded-lg hover:bg-[#242424] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ─── Chat Messages Body ─── */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin scrollbar-thumb-[#2d2d2d] scrollbar-track-transparent">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
          >
            <div
              className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] shadow-sm ${
                msg.sender === "user"
                  ? "bg-[#2d2d2d] text-[#dedede] rounded-br-none"
                  : "bg-[#141414] border border-[#2d2d2d] text-[#c2c2c2] rounded-bl-none"
              }`}
            >
              {renderFormattedText(msg.text)}

              {/* Optional WhatsApp Direct CTA Button */}
              {msg.whatsappButton && (
                <div className="mt-2.5 pt-2 border-t border-[#2d2d2d]">
                  <a
                    href="https://wa.me/6285819699796"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#1c1c1c] hover:bg-[#242424] text-[#dedede] hover:text-[#16ca52] border border-[#2d2d2d] hover:border-[#16ca52] text-xs font-medium transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#16ca52]" />
                    <span>Continue on WhatsApp</span>
                    <ArrowUpRight className="w-3 h-3 text-[#8a8a8a]" />
                  </a>
                </div>
              )}
            </div>

            <span className="text-[9.5px] text-[#8a8a8a] mt-1 px-1">
              {msg.timestamp}
            </span>
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-[#141414] border border-[#2d2d2d] text-[#8a8a8a] w-fit">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#8a8a8a]">
              Thinking
            </span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8a8a8a] dot-wave-1" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#8a8a8a] dot-wave-2" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#8a8a8a] dot-wave-3" />
            </span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* ─── Quick Question Chips ─── */}
      <div className="px-3 py-2 bg-[#1c1c1c] border-t border-[#2d2d2d] overflow-x-auto no-scrollbar flex gap-1.5 shrink-0">
        {QUICK_SUGGESTIONS.map((suggestion, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleSend(suggestion)}
            className="px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap bg-[#242424] hover:bg-[#2d2d2d] text-[#8a8a8a] hover:text-[#dedede] border border-[#2d2d2d] hover:border-[#393939] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold"
          >
            {suggestion}
          </button>
        ))}
      </div>

      {/* ─── Input Bar ─── */}
      <div className="p-3 bg-[#1c1c1c] border-t border-[#2d2d2d] shrink-0">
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
            onKeyDown={handleKeyDown}
            placeholder="Ask about Adam's experience, Ngelola, or tools..."
            className="flex-1 bg-[#141414] border border-[#2d2d2d] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-[#dedede] placeholder-[#8a8a8a] focus:outline-none focus:border-[#ffdd1a] focus:ring-1 focus:ring-[#ffdd1a] transition-all"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isTyping}
            aria-label="Send prompt"
            className="p-2.5 rounded-xl bg-[#242424] hover:bg-[#2d2d2d] text-[#dedede] hover:text-[#ffdd1a] border border-[#2d2d2d] disabled:opacity-40 disabled:hover:text-[#dedede] transition-colors cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <p className="text-[9.5px] text-[#8a8a8a] text-center mt-1.5">
          Strictly grounded on portfolio knowledge • Non-blocking assistant
        </p>
      </div>
    </div>
  );
}
