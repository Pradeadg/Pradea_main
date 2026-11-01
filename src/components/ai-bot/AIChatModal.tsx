"use client";

import React, { useState, useRef, useEffect } from "react";
import { Send, X, MessageCircle, Sparkles, Bot, ArrowUpRight, RotateCcw } from "lucide-react";
import { getAIResponse, ChatMessage } from "./knowledgeBase";

/* ==========================================================================
   AI CHATBOT MODAL INTERFACE
   Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com
   ========================================================================== */

interface AIChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome-msg",
    sender: "bot",
    text: "Halo! 👋 Saya **Pradea AI**, asisten virtual portofolio Adam Teja. Saya diprogram khusus untuk menjawab pertanyaan mengenai profil, 80+ proyek desain, 6+ tahun pengalaman karir, keahlian UI/UX, hingga kontak kolaborasi Adam Teja berdasarkan seluruh konten website ini.\n\nApa yang ingin Anda tanyakan?",
    timestamp: "Sekarang",
  },
];

const QUICK_SUGGESTIONS = [
  "Siapa Adam Teja?",
  "Portofolio & Studi Kasus",
  "Keahlian & Primary Tools",
  "Pengalaman Kerja 6+ Tahun",
  "Kontak & WhatsApp",
];

export default function AIChatModal({ isOpen, onClose }: AIChatModalProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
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
    if (!prompt) return;

    const userMsg: ChatMessage = {
      id: "user-" + Date.now(),
      sender: "user",
      text: prompt,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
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

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 450);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  const handleResetChat = () => {
    setMessages(INITIAL_MESSAGES);
  };

  // Helper to render markdown bold, bullet points, and links cleanly
  const renderFormattedText = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, lIdx) => {
      if (!line.trim()) {
        return <div key={lIdx} className="h-2" />;
      }

      // Simple regex parser for **bold** and *italic*
      const parts = line.split(/(\*\*.*?\*\*|_.*?_)/g);

      return (
        <p key={lIdx} className="leading-relaxed mb-1 last:mb-0">
          {parts.map((part, pIdx) => {
            if (part.startsWith("**") && part.endsWith("**")) {
              return (
                <strong key={pIdx} className="font-semibold text-white">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            if (part.startsWith("_") && part.endsWith("_")) {
              return (
                <em key={pIdx} className="italic text-chrome-300">
                  {part.slice(1, -1)}
                </em>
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
      className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[390px] md:w-[420px] h-[550px] max-h-[82vh] flex flex-col rounded-2xl bg-obsidian-950/95 border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_30px_rgba(255,102,0,0.15)] backdrop-blur-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300 select-text"
      role="dialog"
      aria-label="AI Portfolio Assistant Chat Window"
    >
      {/* ─── Chat Header ─── */}
      <div className="relative px-4 py-3.5 bg-gradient-to-r from-obsidian-900 via-obsidian-950 to-obsidian-900 border-b border-white/[0.08] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          {/* Mini Rainbow Ring Icon */}
          <div className="relative w-9 h-9 rounded-xl p-0.5 bg-gradient-to-tr from-amber-500 via-emerald-400 to-sky-500 shrink-0 shadow-md">
            <div className="w-full h-full rounded-[10px] bg-black flex items-center justify-center relative overflow-hidden">
              {/* Cute Eyes in header */}
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-2.5 bg-white rounded-full shadow-[0_0_4px_white]" />
                <div className="w-1.5 h-2.5 bg-white rounded-full shadow-[0_0_4px_white]" />
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs sm:text-sm font-bold text-white tracking-wide">
                Pradea AI Assistant
              </h3>
              <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-solar-500/20 text-solar-400 border border-solar-500/30">
                Official
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[10.5px] text-chrome-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Menjawab dari seluruh konten web</span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={handleResetChat}
            title="Reset percakapan"
            className="p-1.5 text-chrome-400 hover:text-white rounded-lg hover:bg-white/[0.06] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            title="Tutup chat"
            className="p-1.5 text-chrome-400 hover:text-white rounded-lg hover:bg-white/[0.06] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ─── Chat Messages Body ─── */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
          >
            <div
              className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[12.5px] shadow-sm ${
                msg.sender === "user"
                  ? "bg-gradient-to-r from-solar-500 to-amber-600 text-white rounded-br-none"
                  : "bg-obsidian-900/90 text-slate-200 border border-white/[0.08] rounded-bl-none"
              }`}
            >
              {renderFormattedText(msg.text)}

              {/* Optional Direct WhatsApp CTA Button inside Bot Message */}
              {msg.whatsappButton && (
                <div className="mt-3 pt-2.5 border-t border-white/10">
                  <a
                    href="https://wa.me/6285819699796"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-medium text-xs shadow-md transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-current" />
                    <span>Lanjut Chat di WhatsApp</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>

            <span className="text-[9.5px] text-chrome-500 mt-1 px-1">
              {msg.timestamp}
            </span>
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-obsidian-900/80 border border-white/[0.08] w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-solar-400 animate-bounce [animation-delay:-0.3s]" />
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce [animation-delay:-0.15s]" />
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-bounce" />
            <span className="text-[10px] text-chrome-400 ml-1">Menjawab...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* ─── Quick Question Pills ─── */}
      <div className="px-3 py-2 bg-obsidian-900/60 border-t border-white/[0.05] overflow-x-auto no-scrollbar flex gap-1.5 shrink-0">
        {QUICK_SUGGESTIONS.map((suggestion, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(suggestion)}
            className="px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap bg-white/[0.04] hover:bg-solar-500/20 hover:text-solar-300 hover:border-solar-500/40 text-chrome-300 border border-white/[0.08] transition-all shrink-0"
          >
            {suggestion}
          </button>
        ))}
      </div>

      {/* ─── Input Bar ─── */}
      <div className="p-3 bg-obsidian-950 border-t border-white/[0.08] shrink-0">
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
            placeholder="Tanyakan apapun seputar portofolio Adam..."
            className="flex-1 bg-obsidian-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white placeholder-chrome-500 focus:outline-none focus:border-solar-500/60 focus:ring-1 focus:ring-solar-500/40 transition-all"
          />
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="p-2.5 rounded-xl bg-solar-500 hover:bg-solar-600 disabled:opacity-40 disabled:hover:bg-solar-500 text-white shadow-md transition-all shrink-0"
            title="Kirim pesan"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <p className="text-[9.5px] text-chrome-500 text-center mt-1.5">
          Model AI terlatih khusus pada konten website Adam Teja • Privasi aman
        </p>
      </div>
    </div>
  );
}
