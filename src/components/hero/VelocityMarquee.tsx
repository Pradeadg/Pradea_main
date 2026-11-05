"use client";

import React, { useEffect, useRef } from "react";
import {
  useScrollVelocity,
  formatTranslate3d,
  DEFAULT_BASE_VELOCITY,
  DEFAULT_VELOCITY_DAMPING,
  DEFAULT_ACCELERATION_FACTOR,
  DEFAULT_MARQUEE_ITEMS,
} from "../../hooks/useScrollVelocity";
import { EDITORIAL_PALETTE } from "../../utils/editorialTokens";

export interface MarqueeItem {
  id?: string;
  text?: string;
  label?: string;
  metadata?: string;
  category?: string;
}

export { DEFAULT_MARQUEE_ITEMS };

export interface VelocityMarqueeProps {
  items?: MarqueeItem[];
  baseVelocity?: number;
  className?: string;
  damping?: number;
  acceleration?: number;
  maxVelocity?: number;
}

/**
 * VelocityMarquee Component
 *
 * Horizontal infinite ticker track driven by `useScrollVelocity` hook.
 * Features:
 * - Continuous base translation (1.5px/frame) under idle state
 * - Velocity acceleration proportional to scroll delta
 * - Upward scroll vector inversion (deltaY < 0)
 * - Smooth inertia damping (0.92) returning to base velocity
 * - Duplicated track loop rendered via hardware-accelerated translate3d transforms
 * - Primary typography in #dedede, metadata chips in #8a8a8a, hairline dividers in #2d2d2d
 * - Fixed low-velocity fallback under prefers-reduced-motion
 */
export function VelocityMarquee({
  items = DEFAULT_MARQUEE_ITEMS,
  baseVelocity = DEFAULT_BASE_VELOCITY,
  damping = DEFAULT_VELOCITY_DAMPING,
  acceleration = DEFAULT_ACCELERATION_FACTOR,
  maxVelocity,
  className = "",
}: VelocityMarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const xOffsetRef = useRef<number>(0);

  const scrollVelocity = useScrollVelocity({
    baseVelocity,
    damping,
    acceleration,
    maxVelocity,
  });

  const activeItems = items.length > 0 ? items : DEFAULT_MARQUEE_ITEMS;

  useEffect(() => {
    let animationFrameId: number;

    const animate = () => {
      const track = trackRef.current;
      if (track) {
        // Step velocity inertia decay and get signed frame velocity
        const velocity = scrollVelocity.step();

        // Accumulate horizontal translation offset
        xOffsetRef.current -= velocity;

        // Calculate single loop track width (track has 3 duplicated sets)
        const totalWidth = track.scrollWidth;
        const loopWidth = totalWidth > 0 ? totalWidth / 3 : 0;

        if (loopWidth > 0) {
          // Wrap around smoothly to create seamless infinite loop
          if (xOffsetRef.current <= -loopWidth) {
            xOffsetRef.current += loopWidth;
          } else if (xOffsetRef.current >= 0) {
            xOffsetRef.current -= loopWidth;
          }
        }

        // Apply hardware-accelerated translate3d transform
        track.style.transform = formatTranslate3d(xOffsetRef.current);
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [scrollVelocity]);

  // Render a single iteration of items
  const renderItemSet = (prefix: string, ariaHidden: boolean = false) => (
    <div
      key={prefix}
      className="flex items-center shrink-0"
      aria-hidden={ariaHidden ? "true" : undefined}
    >
      {activeItems.map((item, idx) => {
        const title = item.text ?? item.label ?? "";
        const meta = item.metadata ?? item.category ?? "";
        const key = item.id ?? `${prefix}-${idx}`;

        return (
          <div key={key} className="inline-flex items-center shrink-0">
            {/* Primary Typography in #dedede */}
            <span className="font-sans text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#dedede] hover:text-white transition-colors duration-200 whitespace-nowrap px-3 sm:px-4">
              {title}
            </span>

            {/* Editorial Metadata Chip in #8a8a8a */}
            {meta && (
              <span className="inline-flex items-center px-2 sm:px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-mono tracking-wider text-[#8a8a8a] bg-[#1c1c1c] border border-[#2d2d2d] whitespace-nowrap select-none">
                {meta}
              </span>
            )}

            {/* Hairline Divider in #2d2d2d separating duplicated instances & items */}
            <span
              className="w-px h-3.5 sm:h-4 bg-[#2d2d2d] mx-4 sm:mx-6 shrink-0 inline-block"
              aria-hidden="true"
            />
          </div>
        );
      })}
    </div>
  );

  return (
    <div
      role="region"
      aria-label="Capabilities and disciplines velocity marquee"
      tabIndex={0}
      className={`relative w-full overflow-hidden select-none bg-[#141414] border-y border-[#2d2d2d] py-3 sm:py-3.5 flex items-center group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ffdd1a] ${className}`}
    >
      {/* Lateral gradient fade masks blending into canvas #141414 */}
      <div
        className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#141414] to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#141414] to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Horizontal track: duplicated 3 times for seamless 60fps infinite translation */}
      <div
        ref={trackRef}
        className="flex items-center shrink-0 will-change-transform"
        style={{
          transform: "translate3d(0px, 0, 0)",
        }}
      >
        {/* Set 1: Primary accessible track */}
        {renderItemSet("set-1", false)}

        {/* Set 2: Seamless repeat track */}
        {renderItemSet("set-2", true)}

        {/* Set 3: Seamless repeat track */}
        {renderItemSet("set-3", true)}
      </div>
    </div>
  );
}

export default VelocityMarquee;
