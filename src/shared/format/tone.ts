export type ValueTone = 'up' | 'down' | 'flat';

export function toneOf(value: number): ValueTone {
  if (value > 0) return 'up';
  if (value < 0) return 'down';
  return 'flat';
}
