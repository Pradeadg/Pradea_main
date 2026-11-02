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
    <footer className="py-12 bg-surface-canvas border-t border-border-subtle relative overflow-hidden text-text-muted text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-border-subtle">
          
          {/* Logo & Identity: PRADEA with Clean Editorial Typography */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-center sm:text-left">
            <a href="#" className="group inline-flex items-center justify-center sm:justify-start" aria-label="PRADEA Home">
              <span className="font-display font-medium text-[26px] tracking-[0.12em] text-text-primary leading-none transition-colors">
                PRADEA
              </span>
            </a>
            <span className="hidden sm:inline text-border-subtle">•</span>
            <p className="text-[11px] text-text-muted font-mono">
              Product &amp; UI/UX Designer • Bogor, Indonesia
            </p>
          </div>

          {/* Quick Nav Anchors */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono">
            <a href="#about" className="text-text-muted hover:text-text-primary transition-colors">About</a>
            <a href="#work" className="text-text-muted hover:text-text-primary transition-colors">Work</a>
            <a href="#skills" className="text-text-muted hover:text-text-primary transition-colors">Skills</a>
            <a href="#experience" className="text-text-muted hover:text-text-primary transition-colors">Experience</a>
            <a href="#contact" className="text-text-muted hover:text-text-primary transition-colors">Contact</a>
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
            aria-label="Back to Top"
            className="group flex items-center gap-2 px-3 py-2 rounded-xl bg-surface-card hover:bg-surface-hover text-text-muted hover:text-text-primary border border-border-subtle transition-colors font-mono text-xs"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-text-muted group-hover:text-text-primary transition-colors" />
          </button>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[11px] text-text-muted font-mono">
          <p className="hover:text-text-primary transition-colors">
            © {new Date().getFullYear()} {PERSONAL_INFO.fullName}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 justify-center hover:text-text-primary transition-colors">
            <span>Crafted with Next.js, Kinetic Ghosting &amp; Dual-Tone Amber Aesthetics</span>
          </p>

        </div>

      </div>
    </footer>
  );
}
