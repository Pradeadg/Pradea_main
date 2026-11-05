"use client";

import React, { useRef, useCallback } from "react";
import { EDITORIAL_PALETTE } from "@/utils/editorialTokens";
import { KINETIC_EASING_CSS, usePrefersReducedMotion } from "@/utils/motion";
import {
  calculateRelativeCoordinates,
  getBlobTransform,
  BLOB_VARIANTS,
  type ButtonVariant,
  type DirectionalBlobButtonVariant,
  type RectLike,
  type DirectionalBlobButtonProps,
} from "@/utils/directionalBlobButton";

export {
  calculateRelativeCoordinates,
  getBlobTransform,
  BLOB_VARIANTS,
  type ButtonVariant,
  type DirectionalBlobButtonVariant,
  type RectLike,
  type DirectionalBlobButtonProps,
};

/**
 * DirectionalBlobButton Component
 *
 * Cursor-responsive interactive button featuring coordinate-relative radial blob expansion,
 * hardware-accelerated CSS 3D transforms, editorial resting and hover styling, and
 * WCAG 2.1 48x48px minimum touch dimensions.
 */
export const DirectionalBlobButton = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  DirectionalBlobButtonProps
>(function DirectionalBlobButton(
  {
    variant = "primary",
    href,
    blobColor: customBlobColor,
    children,
    className = "",
    onClick,
    onKeyDown,
    onPointerEnter,
    onPointerMove,
    onPointerLeave,
    "aria-label": ariaLabel,
    disabled = false,
    type = "button",
    style,
    ...rest
  },
  forwardedRef
) {
  const internalRef = useRef<HTMLElement | null>(null);
  const blobRef = useRef<HTMLSpanElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  const variantConfig = BLOB_VARIANTS[variant] || BLOB_VARIANTS.primary;
  const resolvedBlobColor = customBlobColor || variantConfig.blobColor;

  // Handle pointer enter: initialize position and expand radial blob from entry vector
  const handlePointerEnter = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      const element = e.currentTarget;
      const rect = element.getBoundingClientRect();
      const { x, y } = calculateRelativeCoordinates(e.clientX, e.clientY, rect);

      element.style.setProperty("--blob-x", `${x}px`);
      element.style.setProperty("--blob-y", `${y}px`);
      element.style.setProperty("--blob-scale", "1");

      if (blobRef.current) {
        blobRef.current.style.transform = getBlobTransform(x, y, 1);
        blobRef.current.style.opacity = "1";
      }

      onPointerEnter?.(e as any);
    },
    [onPointerEnter]
  );

  // Handle pointer move: track cursor vector across button bounds
  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      const element = e.currentTarget;
      const rect = element.getBoundingClientRect();
      const { x, y } = calculateRelativeCoordinates(e.clientX, e.clientY, rect);

      element.style.setProperty("--blob-x", `${x}px`);
      element.style.setProperty("--blob-y", `${y}px`);

      if (blobRef.current) {
        blobRef.current.style.transform = getBlobTransform(x, y, 1);
      }

      onPointerMove?.(e as any);
    },
    [onPointerMove]
  );

  // Handle pointer leave: collapse radial blob toward exit vector with scale reset to 0
  const handlePointerLeave = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      const element = e.currentTarget;
      const rect = element.getBoundingClientRect();
      const { x, y } = calculateRelativeCoordinates(e.clientX, e.clientY, rect);

      element.style.setProperty("--blob-x", `${x}px`);
      element.style.setProperty("--blob-y", `${y}px`);
      element.style.setProperty("--blob-scale", "0");

      if (blobRef.current) {
        blobRef.current.style.transform = getBlobTransform(x, y, 0);
        blobRef.current.style.opacity = "0";
      }

      onPointerLeave?.(e as any);
    },
    [onPointerLeave]
  );

  // Handle keyboard accessibility: Enter and Space triggers with scroll suppression
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLElement>) => {
      if (disabled) {
        e.preventDefault();
        return;
      }

      if (e.key === "Enter" || e.key === " ") {
        if (e.key === " ") {
          e.preventDefault();
        }
        if (onClick) {
          (onClick as any)(e);
        } else if (href && e.currentTarget) {
          e.currentTarget.click();
        }
      }

      onKeyDown?.(e as any);
    },
    [disabled, onClick, href, onKeyDown]
  );

  // Base layout classes enforcing 48x48px min touch target, pill geometry, and overflow containment
  const baseClasses =
    "min-w-[48px] min-h-[48px] px-7 py-3.5 rounded-full inline-flex items-center justify-center relative overflow-hidden font-medium text-sm sm:text-base cursor-pointer select-none transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#ffdd1a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]";

  const variantClasses =
    variant === "secondary"
      ? "bg-transparent border border-[#2d2d2d] text-[#dedede] hover:border-[#393939]"
      : "bg-[#1c1c1c] border border-[#2d2d2d] text-[#dedede] hover:border-[#393939]";

  const disabledClasses = disabled ? "opacity-50 cursor-not-allowed pointer-events-none" : "";

  const combinedClasses = `${baseClasses} ${variantClasses} ${disabledClasses} ${className}`.trim();

  const combinedStyle: React.CSSProperties = {
    "--blob-x": "0px",
    "--blob-y": "0px",
    "--blob-scale": "0",
    "--blob-color": resolvedBlobColor,
    ...style,
  } as React.CSSProperties;

  const setRefs = useCallback(
    (node: HTMLElement | null) => {
      internalRef.current = node;
      if (typeof forwardedRef === "function") {
        forwardedRef(node as any);
      } else if (forwardedRef) {
        (forwardedRef as React.MutableRefObject<HTMLElement | null>).current = node;
      }
    },
    [forwardedRef]
  );

  const sharedProps = {
    ref: setRefs,
    className: combinedClasses,
    style: combinedStyle,
    onPointerEnter: handlePointerEnter,
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
    onKeyDown: handleKeyDown,
    "aria-label": ariaLabel,
    "aria-disabled": disabled ? true : undefined,
  };

  const blobElement = (
    <span
      ref={blobRef}
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 w-64 h-64 rounded-full will-change-transform"
      style={{
        background: `radial-gradient(circle, ${resolvedBlobColor} 0%, transparent 70%)`,
        backgroundColor: resolvedBlobColor,
        transform:
          "translate3d(var(--blob-x, 0px), var(--blob-y, 0px), 0) translate(-50%, -50%) scale(var(--blob-scale, 0))",
        opacity: 0,
        transition: prefersReduced
          ? "none"
          : `transform 0.55s ${KINETIC_EASING_CSS}, opacity 0.35s ease-out`,
      }}
    />
  );

  const contentElement = (
    <span className="relative z-10 inline-flex items-center justify-center gap-2">
      {children}
    </span>
  );

  if (href && !disabled) {
    return (
      <a
        {...(sharedProps as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        href={href}
        role="button"
        tabIndex={0}
        onClick={onClick as any}
        {...(rest as any)}
      >
        {blobElement}
        {contentElement}
      </a>
    );
  }

  return (
    <button
      {...(sharedProps as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      type={type}
      disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      onClick={onClick}
      {...rest}
    >
      {blobElement}
      {contentElement}
    </button>
  );
});

export default DirectionalBlobButton;
