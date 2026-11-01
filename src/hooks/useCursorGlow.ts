import { useRef, useEffect } from "react";

export interface CursorGlowOptions {
  glowColor?: string;
  glowRadius?: string;
  disabled?: boolean;
}

/**
 * Utility to check if the current environment supports fine pointer (mouse/trackpad) and hover.
 * Guards against touch/coarse devices to eliminate sticky hover glow artifacts.
 */
export function isFinePointerDevice(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) {
    return false;
  }
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/**
 * Attaches passive pointermove listener updating inline CSS custom properties
 * directly on the DOM element style object without triggering React re-renders.
 * 
 * Bypasses listener attachment on coarse/touch screens via media query check.
 * 
 * @returns Cleanup function removing event listeners, or undefined if bypassed
 */
export function attachCursorGlow(
  element: HTMLElement | null,
  options: CursorGlowOptions = {}
): (() => void) | undefined {
  const {
    glowColor = "rgba(255, 221, 26, 0.08)",
    glowRadius = "350px",
    disabled = false,
  } = options;

  if (disabled) return;
  if (typeof window === "undefined" || !window.matchMedia) return;

  // Media query check: only attach on devices with fine pointer and hover capability
  const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (!mediaQuery.matches) {
    return;
  }

  if (!element) return;

  const handlePointerMove = (e: PointerEvent) => {
    const rect = element.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    element.style.setProperty("--mouse-x", `${x}px`);
    element.style.setProperty("--mouse-y", `${y}px`);
    element.style.setProperty("--glow-color", glowColor);
    element.style.setProperty("--glow-radius", glowRadius);
  };

  element.addEventListener("pointermove", handlePointerMove, { passive: true });

  return () => {
    element.removeEventListener("pointermove", handlePointerMove);
  };
}

/**
 * High-performance cursor glow hook typed for React 19.
 * 
 * Attaches a passive `pointermove` listener directly on the referenced DOM element,
 * updating inline CSS custom properties (`--mouse-x`, `--mouse-y`, `--glow-color`, `--glow-radius`)
 * on the element's style object without triggering React component re-renders.
 * 
 * Includes fine-pointer media query gating to bypass listener attachment on coarse/touch
 * devices, preventing sticky hover glow artifacts.
 *
 * @param options Customization for glowColor, glowRadius, or disabled flag
 * @param externalRef Optional external React.RefObject<T | null> to bind to
 * @returns React.RefObject<T | null> for attaching to the target element
 */
export function useCursorGlow<T extends HTMLElement = HTMLElement>(
  options: CursorGlowOptions = {},
  externalRef?: React.RefObject<T | null>
): React.RefObject<T | null> {
  const internalRef = useRef<T | null>(null);
  const targetRef = externalRef ?? internalRef;

  const {
    glowColor = "rgba(255, 221, 26, 0.08)",
    glowRadius = "350px",
    disabled = false,
  } = options;

  useEffect(() => {
    return attachCursorGlow(targetRef.current, {
      glowColor,
      glowRadius,
      disabled,
    });
  }, [targetRef, glowColor, glowRadius, disabled]);

  return targetRef;
}

export default useCursorGlow;
