"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { LINKS, NAV, SECTIONS, SECTION_LABELS } from "@/data/site";
import { Chevron } from "../ui/Icons";
import SmartBtn from "../ui/SmartBtn";
import styles from "./Nav.module.css";

export default function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const activePage = pathname.startsWith("/work/") ? "work" : pathname.slice(1);
  const [scrolled, setScrolled] = useState(false),
    [open, setOpen] = useState(false),
    [activeSection, setActiveSection] = useState("hero");
  const active = isHome ? activeSection : activePage;
  const current = (id: string) => active === id ? (isHome ? "location" : "page") : undefined;
  const ref = useRef<HTMLElement>(null),
    toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      if (!isHome) return;
      let current = "hero";
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.38)
          current = id;
      }
      if (
        window.scrollY > 0 && window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 8
      )
        current = "contact";
      setActiveSection(current);
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
    };
  }, [isHome]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const outside = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const resize = () => setOpen(false);
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    window.addEventListener("resize", resize);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("resize", resize);
    };
  }, [open]);
  const name = (duplicate = false) => (
    <span className={styles.nameRow}>
      {["Adam", "Teja"].map((word, wi) => (
        <span className={styles.nameWord} key={word}>
          {Array.from(word).map((letter, li) => (
            <span
              key={li}
              className={li ? styles.drop : ""}
              style={{ "--i": wi * 4 + li } as CSSProperties}
              data-letter={duplicate ? letter : undefined}
            >
              {duplicate ? null : letter}
            </span>
          ))}
          {wi === 0 ? " " : null}
        </span>
      ))}
    </span>
  );
  return (
    <nav
      ref={ref}
      aria-label="Main navigation"
      data-site-nav
      className={`${styles.nav} ${scrolled ? styles.scrolled : ""} ${open ? styles.open : ""}`}
    >
      <div className={styles.header}>
        <a
          href={LINKS.hero}
          className={styles.logo}
          aria-label="Adam Teja — Home"
          onClick={() => setOpen(false)}
        >
          <span className={styles.nameClip}>
            <span className={styles.nameSlot} aria-hidden="true">
              {name()}
              {name(true)}
            </span>
          </span>
        </a>
        <span className={styles.pageLabel} key={active}>
          {SECTION_LABELS[active]}
        </span>
        <ul className={styles.links}>
          {NAV.filter((item) => item.id !== "contact").map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                aria-current={current(item.id)}
              >
                <span className={styles.slot}>
                  <span>{item.label}</span>
                  <span aria-hidden="true">{item.label}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className={styles.actions}>
          <SmartBtn href={LINKS.contact} className={styles.contact} current={active === "contact"}>
            Contact
          </SmartBtn>
        </div>
        <button
          ref={toggle}
          type="button"
          className={styles.caret}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          <Chevron />
        </button>
      </div>
      <div
        id="mobile-menu"
        className={styles.mobileMenu}
        aria-hidden={!open}
        inert={!open}
      >
        <ul>
          {NAV.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                aria-current={current(item.id)}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
