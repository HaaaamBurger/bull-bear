import { useEffect } from 'react';
import { useActiveGame } from '@/store/hooks';

const PHASE_ATTRIBUTE = 'phase';

export function usePhaseAmbient() {
  const { phase } = useActiveGame().market;
  useEffect(() => {
    document.documentElement.dataset[PHASE_ATTRIBUTE] = phase;
    return () => {
      delete document.documentElement.dataset[PHASE_ATTRIBUTE];
    };
  }, [phase]);
}
