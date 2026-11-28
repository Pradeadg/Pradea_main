"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "../motion/useReducedMotion";
import styles from "./LoadingScreen.module.css";

const CURTAIN_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

const CONTAINER_VARIANTS = {
  visible: { transition: { staggerChildren: 0.02 } },
  exit: { transition: { staggerChildren: 0.015 } },
};

const CHAR_VARIANTS = {
  hidden: { y: 16, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.28,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
  exit: {
    y: 16,
    opacity: 0,
    transition: {
      duration: 0.14,
      ease: [0.55, 0.06, 0.68, 0.19] as [number, number, number, number],
    },
  },
};

export default function LoadingScreen({ name }: { name: string }) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reduced) {
      setVisible(false);
      document.body.setAttribute("data-fast-entry", "");
      return;
    }

    // Keep curtain brief so LCP and initial paint stay fast while matching intro sweep.
    const hideTimer = window.setTimeout(() => {
      document.body.setAttribute("data-fast-entry", "");
      setVisible(false);
    }, 520);

    return () => {
      window.clearTimeout(hideTimer);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={styles.overlay}
          aria-hidden="true"
          data-loading-screen
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.72, ease: CURTAIN_EASE, delay: 0.25 },
          }}
        >
          <motion.span
            className={styles.name}
            variants={CONTAINER_VARIANTS}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {Array.from(name).map((char, idx) => (
              <motion.span
                key={`${char}-${idx}`}
                variants={CHAR_VARIANTS}
                style={{
                  display: "inline-block",
                  whiteSpace: char === " " ? "pre" : "normal",
                }}
              >
                {char === " " ? " " : char}
              </motion.span>
            ))}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
