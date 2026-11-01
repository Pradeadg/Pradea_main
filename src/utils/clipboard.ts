/**
 * Resilient clipboard copy utility with fallback for restricted webviews,
 * non-HTTPS contexts, or environments where the Async Clipboard API is blocked.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof text !== "string") {
    return false;
  }

  // 1. Attempt modern Async Clipboard API if available
  if (
    typeof navigator !== "undefined" &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === "function"
  ) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Rejection or permission denial: continue to legacy fallback below
    }
  }

  // 2. Legacy fallback using hidden DOM textarea and document.execCommand('copy')
  if (typeof document !== "undefined" && typeof document.createElement === "function") {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;

      // Position offscreen and prevent scrolling to bottom or page jump
      textarea.style.position = "fixed";
      textarea.style.top = "0";
      textarea.style.left = "0";
      textarea.style.width = "2em";
      textarea.style.height = "2em";
      textarea.style.padding = "0";
      textarea.style.border = "none";
      textarea.style.outline = "none";
      textarea.style.boxShadow = "none";
      textarea.style.background = "transparent";
      textarea.style.opacity = "0";
      textarea.setAttribute("readonly", "");
      textarea.setAttribute("aria-hidden", "true");

      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, text.length);

      const successful = document.execCommand("copy");
      document.body.removeChild(textarea);

      return Boolean(successful);
    } catch {
      return false;
    }
  }

  return false;
}
