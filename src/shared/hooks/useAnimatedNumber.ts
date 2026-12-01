import { useEffect, useRef, useState } from 'react';
import { animationProgress, interpolate } from './animationProgress';

const DEFAULT_DURATION_MS = 600;

export function useAnimatedNumber(target: number, durationMs = DEFAULT_DURATION_MS): number {
  const [display, setDisplay] = useState(target);
  const displayRef = useRef(target);

  useEffect(() => {
    const from = displayRef.current;
    if (from === target) return;
    if (document.hidden) {
      displayRef.current = target;
      setDisplay(target);
      return;
    }
    const startedAt = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const progress = animationProgress(now, startedAt, durationMs);
      displayRef.current = interpolate(from, target, progress);
      setDisplay(displayRef.current);
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, durationMs]);

  return display;
}
