/**
 * Editorial Design System Tokens & Responsive Breakpoint Standards
 * Indra Editorial Design System
 */

export const EDITORIAL_PALETTE = {
  /** Canvas background surface (#141414) */
  canvas: "#141414",
  /** Cards and container frames (#1c1c1c) */
  container: "#1c1c1c",
  card: "#1c1c1c",
  /** Hairline borders and dividers (#2d2d2d) */
  hairlineBorder: "#2d2d2d",
  borderSubtle: "#2d2d2d",
  /** Hover borders and active dividers (#393939) */
  hoverBorder: "#393939",
  borderStrong: "#393939",
  /** Primary typography (#dedede) */
  primaryText: "#dedede",
  textPrimary: "#dedede",
  /** Metadata chips, body captions, and action icons (#8a8a8a) */
  metadata: "#8a8a8a",
  metadataChips: "#8a8a8a",
  actionIcons: "#8a8a8a",
  textMuted: "#8a8a8a",

  /** Elevated and interactive hover surfaces (#242424) */
  surfaceHover: "#242424",
  /** Body text typography (#c2c2c2) */
  textBody: "#c2c2c2",
  /** Warm editorial gold accent (#ffdd1a) */
  accentGold: "#ffdd1a",
  /** Status and verification indicator green (#16ca52) */
  accentGreen: "#16ca52",
} as const;

export type EditorialColorKey = keyof typeof EDITORIAL_PALETTE;

/**
 * Standardized Responsive Breakpoints
 * Mobile (< 640px), Tablet (640px–1023px), Desktop (>= 1024px)
 */
export const RESPONSIVE_BREAKPOINTS = {
  mobile: {
    min: 0,
    max: 639,
  },
  tablet: {
    min: 640,
    max: 1023,
  },
  desktop: {
    min: 1024,
    max: Infinity,
  },
  /** Numeric pixel boundaries */
  mobileMaxWidth: 639,
  tabletMinWidth: 640,
  tabletMaxWidth: 1023,
  desktopMinWidth: 1024,

  /** Standard Tailwind breakpoint references */
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,

  /** Interactive touch target minimum dimension (48x48px) */
  minTouchTargetSize: 48,
  /** Backdrop blur activation scroll threshold (50px) */
  backdropBlurScrollThreshold: 50,
} as const;

export type ViewportCategory = "mobile" | "tablet" | "desktop";

/**
 * Evaluates whether a given pixel width falls within the mobile breakpoint (< 640px).
 */
export function isMobileViewport(width: number): boolean {
  return width < RESPONSIVE_BREAKPOINTS.tabletMinWidth;
}

/**
 * Evaluates whether a given pixel width falls within the tablet breakpoint (640px–1023px).
 */
export function isTabletViewport(width: number): boolean {
  return (
    width >= RESPONSIVE_BREAKPOINTS.tabletMinWidth &&
    width <= RESPONSIVE_BREAKPOINTS.tabletMaxWidth
  );
}

/**
 * Evaluates whether a given pixel width falls within the desktop breakpoint (>= 1024px).
 */
export function isDesktopViewport(width: number): boolean {
  return width >= RESPONSIVE_BREAKPOINTS.desktopMinWidth;
}

/**
 * Returns the categorical device viewport ("mobile" | "tablet" | "desktop") for a given pixel width.
 */
export function getDeviceViewport(width: number): ViewportCategory {
  if (width < RESPONSIVE_BREAKPOINTS.tabletMinWidth) {
    return "mobile";
  }
  if (width <= RESPONSIVE_BREAKPOINTS.tabletMaxWidth) {
    return "tablet";
  }
  return "desktop";
}
