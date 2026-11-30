import { ENVELOPE_ATTACK_S, ENVELOPE_FLOOR } from '@/shared/constants/sounds';
import type { SoundRecipe, ToneStep } from './sound.types';

const MS_PER_SECOND = 1000;
const DEFAULT_STEP_VOLUME = 1;

let context: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined' || typeof AudioContext === 'undefined') return null;
  context ??= new AudioContext();
  if (context.state === 'suspended') void context.resume();
  return context;
}

function scheduleTone(audio: AudioContext, step: ToneStep, startAt: number, volume: number) {
  const duration = step.durationMs / MS_PER_SECOND;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = step.wave;
  oscillator.frequency.setValueAtTime(step.frequency, startAt);
  if (step.slideTo) oscillator.frequency.exponentialRampToValueAtTime(step.slideTo, startAt + duration);
  const peak = volume * (step.volume ?? DEFAULT_STEP_VOLUME);
  gain.gain.setValueAtTime(ENVELOPE_FLOOR, startAt);
  gain.gain.exponentialRampToValueAtTime(peak, startAt + ENVELOPE_ATTACK_S);
  gain.gain.exponentialRampToValueAtTime(ENVELOPE_FLOOR, startAt + duration);
  oscillator.connect(gain).connect(audio.destination);
  oscillator.start(startAt);
  oscillator.stop(startAt + duration);
}

export function playRecipe(recipe: SoundRecipe, volume: number) {
  const audio = getContext();
  if (!audio) return;
  let offset = audio.currentTime;
  recipe.steps.forEach((step) => {
    scheduleTone(audio, step, offset, volume);
    offset += (step.durationMs + recipe.gapMs) / MS_PER_SECOND;
  });
}
