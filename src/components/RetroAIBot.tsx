"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageSquare } from "lucide-react";
import AIChatModal from "./ai-bot/AIChatModal";

/* ==========================================================================
   AI CHATBOT MASCOT & INTERACTIVE ASSISTANT (90% TRANSLUCENT WATER RIPPLE ORB)
   Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com
   ========================================================================== */

export default function RetroAIBot() {
  const [isHovered, setIsHovered] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const botRef = useRef<HTMLDivElement>(null);
  const leftEyeRef = useRef<HTMLDivElement>(null);
  const rightEyeRef = useRef<HTMLDivElement>(null);

  // High-performance direct RAF smooth cursor tracking (Zero React re-renders & Zero layout thrashing)
  const targetOffset = useRef({ x: 0, y: 0 });
  const currentOffset = useRef({ x: 0, y: 0 });
  const botCenterCache = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    // Update bot center coordinates on scroll, resize, or viewport changes
    const updateBotCenter = () => {
      if (!botRef.current) return;
      const rect = botRef.current.getBoundingClientRect();
      botCenterCache.current = {
        x: rect.left + rect.width * 0.5,
        y: rect.top + rect.height * 0.5,
      };
    };

    updateBotCenter();
    window.addEventListener("resize", updateBotCenter, { passive: true });
    window.addEventListener("scroll", updateBotCenter, { passive: true });

    const handleMouseMove = (e: MouseEvent) => {
      if (!botCenterCache.current) {
        updateBotCenter();
        if (!botCenterCache.current) return;
      }

      const dx = e.clientX - botCenterCache.current.x;
      const dy = e.clientY - botCenterCache.current.y;
      const angle = Math.atan2(dy, dx);
      const distance = Math.min(Math.hypot(dx, dy), 400);
      const intensity = Math.min(distance / 200, 1);

      // Max eye travel distance in pixels inside the orb
      const maxOffsetX = 5.0;
      const maxOffsetY = 3.8;

      targetOffset.current = {
        x: Math.cos(angle) * maxOffsetX * intensity,
        y: Math.sin(angle) * maxOffsetY * intensity,
      };
    };

    let animFrameId: number;
    const animateEyes = () => {
      // Smooth linear interpolation (lerp)
      currentOffset.current.x += (targetOffset.current.x - currentOffset.current.x) * 0.18;
      currentOffset.current.y += (targetOffset.current.y - currentOffset.current.y) * 0.18;

      const eyeTransform = `translate3d(calc(-50% + ${currentOffset.current.x.toFixed(2)}px), calc(-50% + ${currentOffset.current.y.toFixed(2)}px), 0)`;

      if (leftEyeRef.current) {
        leftEyeRef.current.style.transform = eyeTransform;
      }
      if (rightEyeRef.current) {
        rightEyeRef.current.style.transform = eyeTransform;
      }

      animFrameId = requestAnimationFrame(animateEyes);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    animFrameId = requestAnimationFrame(animateEyes);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", updateBotCenter);
      window.removeEventListener("scroll", updateBotCenter);
      cancelAnimationFrame(animFrameId);
    };
  }, []);

  const toggleChat = () => {
    setIsChatOpen((prev) => !prev);
    setShowBubble(false);
  };

  return (
    <>
      {/* ─── Interactive AI Chatbot Dialog Modal ─── */}
      <AIChatModal isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />

      {/* ─── Stationary Mascot Bot Trigger (Diam di tempat, tidak bergerak naik-turun) ─── */}
      <div
        ref={botRef}
        onMouseEnter={() => {
          setIsHovered(true);
          if (!isChatOpen) setShowBubble(true);
        }}
        onMouseLeave={() => {
          setIsHovered(false);
          setShowBubble(false);
        }}
        onClick={toggleChat}
        className="fixed bottom-6 right-6 z-50 select-none cursor-pointer group transition-transform duration-300 hover:scale-105 active:scale-95"
        aria-label="AI Chatbot Assistant - Klik untuk bertanya tentang portofolio Adam Teja"
        title="Klik untuk membuka chat AI Portofolio Adam Teja"
      >
        {/* ─── Speech Bubble Tooltip (Only visible when chat is closed) ─── */}
        {!isChatOpen && (
          <div
            className={`absolute bottom-[115%] right-0 mb-3 w-52 p-3 rounded-2xl bg-obsidian-950/95 text-white border border-white/20 shadow-[0_12px_30px_rgba(0,0,0,0.85)] backdrop-blur-xl transition-all duration-300 pointer-events-none ${
              showBubble || isHovered
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-2 scale-95"
            }`}
          >
            <div className="flex items-start gap-2.5">
              <div className="p-1.5 rounded-lg bg-white/10 text-white shrink-0 mt-0.5 border border-white/20">
                <MessageSquare className="w-3.5 h-3.5" />
              </div>
              <div className="space-y-0.5">
                <p className="text-[11px] font-bold text-white tracking-wide">
                  Tanya AI Portofolio
                </p>
                <p className="text-[10px] text-chrome-300 leading-snug">
                  Klik untuk chat seputar proyek &amp; keahlian Adam Teja!
                </p>
              </div>
            </div>

            {/* Bubble tail */}
            <div className="absolute -bottom-1.5 right-7 w-3 h-3 bg-obsidian-950 border-r border-b border-white/20 rotate-45" />
          </div>
        )}

        {/* ─── 95% TRANSLUCENT WHITE WATER RIPPLE ORB (STATIONARY) ─── */}
        <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] flex items-center justify-center">
          
          {/* Expanding Water Ripple Wave 1 (Riak Gelombang Air Luar) */}
          <div 
            className="absolute -inset-1 rounded-full bg-white/[0.04] ai-water-wave-1 pointer-events-none -z-10 shadow-[0_0_8px_rgba(255,255,255,0.08)]"
          />

          {/* Expanding Water Ripple Wave 2 (Riak Gelombang Air Lanjutan) */}
          <div 
            className="absolute -inset-0.5 rounded-full bg-white/[0.03] ai-water-wave-2 pointer-events-none -z-10 shadow-[0_0_6px_rgba(255,255,255,0.06)]"
          />

          {/* 95% Translucent White Orb Body (5% Opacity White / 95% Transparan Tanpa Border) */}
          <div className="relative w-full h-full ai-water-body bg-white/[0.05] backdrop-blur-[2px] shadow-[0_0_10px_rgba(255,255,255,0.08),inset_0_0_8px_rgba(255,255,255,0.08)] flex items-center justify-center overflow-visible">
            
            {/* ─── Animated Interactive White Glowing Eyes ─── */}
            {/* Left Eye */}
            <div
              ref={leftEyeRef}
              className="absolute pointer-events-none flex items-center justify-center z-20 will-change-transform"
              style={{
                left: "34%",
                top: "50%",
                transform: "translate3d(-50%, -50%, 0)",
              }}
            >
              {isHovered ? (
                /* Smiling White Eye (Arch Shape ^) */
                <svg
                  className="w-3.5 h-3 text-white fill-none animate-pulse drop-shadow-[0_0_6px_rgba(255,255,255,0.95)]"
                  viewBox="0 0 20 14"
                >
                  <path
                    d="M 2 11 Q 10 2 18 11"
                    stroke="currentColor"
                    strokeWidth="3.4"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                /* Pure White Glowing Pill Eye with Natural Snappy Blink */
                <div
                  className="w-[8.5px] sm:w-[9.5px] h-[13px] sm:h-[14.5px] rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,1),0_0_12px_rgba(255,255,255,0.6)] bot-eye-blinking"
                />
              )}
            </div>

            {/* Right Eye */}
            <div
              ref={rightEyeRef}
              className="absolute pointer-events-none flex items-center justify-center z-20 will-change-transform"
              style={{
                left: "66%",
                top: "50%",
                transform: "translate3d(-50%, -50%, 0)",
              }}
            >
              {isHovered ? (
                /* Smiling White Eye (Arch Shape ^) */
                <svg
                  className="w-3.5 h-3 text-white fill-none animate-pulse drop-shadow-[0_0_6px_rgba(255,255,255,0.95)]"
                  viewBox="0 0 20 14"
                >
                  <path
                    d="M 2 11 Q 10 2 18 11"
                    stroke="currentColor"
                    strokeWidth="3.4"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                /* Pure White Glowing Pill Eye with Natural Snappy Blink */
                <div
                  className="w-[8.5px] sm:w-[9.5px] h-[13px] sm:h-[14.5px] rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,1),0_0_12px_rgba(255,255,255,0.6)] bot-eye-blinking"
                />
              )}
            </div>

          </div>

        </div>
      </div>
    </>
  );
}
