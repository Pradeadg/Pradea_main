/**
 * Structured token representing a segment of text and whether it is a metric.
 */
export interface TextToken {
  readonly text: string;
  readonly isMetric: boolean;
}

/**
 * Regex matching metrics with suffixes or decimals without word-boundary conflicts:
 * - \d+(?:\.\d+)?(?:[Kk]\+|%|\+) : numbers with suffixes like 73K+, 94.2%, 100+, 6+
 * - \d+\.\d+ : decimal numbers like 86.5
 * - \d{2,} : multi-digit integers of 2 or more digits
 * - (?!\w) : negative lookahead ensuring no word-boundary conflicts
 */
const METRIC_REGEX = /\b(?:\d+(?:\.\d+)?(?:[Kk]\+|%|\+)|\d+\.\d+|\d{2,})(?!\w)/g;

/**
 * Regex matching 4-digit calendar years (1900-2099) to exclude them from being flagged as metrics.
 */
const CALENDAR_YEAR_REGEX = /^(?:19|20)\d{2}$/;

/**
 * Deterministically tokenizes achievement text into metric and non-metric segments.
 * Renders identically across server and client environments to eliminate hydration errors.
 *
 * @param text The input achievement string to tokenize.
 * @returns A readonly array of TextToken objects.
 */
export function tokenizeAchievementText(text: string): readonly TextToken[] {
  if (!text) {
    return [];
  }

  const tokens: TextToken[] = [];
  let lastIndex = 0;

  // Use a fresh RegExp instance to prevent stateful lastIndex leakage across calls
  const matcher = new RegExp(METRIC_REGEX.source, METRIC_REGEX.flags);
  let match: RegExpExecArray | null;

  while ((match = matcher.exec(text)) !== null) {
    const matchIndex = match.index;
    const matchedText = match[0];

    // Push preceding non-metric text if present
    if (matchIndex > lastIndex) {
      tokens.push({
        text: text.slice(lastIndex, matchIndex),
        isMetric: false,
      });
    }

    // Exclude 4-digit calendar years from being flagged as metrics
    const isYear = CALENDAR_YEAR_REGEX.test(matchedText);
    tokens.push({
      text: matchedText,
      isMetric: !isYear,
    });

    lastIndex = matcher.lastIndex;
  }

  // Push remaining non-metric text if present
  if (lastIndex < text.length) {
    tokens.push({
      text: text.slice(lastIndex),
      isMetric: false,
    });
  }

  return tokens;
}
