import { useEffect, useState } from 'react';
import type { Profession } from '@/game';
import { SHUFFLE_DURATION_MS, SHUFFLE_STEP_MS } from './roleReveal.constants';

export type RoleShuffle = {
  isRevealed: boolean;
  shownProfessionId: string;
};

export function useRoleShuffle(professions: Profession[], finalProfessionId: string): RoleShuffle {
  const [step, setStep] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const shuffle = setInterval(() => setStep((current) => current + 1), SHUFFLE_STEP_MS);
    const reveal = setTimeout(() => {
      clearInterval(shuffle);
      setIsRevealed(true);
    }, SHUFFLE_DURATION_MS);
    return () => {
      clearInterval(shuffle);
      clearTimeout(reveal);
    };
  }, []);

  const shuffledId = professions[step % professions.length]?.id ?? finalProfessionId;
  return { isRevealed, shownProfessionId: isRevealed ? finalProfessionId : shuffledId };
}
