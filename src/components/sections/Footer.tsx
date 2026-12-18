"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { profile } from "@/data/profile";
import { FEATURES, MOVED_SECTION_LINKS } from "@/data/site";
import ScrollReveal from "../motion/ScrollReveal";
import styles from "./Footer.module.css";

const wordmark = "ADAM TEJA D";

export default function Footer() {
  const pathname = usePathname();
  const prefix = pathname === "/" ? "" : "/";
  const wordmarkCrop = useRef<HTMLDivElement>(null);
  const wordmarkText = useRef<HTMLParagraphElement>(null);
  const wordmarkBaseline = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const crop = wordmarkCrop.current;
    const text = wordmarkText.current;
    const baseline = wordmarkBaseline.current;
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!crop || !text || !baseline || !context || !("letterSpacing" in context)) return;

    let active = true;
    const fit = () => {
      if (!active) return;

      // Measure the visible portion of the letters, since the crop hides the feet of the A.
      const size = 256;
      const style = getComputedStyle(text);
      const fontSize = parseFloat(style.fontSize);
      const cropBottom = crop.getBoundingClientRect().bottom;
      const visibleDescent = (cropBottom - baseline.getBoundingClientRect().top) / fontSize;
      const origin = 16;
      const bottom = Math.round(size * (1 + visibleDescent));
      canvas.width = size * 8;
      canvas.height = bottom;
      context.font = `${style.fontWeight} ${size}px ${style.fontFamily}`;
      context.letterSpacing = `${size * parseFloat(style.letterSpacing) / fontSize}px`;
      context.fillText(wordmark, origin, size);
      const pixels = context.getImageData(0, 0, canvas.width, bottom).data;
      let left = canvas.width;
      let right = 0;
      for (let y = 0; y < bottom; y++) {
        const opacity = Math.min(1, (bottom - y - 0.5) / (0.27 * size));
        for (let x = 0; x < canvas.width; x++) {
          if (pixels[(y * canvas.width + x) * 4 + 3] * opacity >= 5) {
            left = Math.min(left, x);
            right = Math.max(right, x + 1);
          }
        }
      }
      if (right > left) {
        crop.style.setProperty("--wordmark-scale", String(size / (right - left)));
        crop.style.setProperty("--wordmark-bearing", `${(origin - left) / size}em`);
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
        <div className={styles.top}>
          <p className={styles.tagline}>
            {profile.name} · {profile.role}
            <br />
            <span>{profile.locationShort}</span>
          </p>
          <nav aria-label="Footer navigation">
            <a href={`${prefix}#work`}>Work</a>
            <a href={MOVED_SECTION_LINKS.about}>About</a>
            <a href={MOVED_SECTION_LINKS.skills}>Skills</a>
            <a href={`${prefix}#experience`}>Experience</a>
            {FEATURES.services && <a href={MOVED_SECTION_LINKS.services}>Services</a>}
            <a href={MOVED_SECTION_LINKS.contact}>Contact</a>
          </nav>
        </div>
        <div className={styles.bottom}>
          <p>© 2026 {profile.name}. All rights reserved.</p>
          <a href={`${prefix}#hero`}>Back to Top ↑</a>
        </div>
        <p className="sr-only">{profile.name}.</p>
        <div ref={wordmarkCrop} className={styles.wordmarkCrop} aria-hidden="true">
          <ScrollReveal>
            <p ref={wordmarkText} className={styles.bigName}>
              {wordmark}<span ref={wordmarkBaseline} className={styles.baseline} />
            </p>
          </ScrollReveal>
        </div>
      </div>
    </footer>
  );
}
