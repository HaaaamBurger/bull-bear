import { useEffect, useRef, useState } from 'react';

export type PriceDirection = { direction: 'up' | 'down' | null; key: number };

export function usePriceDirection(price: number, identity: string): PriceDirection {
  const previous = useRef({ price, identity });
  const [state, setState] = useState<PriceDirection>({ direction: null, key: 0 });

  useEffect(() => {
    const last = previous.current;
    previous.current = { price, identity };
    if (last.identity !== identity || last.price === price) return;
    setState((current) => ({ direction: price > last.price ? 'up' : 'down', key: current.key + 1 }));
  }, [price, identity]);

  return state;
}
