export type ToneStep = {
  frequency: number;
  durationMs: number;
  wave: OscillatorType;
  slideTo?: number;
  volume?: number;
};

export type SoundRecipe = {
  steps: ToneStep[];
  gapMs: number;
};
