"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ["about", "work", "skills", "experience", "philosophy", "contact"];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Work", href: "#work" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Philosophy", href: "#philosophy" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-obsidian-950/85 backdrop-blur-xl border-b border-white/[0.06] py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Desktop Layout: links left — PRADEA center — status right */}
        <div className="hidden md:grid grid-cols-3 items-center">

          {/* Left: Nav Links */}
          <nav className="flex items-center gap-6">
            {navLinks.slice(0, 3).map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-[11px] uppercase tracking-[0.18em] font-medium transition-colors duration-200 ${
                  activeSection === link.href.substring(1)
                    ? "text-white"
                    : "text-chrome-400 hover:text-white"
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Center: Brand Name */}
          <a href="#" className="flex justify-center group" aria-label="PRADEA Home">
            <span
              className="nav-glitch font-display text-[28px] tracking-[0.12em] text-white leading-none"
              data-text="PRADEA"
            >
              <span className="nav-glitch-text">PRADEA</span>
            </span>
          </a>

          {/* Right: More Links */}
          <nav className="flex items-center justify-end gap-6">
            {navLinks.slice(3).map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-[11px] uppercase tracking-[0.18em] font-medium transition-colors duration-200 ${
                  activeSection === link.href.substring(1)
                    ? "text-white"
                    : "text-chrome-400 hover:text-white"
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

        </div>

        {/* Mobile Layout */}
        <div className="md:hidden flex items-center justify-between">
          <a href="#" className="flex items-center group" aria-label="PRADEA Home">
            <span
              className="nav-glitch font-display text-[24px] tracking-[0.12em] text-white leading-none"
              data-text="PRADEA"
            >
              <span className="nav-glitch-text">PRADEA</span>
            </span>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-chrome-300 hover:text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-4 px-5 pt-3 pb-6 bg-obsidian-950/95 backdrop-blur-2xl border-b border-white/[0.06] space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 text-[12px] uppercase tracking-[0.15em] text-chrome-300 hover:text-white font-medium transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
