"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { profile } from "@/data/profile";
import { FEATURES, MOVED_SECTION_LINKS } from "@/data/site";
import ScrollReveal from "../motion/ScrollReveal";
import SmartBtn from "../ui/SmartBtn";
import styles from "./Footer.module.css";

const wordmark = "ADAM TEJA D";

export default function Footer() {
  const pathname = usePathname();
  const prefix = pathname === "/" ? "" : "/";
  const wordmarkBox = useRef<HTMLDivElement>(null);
  const wordmarkText = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const box = wordmarkBox.current;
    const text = wordmarkText.current;
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!box || !text || !context || !("letterSpacing" in context)) return;

    let active = true;
    const fit = () => {
      if (!active) return;

      const size = 512;
      const style = getComputedStyle(text);
      context.font = `${style.fontWeight} ${size}px ${style.fontFamily}`;
      context.letterSpacing = `${size * parseFloat(style.letterSpacing) / parseFloat(style.fontSize)}px`;
      const metrics = context.measureText(wordmark);
      const width = metrics.actualBoundingBoxLeft + metrics.actualBoundingBoxRight;
      if (width > 0) {
        box.style.setProperty("--wordmark-scale", String(size / width));
        box.style.setProperty("--wordmark-bearing", `${metrics.actualBoundingBoxLeft / size}em`);
      }
    };

    void document.fonts.ready.then(fit);
    document.fonts.addEventListener("loadingdone", fit);
    return () => {
      active = false;
      document.fonts.removeEventListener("loadingdone", fit);
    };
  }, []);

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.content}`}>
        <p className="sr-only">{profile.name}</p>
        <div ref={wordmarkBox} className={styles.wordmarkBox} aria-hidden="true">
          <ScrollReveal>
            <p ref={wordmarkText} className={styles.bigName}>{wordmark}</p>
          </ScrollReveal>
        </div>
        <div className={styles.top}>
          <p className={styles.tagline}>
            {profile.name} · {profile.role}
            <br />
            <span>{profile.locationShort}</span>
          </p>
          <div className={styles.actions}>
            <SmartBtn variant="soft" href={`mailto:${profile.email}`}>Email</SmartBtn>
            <SmartBtn variant="soft" href={profile.linkedin}>LinkedIn</SmartBtn>
          </div>
        </div>
        <div className={styles.utilities}>
          <nav aria-label="Footer navigation">
            <a href={`${prefix}#work`}>Work</a>
            <a href={MOVED_SECTION_LINKS.about}>About</a>
            <a href={MOVED_SECTION_LINKS.skills}>Skills</a>
            <a href={`${prefix}#experience`}>Experience</a>
            {FEATURES.services && <a href={MOVED_SECTION_LINKS.services}>Services</a>}
            <a href={MOVED_SECTION_LINKS.contact}>Contact</a>
          </nav>
          <a href={`${prefix}#hero`}>Back to Top ↑</a>
        </div>
        <p className={styles.copyright}>© 2026 {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
