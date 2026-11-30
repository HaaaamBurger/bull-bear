import { numberFormat } from './intlCache';

const CURRENCY = 'USD';
const PERCENT_FACTOR = 100;
const PERCENT_DECIMALS = 1;

const WHOLE_MONEY_OPTIONS: Intl.NumberFormatOptions = {
  style: 'currency',
  currency: CURRENCY,
  currencyDisplay: 'narrowSymbol',
  maximumFractionDigits: 0,
};
const PRECISE_MONEY_OPTIONS: Intl.NumberFormatOptions = {
  style: 'currency',
  currency: CURRENCY,
  currencyDisplay: 'narrowSymbol',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
};

export const formatMoney = (amount: number): string =>
  numberFormat('wholeMoney', WHOLE_MONEY_OPTIONS).format(amount);
export const formatPrice = (amount: number): string =>
  numberFormat('preciseMoney', PRECISE_MONEY_OPTIONS).format(amount);

export function formatSignedMoney(amount: number): string {
  const sign = amount > 0 ? '+' : '';
  return `${sign}${formatMoney(amount)}`;
}

export function formatSignedPercent(ratio: number): string {
  const sign = ratio > 0 ? '+' : '';
  return `${sign}${(ratio * PERCENT_FACTOR).toFixed(PERCENT_DECIMALS)}%`;
}

const RATE_DECIMALS = 2;

export function formatRate(ratio: number): string {
  return `${(ratio * PERCENT_FACTOR).toFixed(RATE_DECIMALS)}%`;
}

export function formatPercent(ratio: number): string {
  return `${(ratio * PERCENT_FACTOR).toFixed(PERCENT_DECIMALS)}%`;
}

const COMPACT_MONEY_OPTIONS: Intl.NumberFormatOptions = {
  style: 'currency',
  currency: CURRENCY,
  currencyDisplay: 'narrowSymbol',
  notation: 'compact',
  maximumFractionDigits: 1,
};

export const formatCompactMoney = (amount: number): string =>
  numberFormat('compactMoney', COMPACT_MONEY_OPTIONS).format(amount);

const RATIO_DECIMALS = 1;
export const formatRatio = (value: number): string => value.toFixed(RATIO_DECIMALS);

const INDEX_POINTS_OPTIONS: Intl.NumberFormatOptions = { minimumFractionDigits: 2, maximumFractionDigits: 2 };
export const formatIndexPoints = (value: number): string =>
  numberFormat('indexPoints', INDEX_POINTS_OPTIONS).format(value);
