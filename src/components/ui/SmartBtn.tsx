"use client";

import {
  type ReactNode,
  type PointerEvent,
  type MouseEvent,
  useRef,
} from "react";
import { Arrow } from "./Icons";

export default function SmartBtn({
  children,
  href,
  onClick,
  className = "",
  variant = "solid",
  size = "md",
  type = "button",
  arrow = true,
  current = false,
}: {
  children: ReactNode;
  href?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  className?: string;
  variant?: "solid" | "soft";
  size?: "sm" | "md" | "lg";
  type?: "button" | "submit";
  arrow?: boolean;
  current?: boolean;
}) {
  const blob = useRef<HTMLSpanElement>(null);
  const pointer = (event: PointerEvent, active: boolean) => {
    if (
      !blob.current ||
      matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches
    )
      return;
    const rect = event.currentTarget.getBoundingClientRect(),
      x = event.clientX - rect.left,
      y = event.clientY - rect.top;
    const radius = Math.hypot(
      Math.max(x, rect.width - x),
      Math.max(y, rect.height - y),
    );
    Object.assign(blob.current.style, {
      left: `${x}px`,
      top: `${y}px`,
      width: `${radius * 2}px`,
      height: `${radius * 2}px`,
      transform: `translate(-50%,-50%) scale(${active ? 1 : 0})`,
    });
  };
  const content = (
    <>
      <span className="btn-content">
        {children}
        {arrow && <Arrow className="btn-icon" />}
      </span>
      <span className="btn-blob" ref={blob} aria-hidden="true" />
    </>
  );
  const props = {
    className: `btn btn-${variant} btn-${size} ${className}`,
    onPointerEnter: (e: PointerEvent) => pointer(e, true),
    onPointerLeave: (e: PointerEvent) => pointer(e, false),
    onClick,
  };
  return href ? (
    <a href={href} aria-current={current ? "location" : undefined} {...props}>
      {content}
    </a>
  ) : (
    <button type={type} {...props}>
      {content}
    </button>
  );
}
