import { useEffect, useRef, useState } from 'react';

const DEFAULT_DURATION_MS = 600;

const easeOutCubic = (progress: number): number => 1 - (1 - progress) ** 3;

export function useAnimatedNumber(target: number, durationMs = DEFAULT_DURATION_MS): number {
  const [display, setDisplay] = useState(target);
  const displayRef = useRef(target);

  useEffect(() => {
    const from = displayRef.current;
    if (from === target) return;
    const startedAt = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / durationMs);
      displayRef.current = from + (target - from) * easeOutCubic(progress);
      setDisplay(displayRef.current);
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, durationMs]);

  return display;
}
