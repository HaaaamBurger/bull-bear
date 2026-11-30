export type Rng = {
  nextFloat: () => number;
  nextInRange: (min: number, max: number) => number;
  nextInt: (minInclusive: number, maxInclusive: number) => number;
  nextNormal: () => number;
  pick: <T>(items: readonly T[]) => T;
  pickWeighted: <T>(items: readonly T[], weightOf: (item: T) => number) => T;
  chance: (probability: number) => boolean;
  getState: () => number;
};

const UINT32_RANGE = 4294967296;
const MULBERRY_INCREMENT = 0x6d2b79f5;

export function createRng(initialState: number): Rng {
  let state = initialState >>> 0;

  const nextFloat = (): number => {
    state = (state + MULBERRY_INCREMENT) >>> 0;
    let mixed = state;
    mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / UINT32_RANGE;
  };

  const nextInRange = (min: number, max: number): number => min + nextFloat() * (max - min);
  const nextInt = (min: number, max: number): number => Math.floor(nextInRange(min, max + 1));

  return {
    nextFloat,
    nextInRange,
    nextInt,
    nextNormal: () => boxMullerNormal(nextFloat),
    pick: (items) => pickItem(items, nextInt(0, items.length - 1)),
    pickWeighted: (items, weightOf) => pickWeightedItem(items, weightOf, nextFloat()),
    chance: (probability) => nextFloat() < probability,
    getState: () => state,
  };
}

function boxMullerNormal(nextFloat: () => number): number {
  const u1 = Math.max(nextFloat(), Number.EPSILON);
  const u2 = nextFloat();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

function pickItem<T>(items: readonly T[], index: number): T {
  const item = items[index];
  if (item === undefined) throw new Error('Cannot pick from an empty list.');
  return item;
}

function pickWeightedItem<T>(items: readonly T[], weightOf: (item: T) => number, roll: number): T {
  const totalWeight = items.reduce((sum, item) => sum + weightOf(item), 0);
  let threshold = roll * totalWeight;
  for (const item of items) {
    threshold -= weightOf(item);
    if (threshold < 0) return item;
  }
  return pickItem(items, items.length - 1);
}
