import { NOTE } from '@/shared/lib/sound/notes';
import type { SoundRecipe } from '@/shared/lib/sound/sound.types';

export const SOUND_NAMES = [
  'click',
  'toggle',
  'buy',
  'sell',
  'payday',
  'news',
  'earningsBeat',
  'earningsMiss',
  'lifeEvent',
  'error',
  'victory',
  'defeat',
  'cardPlay',
  'cardDraw',
] as const;

export type SoundName = (typeof SOUND_NAMES)[number];

export const MASTER_VOLUME = 0.18;
export const ENVELOPE_ATTACK_S = 0.005;
export const ENVELOPE_FLOOR = 0.0001;

export const SOUND_RECIPES: Record<SoundName, SoundRecipe> = {
  cardPlay: {
    gapMs: 0,
    steps: [
      { frequency: NOTE.C4, durationMs: 60, wave: 'triangle', slideTo: NOTE.C5 },
      { frequency: NOTE.G5, durationMs: 140, wave: 'square', volume: 0.6 },
    ],
  },
  cardDraw: {
    gapMs: 20,
    steps: [
      { frequency: NOTE.E5, durationMs: 50, wave: 'triangle' },
      { frequency: NOTE.A5, durationMs: 50, wave: 'triangle' },
      { frequency: NOTE.E6, durationMs: 120, wave: 'triangle' },
    ],
  },
  click: { gapMs: 0, steps: [{ frequency: NOTE.A5, durationMs: 35, wave: 'square', volume: 0.35 }] },
  toggle: {
    gapMs: 0,
    steps: [
      { frequency: NOTE.E5, durationMs: 40, wave: 'square', volume: 0.3 },
      { frequency: NOTE.A5, durationMs: 50, wave: 'square', volume: 0.3 },
    ],
  },
  buy: {
    gapMs: 10,
    steps: [
      { frequency: NOTE.C5, durationMs: 60, wave: 'square' },
      { frequency: NOTE.E5, durationMs: 60, wave: 'square' },
      { frequency: NOTE.G5, durationMs: 110, wave: 'square' },
    ],
  },
  sell: {
    gapMs: 10,
    steps: [
      { frequency: NOTE.G5, durationMs: 60, wave: 'triangle' },
      { frequency: NOTE.E5, durationMs: 60, wave: 'triangle' },
      { frequency: NOTE.C5, durationMs: 110, wave: 'triangle' },
    ],
  },
  payday: {
    gapMs: 15,
    steps: [
      { frequency: NOTE.E6, durationMs: 50, wave: 'square', volume: 0.6 },
      { frequency: NOTE.C6, durationMs: 50, wave: 'square', volume: 0.6 },
      { frequency: NOTE.E6, durationMs: 50, wave: 'square', volume: 0.6 },
      { frequency: NOTE.G5, durationMs: 60, wave: 'triangle' },
      { frequency: NOTE.C6, durationMs: 220, wave: 'triangle' },
    ],
  },
  news: {
    gapMs: 30,
    steps: [
      { frequency: NOTE.A5, durationMs: 45, wave: 'sine', volume: 0.5 },
      { frequency: NOTE.E5, durationMs: 70, wave: 'sine', volume: 0.5 },
    ],
  },
  earningsBeat: {
    gapMs: 10,
    steps: [
      { frequency: NOTE.C5, durationMs: 70, wave: 'square' },
      { frequency: NOTE.E5, durationMs: 70, wave: 'square' },
      { frequency: NOTE.G5, durationMs: 70, wave: 'square' },
      { frequency: NOTE.C6, durationMs: 180, wave: 'square' },
    ],
  },
  earningsMiss: {
    gapMs: 10,
    steps: [
      { frequency: NOTE.E4, durationMs: 120, wave: 'sawtooth', volume: 0.5 },
      { frequency: NOTE.C4, durationMs: 260, wave: 'sawtooth', volume: 0.5, slideTo: NOTE.G3 },
    ],
  },
  lifeEvent: {
    gapMs: 60,
    steps: [
      { frequency: NOTE.A4, durationMs: 90, wave: 'square', volume: 0.5 },
      { frequency: NOTE.A4, durationMs: 90, wave: 'square', volume: 0.5 },
      { frequency: NOTE.D5, durationMs: 180, wave: 'square', volume: 0.5 },
    ],
  },
  error: { gapMs: 0, steps: [{ frequency: NOTE.C3, durationMs: 160, wave: 'square', volume: 0.5 }] },
  victory: {
    gapMs: 20,
    steps: [
      { frequency: NOTE.C5, durationMs: 120, wave: 'square' },
      { frequency: NOTE.E5, durationMs: 120, wave: 'square' },
      { frequency: NOTE.G5, durationMs: 120, wave: 'square' },
      { frequency: NOTE.C6, durationMs: 200, wave: 'square' },
      { frequency: NOTE.G5, durationMs: 120, wave: 'square' },
      { frequency: NOTE.C6, durationMs: 420, wave: 'square' },
    ],
  },
  defeat: {
    gapMs: 40,
    steps: [
      { frequency: NOTE.G4, durationMs: 200, wave: 'triangle' },
      { frequency: NOTE.F4, durationMs: 200, wave: 'triangle' },
      { frequency: NOTE.E4, durationMs: 200, wave: 'triangle' },
      { frequency: NOTE.C4, durationMs: 600, wave: 'triangle', slideTo: NOTE.C3 },
    ],
  },
};
