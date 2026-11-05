/**
 * Navigation Bar Scroll Dynamics, Glassmorphism, and ARIA Drawer Utilities
 */

export interface NavbarProps {
  className?: string;
}

export interface NavbarScrollState {
  scrollY: number;
  lastScrollY: number;
  isHidden: boolean;
  isScrolled: boolean;
}

/**
 * Pure calculation helper for scroll state transitions
 * Past 50px threshold: downward scroll hides (-100%), upward scroll reveals (0%).
 * Below 50px threshold: always revealed (0%) and un-scrolled.
 */
export function calculateNavbarScrollState(
  currentScrollY: number,
  lastScrollY: number,
  threshold: number = 50
): NavbarScrollState {
  const isScrolled = currentScrollY >= threshold;

  // Below threshold: never hidden
  if (currentScrollY <= threshold) {
    return {
      scrollY: currentScrollY,
      lastScrollY,
      isHidden: false,
      isScrolled,
    };
  }

  // Past threshold:
  // Downward scroll hides (-100%), upward scroll reveals (0%)
  const isScrollingDown = currentScrollY > lastScrollY;
  const isHidden = isScrollingDown;

  return {
    scrollY: currentScrollY,
    lastScrollY,
    isHidden,
    isScrolled,
  };
}

/**
 * Returns CSS translateY representation based on hidden state
 */
export function getNavbarTranslateY(isHidden: boolean): string {
  return isHidden ? "-100%" : "0%";
}

/**
 * WAI-ARIA Dialog focus trapping & Escape key keyboard handler
 */
export function handleDrawerKeyDown(
  e: { key: string; shiftKey: boolean; preventDefault: () => void },
  focusableElements: Array<{ focus: () => void } | HTMLElement>,
  activeElement: any,
  closeDrawer: () => void,
  restoreTrigger?: { focus: () => void } | HTMLElement | null
): void {
  if (e.key === "Escape") {
    e.preventDefault();
    closeDrawer();
    restoreTrigger?.focus();
    return;
  }

  if (e.key === "Tab") {
    if (!focusableElements || focusableElements.length === 0) {
      e.preventDefault();
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey) {
      if (activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      }
    } else {
      if (activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  }
}
