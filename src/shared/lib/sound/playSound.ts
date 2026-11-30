import { MASTER_VOLUME, SOUND_RECIPES, type SoundName } from '@/shared/constants/sounds';
import { useSoundSettings } from './soundSettings.store';
import { playRecipe } from './synth';

export function playSound(name: SoundName) {
  if (useSoundSettings.getState().isMuted) return;
  playRecipe(SOUND_RECIPES[name], MASTER_VOLUME);
}
