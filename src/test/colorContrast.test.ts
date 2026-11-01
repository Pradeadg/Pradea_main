/**
 * WCAG 2.1 Color Contrast Compliance Verification
 * Validates text-to-background, metadata, and accent contrast ratios across
 * warm neutral editorial design tokens.
 */

export interface ColorToken {
  name: string;
  hex: string;
}

export const TOKENS = {
  surfaceCanvas: "#141414",
  surfaceCard: "#1c1c1c",
  surfaceHover: "#242424",
  borderSubtle: "#2d2d2d",
  borderStrong: "#393939",
  textPrimary: "#dedede",
  textBody: "#c2c2c2",
  textMuted: "#8a8a8a",
  accentGold: "#ffdd1a",
  accentGreen: "#16ca52",
} as const;

/**
 * Calculates sRGB relative luminance according to W3C WCAG 2.1 specifications:
 * https://www.w3.org/WAI/GL/wiki/Relative_luminance
 */
export function getRelativeLuminance(hexColor: string): number {
  const sanitized = hexColor.replace("#", "");
  const r = parseInt(sanitized.substring(0, 2), 16) / 255;
  const g = parseInt(sanitized.substring(2, 4), 16) / 255;
  const b = parseInt(sanitized.substring(4, 6), 16) / 255;

  const [rLinear, gLinear, bLinear] = [r, g, b].map((channel) =>
    channel <= 0.04045
      ? channel / 12.92
      : Math.pow((channel + 0.055) / 1.055, 2.4)
  );

  return 0.2126 * rLinear + 0.7152 * gLinear + 0.0722 * bLinear;
}

/**
 * Calculates contrast ratio between two hex colors:
 * https://www.w3.org/WAI/WCAG21/quickref/#contrast-minimum
 */
export function getContrastRatio(hex1: string, hex2: string): number {
  const lum1 = getRelativeLuminance(hex1);
  const lum2 = getRelativeLuminance(hex2);
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function runContrastValidation(): {
  success: boolean;
  results: Array<{
    pair: string;
    ratio: number;
    ratioFormatted: string;
    targetMin: number;
    wcagRating: string;
    passed: boolean;
  }>;
} {
  const checks = [
    {
      pair: "text-primary (#dedede) over canvas (#141414)",
      fg: TOKENS.textPrimary,
      bg: TOKENS.surfaceCanvas,
      targetMin: 12.3,
      wcagRating: "AAA (requires >= 7:1)",
    },
    {
      pair: "text-body (#c2c2c2) over canvas (#141414)",
      fg: TOKENS.textBody,
      bg: TOKENS.surfaceCanvas,
      targetMin: 9.1,
      wcagRating: "AAA (requires >= 7:1)",
    },
    {
      pair: "text-muted (#8a8a8a) over canvas (#141414)",
      fg: TOKENS.textMuted,
      bg: TOKENS.surfaceCanvas,
      targetMin: 4.5,
      wcagRating: "AA (requires >= 4.5:1)",
    },
    {
      pair: "text-primary (#dedede) over card (#1c1c1c)",
      fg: TOKENS.textPrimary,
      bg: TOKENS.surfaceCard,
      targetMin: 7.0,
      wcagRating: "AAA (requires >= 7:1)",
    },
    {
      pair: "text-body (#c2c2c2) over card (#1c1c1c)",
      fg: TOKENS.textBody,
      bg: TOKENS.surfaceCard,
      targetMin: 7.0,
      wcagRating: "AAA (requires >= 7:1)",
    },
    {
      pair: "text-muted (#8a8a8a) over card (#1c1c1c)",
      fg: TOKENS.textMuted,
      bg: TOKENS.surfaceCard,
      targetMin: 4.5,
      wcagRating: "AA (requires >= 4.5:1)",
    },
    {
      pair: "accent-gold (#ffdd1a) over card (#1c1c1c)",
      fg: TOKENS.accentGold,
      bg: TOKENS.surfaceCard,
      targetMin: 7.0,
      wcagRating: "AAA (requires >= 7:1)",
    },
    {
      pair: "accent-green (#16ca52) over card (#1c1c1c)",
      fg: TOKENS.accentGreen,
      bg: TOKENS.surfaceCard,
      targetMin: 4.5,
      wcagRating: "AA/AAA (requires >= 4.5:1)",
    },
    {
      pair: "focus ring (#ffdd1a) over canvas (#141414)",
      fg: TOKENS.accentGold,
      bg: TOKENS.surfaceCanvas,
      targetMin: 3.0,
      wcagRating: "Focus Indicator (requires >= 3:1)",
    },
  ];

  const results = checks.map((c) => {
    const ratio = getContrastRatio(c.fg, c.bg);
    return {
      pair: c.pair,
      ratio,
      ratioFormatted: `${ratio.toFixed(2)}:1`,
      targetMin: c.targetMin,
      wcagRating: c.wcagRating,
      passed: ratio >= c.targetMin,
    };
  });

  const allPassed = results.every((r) => r.passed);
  return { success: allPassed, results };
}

// Execute directly if run via node
if (typeof process !== "undefined" && process.argv[1] && process.argv[1].includes("colorContrast.test")) {
  const { success, results } = runContrastValidation();
  console.log("=== WCAG 2.1 Editorial Color Contrast Verification ===");
  results.forEach((r) => {
    const mark = r.passed ? "PASS" : "FAIL";
    console.log(`[${mark}] ${r.pair}: ${r.ratioFormatted} (WCAG ${r.wcagRating})`);
  });
  if (!success) {
    process.exit(1);
  }
}
