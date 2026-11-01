"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["work", "about", "experience", "contact"];
      const scrollPos = window.scrollY + 200;

      if (window.scrollY < 120) {
        setActiveSection("");
        return;
      }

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

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 640) {
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const navLinks = [
    { name: "Work", href: "#work" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 pointer-events-none p-4 sm:p-6"
      style={{
        paddingRight: "var(--scrollbar-width, 0px)",
      }}
    >
      {/* ─── DESKTOP / TABLET: Centered Floating Pill ─── */}
      <div className="hidden sm:flex pointer-events-auto mx-auto w-full max-w-3xl h-14 items-center justify-between px-6 bg-[#1c1c1c]/75 backdrop-blur-md border border-[#2d2d2d] rounded-full shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] transition-all duration-300">
        {/* Brand Mark: Clean 'Adam Teja' minimalist wordmark */}
        <a
          href="#"
          className="font-sans font-medium text-sm tracking-tight text-[#dedede] hover:text-white transition-colors select-none"
          aria-label="Adam Teja Home"
        >
          Adam Teja
        </a>

        {/* Nav Links: Work, About, Experience, Contact */}
        <nav className="flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`text-xs uppercase tracking-[0.14em] font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[#dedede]"
                    : "text-[#8a8a8a] hover:text-[#dedede]"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Status Badge: Live pulse dot + 'Available' indicator */}
        <a
          href="#contact"
          className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414]/80 border border-[#2d2d2d] text-xs font-mono text-[#c2c2c2] hover:border-[#393939] transition-colors"
          title="Available for projects"
        >
          <span className="w-2 h-2 rounded-full bg-[#16ca52] animate-pulse" />
          <span className="text-[11px] uppercase tracking-wider font-medium">Available</span>
        </a>
      </div>

      {/* ─── MOBILE: Responsive Compact Bar (<640px) ─── */}
      <div className="sm:hidden pointer-events-auto relative w-full">
        <div className="h-14 px-4 flex items-center justify-between bg-[#1c1c1c]/75 backdrop-blur-md border border-[#2d2d2d] rounded-full shadow-lg">
          {/* Brand Mark */}
          <a
            href="#"
            className="font-sans font-medium text-sm tracking-tight text-[#dedede] hover:text-white transition-colors"
            aria-label="Adam Teja Home"
          >
            Adam Teja
          </a>

          <div className="flex items-center gap-2">
            {/* Live pulse dot + Available indicator on mobile */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#141414]/80 border border-[#2d2d2d] text-[10px] font-mono text-[#c2c2c2]">
              <span className="w-2 h-2 rounded-full bg-[#16ca52] animate-pulse" />
              <span className="uppercase tracking-wider">Available</span>
            </div>

            {/* Minimal drawer toggle with guaranteed 44x44px touch target */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="w-11 h-11 flex items-center justify-center rounded-full text-[#c2c2c2] hover:text-white hover:bg-[#242424] transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="mt-2 p-3 bg-[#1c1c1c]/95 backdrop-blur-xl border border-[#2d2d2d] rounded-2xl shadow-2xl flex flex-col gap-1 animate-in fade-in slide-in-from-top-2 duration-200">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`min-h-[44px] px-4 flex items-center text-xs uppercase tracking-[0.14em] font-medium rounded-xl transition-colors ${
                    isActive
                      ? "bg-[#242424] text-[#dedede]"
                      : "text-[#8a8a8a] hover:text-[#dedede] hover:bg-[#242424]/60"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}
