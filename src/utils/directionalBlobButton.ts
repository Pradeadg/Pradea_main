/**
 * Directional Color Blob Button Mathematical Primitives & Tokens
 * Indra Editorial Design System
 */

import { EDITORIAL_PALETTE, RESPONSIVE_BREAKPOINTS } from "./editorialTokens";

export type ButtonVariant = "primary" | "secondary";
export type DirectionalBlobButtonVariant = ButtonVariant;

export interface RectLike {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface DirectionalBlobButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  href?: string;
  blobColor?: string;
  children?: React.ReactNode;
  className?: string;
}

export const BLOB_VARIANTS = {
  primary: {
    container: EDITORIAL_PALETTE.container,
    containerClass: "bg-[#1c1c1c]",
    border: EDITORIAL_PALETTE.hairlineBorder,
    borderClass: "border-[#2d2d2d]",
    text: EDITORIAL_PALETTE.primaryText,
    textClass: "text-[#dedede]",
    hoverBorder: EDITORIAL_PALETTE.hoverBorder,
    hoverBorderClass: "hover:border-[#393939]",
    blobColor: "rgba(222, 222, 222, 0.15)",
  },
  secondary: {
    container: "transparent",
    containerClass: "bg-transparent",
    border: EDITORIAL_PALETTE.hairlineBorder,
    borderClass: "border-[#2d2d2d]",
    text: EDITORIAL_PALETTE.primaryText,
    textClass: "text-[#dedede]",
    hoverBorder: EDITORIAL_PALETTE.hoverBorder,
    hoverBorderClass: "hover:border-[#393939]",
    blobColor: "rgba(222, 222, 222, 0.08)",
  },
} as const;

export const DIRECTIONAL_BLOB_DEFAULT_CONFIG = {
  minTouchSize: RESPONSIVE_BREAKPOINTS.minTouchTargetSize, // 48px
  containerClasses:
    "min-w-[48px] min-h-[48px] px-7 py-3.5 rounded-full inline-flex items-center justify-center relative overflow-hidden",
  primaryClasses:
    "bg-[#1c1c1c] border border-[#2d2d2d] text-[#dedede] hover:border-[#393939]",
  secondaryClasses:
    "bg-transparent border border-[#2d2d2d] text-[#dedede] hover:border-[#393939]",
  focusClasses:
    "outline-none focus-visible:ring-2 focus-visible:ring-[#ffdd1a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]",
} as const;

/**
 * Calculates cursor coordinates relative to an element bounding rectangle
 * with boundary clamping [0, rect.width] and [0, rect.height].
 * Employs Number.isFinite guards to prevent NaN/Infinity.
 */
export function calculateRelativeCoordinates(
  clientX: number,
  clientY: number,
  rect: RectLike
): { x: number; y: number } {
  if (
    !Number.isFinite(clientX) ||
    !Number.isFinite(clientY) ||
    !rect ||
    !Number.isFinite(rect.left) ||
    !Number.isFinite(rect.top) ||
    !Number.isFinite(rect.width) ||
    !Number.isFinite(rect.height)
  ) {
    return { x: 0, y: 0 };
  }

  const rawX = clientX - rect.left;
  const rawY = clientY - rect.top;
  const maxWidth = Math.max(0, rect.width);
  const maxHeight = Math.max(0, rect.height);
  const x = Math.max(0, Math.min(maxWidth, rawX));
  const y = Math.max(0, Math.min(maxHeight, rawY));

  return { x, y };
}

/**
 * Formats hardware-accelerated 3D transform string for radial blob positioning.
 * translate3d(x, y, 0) establishes a dedicated GPU compositing layer without 3D skew.
 */
export function getBlobTransform(x: number, y: number, scale: number): string {
  const safeX = Number.isFinite(x) ? x : 0;
  const safeY = Number.isFinite(y) ? y : 0;
  const safeScale = Number.isFinite(scale) ? scale : 0;
  return `translate3d(${safeX}px, ${safeY}px, 0) translate(-50%, -50%) scale(${safeScale})`;
}
