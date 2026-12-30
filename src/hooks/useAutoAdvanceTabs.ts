import { useCallback, useEffect, useState } from 'react';

type UseAutoAdvanceTabsOptions<T extends string> = {
  items: readonly T[];
  activeId: T;
  onChange: (id: T) => void;
  intervalMs?: number;
  isInView?: boolean;
};

/**
 * Cycles through tab ids on arrival until the user interacts with the tablist.
 * Respects prefers-reduced-motion, pauses on hover/focus or hidden tabs,
 * and stops permanently after the first click or keyboard selection.
 */
export function useAutoAdvanceTabs<T extends string>({
  items,
  activeId,
  onChange,
  intervalMs = 4500,
  isInView = true,
}: UseAutoAdvanceTabsOptions<T>) {
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isPageVisible, setIsPageVisible] = useState(() => {
    if (typeof document === 'undefined') return true;
    return document.visibilityState === 'visible';
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const handleVisibility = () => {
      setIsPageVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  const canAutoAdvance =
    !hasInteracted && isInView && !isPaused && isPageVisible && !prefersReducedMotion && items.length > 1;

  useEffect(() => {
    if (!canAutoAdvance) return;

    const timer = window.setTimeout(() => {
      const currentIndex = Math.max(0, items.indexOf(activeId));
      const nextId = items[(currentIndex + 1) % items.length];
      onChange(nextId);
    }, intervalMs);

    return () => window.clearTimeout(timer);
  }, [canAutoAdvance, activeId, items, intervalMs, onChange]);

  const markInteracted = useCallback(() => {
    setHasInteracted(true);
  }, []);

  const pauseProps = {
    onMouseEnter: () => setIsPaused(true),
    onMouseLeave: () => setIsPaused(false),
    onFocusCapture: () => setIsPaused(true),
    onBlurCapture: () => setIsPaused(false),
  };

  return {
    isAutoAdvancing: !hasInteracted && !prefersReducedMotion && items.length > 1,
    isProgressActive: canAutoAdvance,
    markInteracted,
    pauseProps,
  };
}
