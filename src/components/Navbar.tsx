"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteConfig";
import {
  type NavbarProps,
  type NavbarScrollState,
  calculateNavbarScrollState,
  getNavbarTranslateY,
  handleDrawerKeyDown,
} from "@/utils/navbarScroll";

export {
  type NavbarProps,
  type NavbarScrollState,
  calculateNavbarScrollState,
  getNavbarTranslateY,
  handleDrawerKeyDown,
};

export default function Navbar({ className = "" }: NavbarProps) {
  const [scrollState, setScrollState] = useState<NavbarScrollState>({
    scrollY: 0,
    lastScrollY: 0,
    isHidden: false,
    isScrolled: false,
  });
  const [activeSection, setActiveSection] = useState("");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const lastScrollYRef = useRef(0);
  const drawerRef = useRef<HTMLDivElement>(null);
  const triggerMobileRef = useRef<HTMLButtonElement>(null);
  const triggerTabletRef = useRef<HTMLButtonElement>(null);
  const lastActiveTriggerRef = useRef<HTMLButtonElement | null>(null);

  // ─── Passive scroll listener tracking scroll direction & active section (scrollY >= 50 threshold) ───
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const lastScrollY = lastScrollYRef.current;

      // Below 50px offset: transparent; past 50px offset: backdrop-blur-md + rgba(28, 28, 28, 0.72) + #2d2d2d border (scrollY >= 50)
      const nextState = calculateNavbarScrollState(currentScrollY, lastScrollY, 50);
      lastScrollYRef.current = currentScrollY;
      setScrollState(nextState);

      // Active section tracking
      const sectionIds = SITE_CONFIG.navItems.map((item) =>
        item.href.replace(/^#/, "")
      );
      const scrollPos = currentScrollY + 200;

      if (currentScrollY < 120) {
        setActiveSection("");
        return;
      }

      for (const section of sectionIds) {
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

  // ─── Window resize listener: close drawer when crossing into desktop breakpoint ───
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsDrawerOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ─── Focus trapping and Escape key dismissal for editorial drawer ───
  useEffect(() => {
    if (!isDrawerOpen) return;

    const drawer = drawerRef.current;
    if (!drawer) return;

    const focusableElements = Array.from(
      drawer.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    firstElement?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsDrawerOpen(false);
        lastActiveTriggerRef.current?.focus();
        triggerMobileRef.current?.focus();
        triggerTabletRef.current?.focus();
        return;
      }

      if (e.key === "Tab") {
        if (focusableElements.length === 0) {
          e.preventDefault();
          return;
        }

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement?.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement?.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isDrawerOpen]);

  // ─── Smooth scroll handler without layout jump ───
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      setIsDrawerOpen(false);

      if (href === "#" || href === "#top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        window.history.pushState(null, "", window.location.pathname);
        return;
      }

      const targetId = href.replace(/^#/, "");
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const navClearance = 80;
        const targetPos = targetElement.getBoundingClientRect().top + window.scrollY;
        const offsetPos = Math.max(0, targetPos - navClearance);

        window.scrollTo({
          top: offsetPos,
          behavior: "smooth",
        });
        window.history.pushState(null, "", href);
      }
    },
    []
  );

  const toggleDrawer = (triggerElement?: HTMLButtonElement | null) => {
    if (!isDrawerOpen && triggerElement) {
      lastActiveTriggerRef.current = triggerElement;
    }
    setIsDrawerOpen((prev) => !prev);
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
    lastActiveTriggerRef.current?.focus();
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 pointer-events-none p-4 sm:p-6 transition-all duration-300 ease-in-out ${
        scrollState.isHidden ? "-translate-y-full" : "translate-y-0"
      } ${
        scrollState.isScrolled
          ? "bg-[#141414]/75 backdrop-blur-md border-b border-[#2d2d2d]"
          : "bg-transparent border-b border-transparent border-b-transparent"
      } ${className}`}
      style={{
        transform: `translateY(${getNavbarTranslateY(scrollState.isHidden)})`,
        paddingRight: "var(--scrollbar-width, 0px)",
        marginRight: "var(--scrollbar-width, 0px)",
      }}
      data-scrollbar-compensation="true"
    >
      {/* ─── DESKTOP: Centered Floating Navigation Pill Dock (>= 1024px) ─── */}
      <div
        className={`hidden lg:flex pointer-events-auto mx-auto w-full max-w-5xl h-14 items-center justify-between px-6 rounded-full transition-all duration-300 ${
          scrollState.isScrolled
            ? "backdrop-blur-md bg-[rgba(28,28,28,0.72)] bg-[#1c1c1c]/75 border border-[#2d2d2d] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]"
            : "bg-transparent border border-transparent shadow-none"
        }`}
        data-viewport="desktop"
      >
        {/* Monogram: "AT / PRADEA" */}
        <a
          href="#"
          onClick={(e) => handleNavClick(e, "#")}
          className="min-w-[48px] min-h-[48px] flex items-center justify-center font-sans font-semibold text-sm tracking-wider text-[#dedede] hover:text-white transition-colors select-none"
          aria-label={`${SITE_CONFIG.siteName} Home`}
        >
          {SITE_CONFIG.monogram}
        </a>

        {/* Jump Navigation Links */}
        <nav className="flex items-center gap-2 lg:gap-3" aria-label="Desktop Navigation">
          {SITE_CONFIG.navItems.map((item) => {
            const sectionId = item.href.replace(/^#/, "");
            const isActive = activeSection === sectionId;
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`min-w-[48px] min-h-[48px] px-3 flex items-center justify-center text-xs uppercase tracking-[0.14em] font-medium rounded-full transition-colors duration-200 ${
                  isActive
                    ? "text-[#dedede] font-semibold bg-[#242424]/80"
                    : "text-[#8a8a8a] hover:text-[#dedede] hover:bg-[#242424]/40"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {item.name}
              </a>
            );
          })}
        </nav>

        {/* Availability Pill Badge */}
        <a
          href="#contact"
          onClick={(e) => handleNavClick(e, "#contact")}
          className="min-h-[48px] min-w-[48px] flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141414]/90 border border-[#2d2d2d] hover:border-[#393939] transition-all group"
          title={SITE_CONFIG.availability.badgeText}
          aria-label={SITE_CONFIG.availability.badgeText}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16ca52] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#16ca52]" />
          </span>
          <span className="text-[11px] uppercase tracking-wider font-mono font-medium text-[#c2c2c2] group-hover:text-[#dedede] transition-colors whitespace-nowrap">
            {SITE_CONFIG.availability.badgeText}
          </span>
        </a>
      </div>

      {/* ─── TABLET: Compact Editorial Navigation Bar (640px to 1023px) ─── */}
      <div
        className={`hidden sm:flex lg:hidden pointer-events-auto mx-auto w-full max-w-2xl h-14 items-center justify-between px-5 rounded-full transition-all duration-300 ${
          scrollState.isScrolled
            ? "backdrop-blur-md bg-[rgba(28,28,28,0.72)] bg-[#1c1c1c]/80 border border-[#2d2d2d] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]"
            : "backdrop-blur-md bg-[#1c1c1c]/80 border border-[#2d2d2d] shadow-md"
        }`}
        data-viewport="tablet"
      >
        {/* Monogram */}
        <a
          href="#"
          onClick={(e) => handleNavClick(e, "#")}
          className="min-w-[48px] min-h-[48px] flex items-center justify-center font-sans font-semibold text-sm tracking-wider text-[#dedede] hover:text-white transition-colors select-none"
          aria-label={`${SITE_CONFIG.siteName} Home`}
        >
          {SITE_CONFIG.monogram}
        </a>

        <div className="flex items-center gap-3">
          {/* Availability Pill */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="min-h-[48px] min-w-[48px] flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414]/90 border border-[#2d2d2d] text-xs font-mono text-[#c2c2c2] hover:border-[#393939] transition-colors"
            title={SITE_CONFIG.availability.badgeText}
            aria-label={SITE_CONFIG.availability.badgeText}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16ca52] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#16ca52]" />
            </span>
            <span className="text-[11px] uppercase tracking-wider font-medium text-[#dedede]">
              {SITE_CONFIG.availability.badgeText}
            </span>
          </a>

          {/* Accessible Drawer Trigger */}
          <button
            ref={triggerTabletRef}
            type="button"
            onClick={() => toggleDrawer(triggerTabletRef.current)}
            className="min-w-[48px] min-h-[48px] w-12 h-12 flex items-center justify-center rounded-full text-[#c2c2c2] hover:text-white hover:bg-[#242424] transition-colors focus:outline-none focus:ring-1 focus:ring-[#ffdd1a]"
            aria-label="Toggle navigation menu"
            aria-expanded={isDrawerOpen}
            aria-controls="navigation-drawer"
          >
            {isDrawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* ─── MOBILE: Responsive Compact Bar (< 640px) ─── */}
      <div
        className="flex sm:hidden pointer-events-auto relative w-full"
        data-viewport="mobile"
      >
        <div className="w-full h-14 px-4 flex items-center justify-between bg-[#1c1c1c]/90 backdrop-blur-md border border-[#2d2d2d] rounded-full shadow-lg">
          {/* Monogram */}
          <a
            href="#"
            onClick={(e) => handleNavClick(e, "#")}
            className="min-w-[48px] min-h-[48px] flex items-center justify-center font-sans font-semibold text-sm tracking-wider text-[#dedede] hover:text-white transition-colors select-none"
            aria-label={`${SITE_CONFIG.siteName} Home`}
          >
            {SITE_CONFIG.monogram}
          </a>

          <div className="flex items-center gap-2">
            {/* Availability status badge */}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="min-h-[48px] min-w-[48px] flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#141414]/90 border border-[#2d2d2d] text-[10px] font-mono text-[#c2c2c2]"
              title={SITE_CONFIG.availability.badgeText}
              aria-label={SITE_CONFIG.availability.badgeText}
            >
              <span className="w-2 h-2 rounded-full bg-[#16ca52] animate-pulse" />
              <span className="uppercase tracking-wider">Available</span>
            </a>

            {/* Accessible Hamburger Trigger: Minimum 48px by 48px touch target */}
            <button
              ref={triggerMobileRef}
              type="button"
              onClick={() => toggleDrawer(triggerMobileRef.current)}
              className="min-w-[48px] min-h-[48px] w-12 h-12 flex items-center justify-center rounded-full text-[#c2c2c2] hover:text-white hover:bg-[#242424] transition-colors focus:outline-none focus:ring-1 focus:ring-[#ffdd1a]"
              aria-label="Toggle navigation menu"
              aria-expanded={isDrawerOpen}
              aria-controls="navigation-drawer"
            >
              {isDrawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ─── EDITORIAL NAVIGATION DRAWER (Mobile & Tablet) ─── */}
      {isDrawerOpen && (
        <>
          {/* Backdrop Tap Target */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 pointer-events-auto transition-opacity"
            onClick={() => setIsDrawerOpen(false)}
            aria-hidden="true"
            data-testid="drawer-backdrop"
          />

          {/* Drawer Container Panel */}
          <div
            ref={drawerRef}
            id="navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation Menu"
            className="fixed top-20 sm:top-24 left-4 right-4 sm:left-auto sm:right-6 sm:w-80 z-50 pointer-events-auto p-4 bg-[#1c1c1c]/95 backdrop-blur-xl border border-[#2d2d2d] rounded-2xl shadow-2xl flex flex-col gap-2 transition-all duration-300 animate-in fade-in slide-in-from-top-3"
            data-testid="navigation-drawer"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#2d2d2d] px-2">
              <span className="text-xs uppercase tracking-[0.2em] font-mono text-[#8a8a8a]">
                Navigation / Menu
              </span>
              <button
                type="button"
                onClick={closeDrawer}
                className="min-w-[48px] min-h-[48px] w-12 h-12 flex items-center justify-center rounded-lg text-[#8a8a8a] hover:text-[#dedede] hover:bg-[#242424] transition-colors focus:outline-none focus:ring-1 focus:ring-[#ffdd1a]"
                aria-label="Close navigation drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-1 py-1" aria-label="Mobile and Tablet Links">
              {SITE_CONFIG.navItems.map((item, index) => {
                const sectionId = item.href.replace(/^#/, "");
                const isActive = activeSection === sectionId;
                const indexFormatted = String(index + 1).padStart(2, "0");
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`min-h-[48px] min-w-[48px] px-4 flex items-center justify-between text-xs uppercase tracking-[0.14em] font-medium rounded-xl transition-all ${
                      isActive
                        ? "bg-[#242424] text-[#dedede] font-semibold border-l-2 border-[#ffdd1a]"
                        : "text-[#8a8a8a] hover:text-[#dedede] hover:bg-[#242424]/60"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <span>{item.name}</span>
                    <span className="font-mono text-[10px] text-[#707070]">
                      {indexFormatted}
                    </span>
                  </a>
                );
              })}
            </nav>

            {/* Drawer Footer Status */}
            <div className="pt-3 border-t border-[#2d2d2d] px-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#16ca52] animate-pulse" />
                <span className="text-[11px] font-mono text-[#8a8a8a]">
                  {SITE_CONFIG.availability.badgeText}
                </span>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
