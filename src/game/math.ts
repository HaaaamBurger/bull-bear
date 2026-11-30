const CENTS_FACTOR = 100;

export const roundMoney = (amount: number): number => Math.round(amount * CENTS_FACTOR) / CENTS_FACTOR;
export const sumBy = <T>(items: readonly T[], valueOf: (item: T) => number): number =>
  items.reduce((sum, item) => sum + valueOf(item), 0);
export const average = (values: readonly number[]): number =>
  values.length === 0 ? 0 : sumBy(values, (value) => value) / values.length;
export const positiveModulo = (value: number, divisor: number): number =>
  ((value % divisor) + divisor) % divisor;
