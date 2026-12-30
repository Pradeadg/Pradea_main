"use client";

import Link from "next/link";
import styles from "./Assistant.module.css";
import React, { useState, useEffect, useRef } from "react";
import { ArrowLeft, BriefcaseBusiness, Layers, Mail, Sparkles, Send, X, RotateCcw, ArrowUpRight } from "lucide-react";
import { getAIResponse, ChatMessage } from "./ai-bot/knowledgeBase";
import { profile } from "@/data/profile";

/* ==========================================================================
   ADAM TEJA AI ASSISTANT (RetroAIBot)
   Non-blocking floating popover assistant grounded in Copy v2 portfolio data.
   ========================================================================== */

export const PRESET_PROMPT_CHIPS: readonly string[] = [
  "Explore Adam's projects",
  "Skills & experience",
  "Freelance services",
  "Contact Adam",
];
const icons = [Layers, Sparkles, BriefcaseBusiness, Mail];
export const INITIAL_MESSAGES: ChatMessage[] = [];

export default function RetroAIBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const launcher = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState(false);
  const panel = useRef<HTMLDialogElement>(null);
  const feed = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = () => {
    panel.current?.close();
    setIsOpen(false);
    requestAnimationFrame(() => launcher.current?.focus({ preventScroll: true }));
  };

  useEffect(() => {
    if (!isOpen) return;
    const dialog = panel.current!;
    const small = window.matchMedia("(max-width: 768px)");
    const viewport = window.visualViewport;
    const resize = () => {
      dialog.style.setProperty("--visible", (viewport?.height ?? innerHeight) + "px");
      dialog.style.setProperty("--offset", (viewport?.offsetTop ?? 0) + "px");
    };
    const present = () => {
      dialog.close();
      resize();
      if (small.matches) dialog.showModal();
      else dialog.show();
      if (!small.matches) inputRef.current?.focus({ preventScroll: true });
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      }
    };
    present();
    small.addEventListener("change", present);
    viewport?.addEventListener("resize", resize);
    viewport?.addEventListener("scroll", resize);
    window.addEventListener("keydown", escape);
    return () => {
      small.removeEventListener("change", present);
      viewport?.removeEventListener("resize", resize);
      viewport?.removeEventListener("scroll", resize);
      window.removeEventListener("keydown", escape);
    };
  }, [isOpen]);

  useEffect(() => {
    const list = feed.current;
    if (!isOpen || !list) return;
    // Start long answers at their first line.
    const last = list.lastElementChild as HTMLElement | null;
    list.scrollTop = active && last && messages.length > 2 ? Math.max(0, last.offsetTop - 84) : 0;
  }, [messages, active, isOpen, isTyping]);

  const handleSend = (textToSend?: string) => {
    const prompt = (textToSend || inputValue).trim();
    if (!prompt || isTyping) return;

    setActive(true);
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
        followUp: response.followUp,
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 450);
  };

  const handleResetChat = () => {
    feed.current?.focus();
    setActive(false);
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
                <strong key={pIdx} className="font-semibold">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            if (part.startsWith("_") && part.endsWith("_")) {
              return (
                <em key={pIdx} className="italic">
                  {part.slice(1, -1)}
                </em>
              );
            }
            const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/);
            if (linkMatch) {
              const [, label, url] = linkMatch;
              if (url.startsWith("/work/")) {
                return <Link key={pIdx} href={url} onClick={close}>{label}</Link>;
              }
              return (
                <a
                  key={pIdx}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2"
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
            <linearGradient id="chat-accent" x2=".7" y2="1">
              <stop stopColor="var(--color-violet-7)" />
              <stop offset="1" stopColor="var(--color-violet-9)" />
            </linearGradient>
            <radialGradient id="chat-light" cy=".45" r=".58">
              <stop offset=".57" stopColor="var(--color-white)" stopOpacity="0" />
              <stop offset="1" stopColor="var(--color-violet-12)" stopOpacity=".64" />
            </radialGradient>
          </defs>
          <defs><path id="chat-shape" d="M32 3C11 3 3 9 3 29S12 54 35 54L52 61V50Q61 45 61 29C61 9 53 3 32 3Z" /></defs>
          <use href="#chat-shape" fill="url(#chat-accent)" />
          <use href="#chat-shape" fill="url(#chat-light)" />
          <g className={styles.eyes} fill="var(--color-white)">
            <rect x="17" y="18" width="9" height="21" rx="4.5" />
            <rect x="38" y="18" width="9" height="21" rx="4.5" />
          </g>
        </svg>
      </button>

      <dialog ref={panel} className={styles.panel} aria-label="Adam Teja AI Assistant"
        data-testid="retro-ai-popover" onCancel={close} data-lenis-prevent>
        <header className={styles.bar}>
          {active && <button aria-label="Back to welcome" onClick={() => { setActive(false); feed.current?.focus(); }}><ArrowLeft /></button>}
          <span>Portfolio guide</span>
          {messages.length > 0 && <button disabled={isTyping} aria-label="Reset conversation" onClick={handleResetChat}><RotateCcw /></button>}
          <button aria-label="Close assistant" onClick={close}><X /></button>
        </header>

        <div ref={feed} className={`${styles.feed} min-h-0 overscroll-contain`}
          data-testid="chat-messages-container" role={active ? "log" : undefined} tabIndex={0}>
          {!active ? (
            <div className={styles.welcome}>
              <div className={styles.orb} aria-hidden="true" />
              <h2>{"Hi, I'm Adam's AI Assistant."}</h2>
              <p>How can I help you today?</p>
              <div className={styles.choices} data-testid="prompt-chips-container">
                {PRESET_PROMPT_CHIPS.map((chip, idx) => {
                  const Icon = icons[idx];
                  return (
                    <button key={chip} disabled={isTyping} data-testid={`prompt-chip-${idx}`}
                      onClick={() => { handleSend(chip); feed.current?.focus(); }}>
                      <Icon aria-hidden="true" />{chip}<ArrowUpRight aria-hidden="true" />
                    </button>
                  );
                })}
                {messages.length > 0 && <button onClick={() => { setActive(true); feed.current?.focus(); }}>Resume conversation</button>}
              </div>
            </div>
          ) : messages.map((msg, index) => (
            <div key={msg.id} className={msg.sender === "user" ? styles.user : styles.answer}>
              {msg.sender === "bot" && <span className={styles.orb} aria-hidden="true" />}
              <div>
                <div className={styles.message} data-testid={msg.sender === "user" ? "user-bubble" : "bot-bubble"}>
                  {msg.sender === "bot" ? renderFormattedText(msg.text) : <p>{msg.text}</p>}
                  {msg.sender === "bot" && messages[index - 1]?.text === PRESET_PROMPT_CHIPS[1] && (
                    <Link href="/about#skills" onClick={close}>View skills ↗</Link>
                  )}
                  {msg.whatsappButton && (
                    <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noopener noreferrer">
                      Continue on WhatsApp
                    </a>
                  )}
                </div>
                <small>{msg.timestamp}</small>
                {msg.followUp && index === messages.length - 1 && (
                  <button className={styles.follow} data-testid="follow-up"
                    onClick={() => { handleSend(msg.followUp); feed.current?.focus(); }}>
                    {msg.followUp}<ArrowUpRight aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          ))}
          {active && isTyping && <div className={styles.thinking} data-testid="three-dot-wave-indicator" role="status"><span className={styles.orb} aria-hidden="true" />Thinking…</div>}
        </div>

        <div className={styles.dock}>
          <form aria-busy={isTyping} onSubmit={e => { e.preventDefault(); handleSend(); }}>
            <input ref={inputRef} type="text" aria-label="Message Adam’s assistant" placeholder="Ask about Adam…"
              value={inputValue} onChange={e => setInputValue(e.target.value)} />
            <button type="submit" disabled={!inputValue.trim() || isTyping} aria-label="Send prompt"><Send /></button>
          </form>
          <p>Answers are based on this portfolio only.</p>
        </div>
      </dialog>
    </>
  );
}
