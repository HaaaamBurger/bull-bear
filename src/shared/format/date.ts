import { dateFormat } from './intlCache';
import { GAME_START_MONTH_INDEX, GAME_START_YEAR, MONTHS_PER_YEAR } from '@/game';

const PAD_LENGTH = 2;
const SATURDAY = 6;
const SUNDAY = 0;

const DAY_FORMAT: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' };
const SHORT_DAY_FORMAT: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' };
const tradingDateCache = new Map<string, Date>();

function toCalendarMonth(month: number): { year: number; monthIndex: number } {
  const absolute = GAME_START_YEAR * MONTHS_PER_YEAR + GAME_START_MONTH_INDEX + month;
  return { year: Math.floor(absolute / MONTHS_PER_YEAR), monthIndex: absolute % MONTHS_PER_YEAR };
}

function isWeekend(date: Date): boolean {
  const weekday = date.getDay();
  return weekday === SATURDAY || weekday === SUNDAY;
}

function findTradingDate(month: number, tradingDay: number): Date {
  const { year, monthIndex } = toCalendarMonth(month);
  const date = new Date(year, monthIndex, 1);
  let remaining = tradingDay;
  while (isWeekend(date) || remaining > 0) {
    if (!isWeekend(date)) remaining -= 1;
    date.setDate(date.getDate() + 1);
  }
  return date;
}

export function tradingDate(month: number, day: number): Date {
  const key = `${month}:${day}`;
  const cached = tradingDateCache.get(key);
  if (cached) return cached;
  const date = findTradingDate(month, day);
  tradingDateCache.set(key, date);
  return date;
}

export function formatTradingDate(month: number, day: number): string {
  return dateFormat('day', DAY_FORMAT).format(tradingDate(month, day));
}

export function formatShortTradingDate(month: number, day: number): string {
  return dateFormat('shortDay', SHORT_DAY_FORMAT).format(tradingDate(month, day));
}

export function toChartDate(month: number, day: number): string {
  const date = tradingDate(month, day);
  const paddedMonth = String(date.getMonth() + 1).padStart(PAD_LENGTH, '0');
  const paddedDay = String(date.getDate()).padStart(PAD_LENGTH, '0');
  return `${date.getFullYear()}-${paddedMonth}-${paddedDay}`;
}
