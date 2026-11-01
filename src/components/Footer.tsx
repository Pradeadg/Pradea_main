"use client";

import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 bg-obsidian-950 border-t border-white/[0.08] relative overflow-hidden text-chrome-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/[0.06]">
          
          {/* Logo & Identity: PRADEA with Nav-Style Glitch */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-center sm:text-left">
            <a href="#" className="group inline-flex items-center justify-center sm:justify-start" aria-label="PRADEA Home">
              <span
                className="nav-glitch font-display text-[26px] tracking-[0.12em] text-white leading-none"
                data-text="PRADEA"
              >
                <span className="nav-glitch-text">PRADEA</span>
              </span>
            </a>
            <span className="hidden sm:inline text-white/20">•</span>
            <p className="text-[11px] text-chrome-500 font-mono">
              Product &amp; UI/UX Designer • Bogor, Indonesia
            </p>
          </div>

          {/* Quick Nav Anchors (Updated with About and removed Design System) */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#work" className="hover:text-white transition-colors">Work</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          {/* Scroll to top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-chrome-300 hover:text-white border border-white/[0.06] transition-colors font-mono text-xs"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-solar-400" />
          </button>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[11px] text-chrome-500 font-mono">
          <p>
            © {new Date().getFullYear()} {PERSONAL_INFO.fullName}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 justify-center">
            <span>Crafted with Next.js, Kinetic Ghosting &amp; Dual-Tone Amber Aesthetics</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
