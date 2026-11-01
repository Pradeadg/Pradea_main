"use client";

import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { User, MapPin, Check, ArrowUpRight, Download } from "lucide-react";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section 
      id="about" 
      className="py-28 relative overflow-hidden bg-obsidian-950 text-slate-100"
    >
      {/* Ambient background glow accents */}
      <div className="absolute top-1/3 -left-40 w-96 h-96 bg-solar-500/10 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-[110px] pointer-events-none" />

      {/* Subtle grid background */}
      <div className="absolute inset-0 cyber-grid-bg radial-mask pointer-events-none opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* ─── LEFT COLUMN: Cutout Portrait Showcase (about.png) ─── */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              
              {/* Backing dark glass card with dual-tone lighting */}
              <div className="absolute inset-x-3 top-12 bottom-3 rounded-[2.5rem] bg-obsidian-900/80 border border-white/[0.08] backdrop-blur-xl shadow-2xl shadow-black/80 overflow-hidden pointer-events-none">
                <div className="absolute -top-10 -right-10 w-48 h-48 bg-solar-500/15 rounded-full blur-3xl" />
                <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-sky-500/15 rounded-full blur-3xl" />
              </div>
              
              {/* Portrait container */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="relative w-full aspect-[3/4] max-h-[580px] flex items-end justify-center">
                  <Image
                    src="/about.png"
                    alt="Adam Teja (Pradea) - Product & UI/UX Designer"
                    width={700}
                    height={950}
                    priority
                    className="relative z-10 w-auto h-full max-h-[580px] object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.6)] select-none"
                  />
                </div>

                {/* Floating identity pill at bottom */}
                <div className="relative z-20 -mt-8 px-6 py-3 rounded-2xl bg-obsidian-900/90 text-white backdrop-blur-md border border-white/[0.1] shadow-2xl flex items-center justify-between gap-6 w-[90%]">
                  <div>
                    <h4 className="font-display font-bold text-sm text-white tracking-wide">
                      {PERSONAL_INFO.name}
                    </h4>
                    <p className="text-[11px] font-mono text-solar-400">
                      @{PERSONAL_INFO.alias} • UI/UX Designer
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[10px] font-mono text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Available
                  </div>
                </div>

              </div>

            </div>
          </div>

          {/* ─── RIGHT COLUMN: Bio Narrative & Stats ─── */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-solar-500/10 border border-solar-500/20 text-solar-400 text-xs font-mono uppercase tracking-wider">
              <User className="w-3.5 h-3.5" />
              <span>About Me • Behind the Craft</span>
            </div>

            {/* Section Headline */}
            {/* Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com */}
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-[1.15]">
              Crafting High-Conversion Products with <br className="hidden sm:inline" />
              <span 
                className="text-gradient-split heading-glitch"
                data-text="Design Precision & AI"
              >
                Design Precision &amp; AI
              </span>
            </h2>

            {/* Story Paragraphs */}
            <div className="space-y-4 text-sm sm:text-base text-chrome-300 leading-relaxed font-normal">
              <p>
                Hello, I&apos;m <strong className="text-white font-semibold">Adam Teja</strong> (widely known as <strong className="text-white font-semibold">Pradea</strong>). Over the last <strong className="text-white font-semibold">6+ years</strong>, I have focused on transforming complex problem spaces into conversion-driven digital products, scalable design systems, and hyper-fluid user interfaces.
              </p>
              <p>
                Based in <strong className="text-white font-semibold">Bogor, Indonesia</strong>, my multidisciplinary background spans architecting end-to-end design tokens at <strong className="text-white">PT Shin Teknologi Indonesia</strong>, crafting micro-investment journeys for fintech, to publishing 150+ monthly digital assets for global creative marketplaces.
              </p>
              <p>
                I unite user empathy, data-driven heuristics, and modern AI toolsets (Figma, LLM workflows, and kinetic micro-interactions) to deliver products that feel natural to use and drive measurable business impact.
              </p>
            </div>

            {/* 4-Stat Bento Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {PERSONAL_INFO.stats.map((stat, i) => (
                <div 
                  key={i} 
                  className="p-4 rounded-2xl bg-obsidian-900/60 border border-white/[0.08] backdrop-blur-xl hover:border-solar-500/30 transition-all flex flex-col justify-between"
                >
                  <p className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-[11px] font-semibold text-chrome-400 mt-1 uppercase tracking-wider font-mono">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-solar-500 to-amber-600 text-white text-xs font-mono uppercase tracking-widest font-semibold transition-all duration-200 shadow-lg shadow-solar-500/20 hover:brightness-110 flex items-center gap-2"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="/CV 2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-chrome-300 hover:text-white border border-white/[0.08] text-xs font-mono uppercase tracking-widest font-semibold transition-all duration-200 flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-chrome-400" />
                <span>Resume / CV</span>
              </a>

              <div className="text-xs font-mono text-chrome-400 flex items-center gap-1.5 ml-auto">
                <MapPin className="w-3.5 h-3.5 text-solar-400" />
                <span>Bogor, West Java, ID</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
