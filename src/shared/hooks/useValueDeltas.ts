import { useEffect, useRef, useState } from 'react';

const DELTA_LIFETIME_MS = 1600;

export type ValueDelta = { id: number; amount: number };

export function useValueDeltas(value: number, minimumChange: number): ValueDelta[] {
  const [deltas, setDeltas] = useState<ValueDelta[]>([]);
  const previous = useRef(value);
  const nextId = useRef(0);

  useEffect(() => {
    const amount = value - previous.current;
    previous.current = value;
    if (Math.abs(amount) < minimumChange) return;
    const id = (nextId.current += 1);
    setDeltas((current) => [...current, { id, amount }]);
    const timer = setTimeout(
      () => setDeltas((current) => current.filter((delta) => delta.id !== id)),
      DELTA_LIFETIME_MS,
    );
    return () => clearTimeout(timer);
  }, [value, minimumChange]);

  return deltas;
}
