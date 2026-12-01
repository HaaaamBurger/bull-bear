const easeOutCubic = (progress: number): number => 1 - (1 - progress) ** 3;

// Frame timestamps can predate the start of the animation (background tabs, throttled frames),
// so the raw ratio may be negative; unclamped, the cubic easing would blow the value up.
export function animationProgress(now: number, startedAt: number, durationMs: number): number {
  return Math.min(1, Math.max(0, (now - startedAt) / durationMs));
}

export function interpolate(from: number, to: number, progress: number): number {
  return from + (to - from) * easeOutCubic(progress);
}
