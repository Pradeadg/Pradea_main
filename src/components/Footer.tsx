"use client";

import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { ArrowUp, MapPin } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-14 sm:py-16 bg-[#141414] border-t border-[#2d2d2d] relative text-[#8a8a8a] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Upper Footer Row: Brand, Nav Anchors, Back to Top */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 pb-10 border-b border-[#2d2d2d]">
          
          {/* Identity & Status Beacon */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-center sm:text-left">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="group inline-flex items-center justify-center sm:justify-start"
              aria-label="Back to Top / Home"
            >
              <span className="font-display font-medium text-2xl tracking-[0.12em] text-[#dedede] group-hover:text-[#ffdd1a] transition-colors leading-none">
                PRADEA
              </span>
            </a>

            <span className="hidden sm:inline text-[#2d2d2d]">•</span>

            {/* #16ca52 Status Beacon */}
            <div className="inline-flex items-center justify-center gap-2 px-3 py-1 rounded-full bg-[#1c1c1c] border border-[#2d2d2d] text-xs font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16ca52] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#16ca52]" />
              </span>
              <span className="text-[#16ca52]">Available for Q1/Q2 Projects</span>
            </div>
          </div>

          {/* Quick Nav Anchors */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono">
            <a href="#work" className="text-[#8a8a8a] hover:text-[#dedede] focus-visible:text-[#ffdd1a] transition-colors">
              Work
            </a>
            <a href="#about" className="text-[#8a8a8a] hover:text-[#dedede] focus-visible:text-[#ffdd1a] transition-colors">
              About
            </a>
            <a href="#skills" className="text-[#8a8a8a] hover:text-[#dedede] focus-visible:text-[#ffdd1a] transition-colors">
              Skills
            </a>
            <a href="#experience" className="text-[#8a8a8a] hover:text-[#dedede] focus-visible:text-[#ffdd1a] transition-colors">
              Experience
            </a>
            <a href="#contact" className="text-[#8a8a8a] hover:text-[#dedede] focus-visible:text-[#ffdd1a] transition-colors">
              Contact
            </a>
          </nav>

          {/* Back to Top Smooth Scroll Trigger */}
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1c1c1c] hover:bg-[#242424] text-[#dedede] hover:text-[#ffdd1a] border border-[#2d2d2d] transition-all font-mono text-xs focus:outline-none focus:ring-1 focus:ring-[#ffdd1a] cursor-pointer"
            aria-label="Back to Top of Page"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#ffdd1a]" />
          </button>

        </div>

        {/* Lower Footer Row: Editorial Metadata, Location Stamp & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[11px] font-mono text-[#8a8a8a]">
          
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3">
            <p>
              © {currentYear} {PERSONAL_INFO.fullName}. All rights reserved.
            </p>
            <span className="hidden sm:inline text-[#2d2d2d]">•</span>
            <p className="flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#ffdd1a]" />
              <span>{PERSONAL_INFO.location} (GMT+7)</span>
            </p>
          </div>

          <p className="text-[#8a8a8a]">
            Editorial Portfolio System • Crafted with Next.js &amp; Minimalist Tokens
          </p>

        </div>

      </div>
    </footer>
  );
}
