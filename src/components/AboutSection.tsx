"use client";

import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { ArrowUpRight, Download, MapPin, User } from "lucide-react";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section 
      id="about" 
      className="py-24 sm:py-32 bg-[#141414] text-[#c2c2c2] relative border-b border-[#2d2d2d]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* ─── LEFT COLUMN: Clean Portrait in Minimalist #1c1c1c Framed Card with Subtle Border ─── */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="bg-[#1c1c1c] border border-[#2d2d2d] rounded-2xl p-4 sm:p-6 shadow-2xl">
                
                {/* Clean portrait frame */}
                <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-[#141414] border border-[#2d2d2d]/60 flex items-end justify-center">
                  <Image
                    src="/about.png"
                    alt="Adam Teja (Pradea) - Product & UI/UX Designer"
                    width={700}
                    height={950}
                    priority
                    className="w-auto h-full max-h-[520px] object-contain select-none"
                  />
                </div>

                {/* Minimalist identity strip */}
                <div className="mt-5 pt-4 border-t border-[#2d2d2d] flex items-center justify-between">
                  <div>
                    <h4 className="font-display font-medium text-base text-[#dedede]">
                      {PERSONAL_INFO.name}
                    </h4>
                    <p className="text-xs font-mono text-[#8a8a8a] mt-0.5">
                      @{PERSONAL_INFO.alias} • {PERSONAL_INFO.role}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#141414] border border-[#2d2d2d] text-xs font-mono text-[#16ca52]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16ca52] animate-pulse" />
                    <span>Available</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* ─── RIGHT COLUMN: Editorial Narrative, Statement & Stats ─── */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Top Eyebrow */}
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#8a8a8a]">
              <User className="w-3.5 h-3.5 text-[#8a8a8a]" />
              <span>About Me / Behind the Craft</span>
            </div>

            {/* Section Headline */}
            {/* Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com */}
            <h2 className="font-display font-medium text-3xl sm:text-4xl lg:text-5xl text-[#dedede] tracking-tight leading-[1.15]">
              Crafting High-Conversion Products with Design Precision &amp; AI
            </h2>

            {/* Large Editorial Intro Statement */}
            <p className="text-xl sm:text-2xl text-[#dedede] font-normal leading-relaxed">
              Hello, I&apos;m <strong className="font-medium text-white">Adam Teja</strong> (widely known as <strong className="font-medium text-white">Pradea</strong>). Over the last <strong className="font-medium text-white">6+ years</strong>, I have focused on transforming complex problem spaces into conversion-driven digital products, scalable design systems, and hyper-fluid user interfaces.
            </p>

            {/* Narrative Story Paragraphs */}
            <div className="space-y-4 text-sm sm:text-base text-[#8a8a8a] leading-relaxed font-normal">
              <p>
                Based in <strong className="text-[#dedede] font-medium">Bogor, Indonesia</strong>, my multidisciplinary background spans architecting end-to-end design tokens at <strong className="text-[#dedede] font-medium">PT Shin Teknologi Indonesia</strong>, crafting micro-investment journeys for fintech, to publishing 150+ monthly digital assets for global creative marketplaces.
              </p>
              <p>
                I unite user empathy, data-driven heuristics, and modern AI toolsets (Figma, LLM workflows, and kinetic micro-interactions) to deliver products that feel natural to use and drive measurable business impact.
              </p>
            </div>

            {/* 4-Stat Bento Grid with Hairline Borders */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {PERSONAL_INFO.stats.map((stat, i) => (
                <div 
                  key={i} 
                  className="p-4 rounded-xl bg-[#1c1c1c] border border-[#2d2d2d] flex flex-col justify-between"
                >
                  <p className="font-mono font-medium text-2xl sm:text-3xl text-[#dedede] tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#8a8a8a] mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Action Buttons & Meta */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="px-6 py-2.5 rounded-full bg-[#dedede] text-[#141414] hover:bg-white text-xs font-mono uppercase tracking-wider font-medium transition-colors duration-200 flex items-center gap-2"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="/CV 2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-full bg-transparent hover:bg-[#1c1c1c] text-[#dedede] border border-[#2d2d2d] hover:border-[#393939] text-xs font-mono uppercase tracking-wider font-medium transition-colors duration-200 flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-[#8a8a8a]" />
                <span>Resume / CV</span>
              </a>

              <div className="text-xs font-mono text-[#8a8a8a] flex items-center gap-1.5 sm:ml-auto">
                <MapPin className="w-3.5 h-3.5 text-[#8a8a8a]" />
                <span>Bogor, West Java, ID</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
