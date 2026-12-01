import type { DebtLevel, Valuation } from '@/game';

export const COMPANY_TEXTS = {
  ownedShares: 'У вас',
  sharesUnit: 'акц.',
  profit: 'P/L',
  monthlyDividend: 'дивіденди / міс',
  buy: 'Купити',
  sell: 'Продати',
  noSelection: 'Оберіть компанію зі списку',
  dayChange: 'за день',
  averagePriceLine: 'моя ціна',
} as const;

export const METRIC_TEXTS = {
  pe: {
    label: 'P/E',
    hint: 'Ціна ÷ прибуток на акцію. Скільки років компанія «окуповує» свою ціну. Менше норми — дешево.',
  },
  normalPe: 'норма',
  eps: {
    label: 'Прибуток / акцію',
    hint: 'Річний прибуток компанії на одну акцію (EPS). Від нього залежать дивіденди і справедлива ціна.',
  },
  growth: 'ріст',
  perYear: '/рік',
  dividend: {
    label: 'Дивіденд / рік',
    hint: 'Скільки компанія платить на одну акцію за рік. Виплачується щомісяця. Не падає разом із ціною.',
  },
  yield: 'дохідність',
  marketCap: { label: 'Капіталізація', hint: 'Скільки коштує вся компанія: ціна × кількість акцій.' },
  debt: { label: 'Борг', hint: 'Компанії з великим боргом сильніше страждають у кризу.' },
  earnings: {
    label: 'Наступний звіт',
    hint: 'Раз на квартал компанія звітує про прибуток. Краще за прогноз — ціна росте, гірше — падає.',
  },
  inDays: 'через',
  daysUnit: 'дн.',
  lastSurprise: 'минулий',
  vsForecast: 'до прогнозу',
} as const;

export const VALUATION_LABELS: Record<Valuation, string> = {
  CHEAP: 'Дешева',
  FAIR: 'Справедлива ціна',
  EXPENSIVE: 'Дорога',
};

export const DEBT_LABELS: Record<DebtLevel, string> = {
  LOW: 'Низький',
  MEDIUM: 'Середній',
  HIGH: 'Високий',
};

export const VERDICT_TEXTS = {
  highDividend: 'Високі дивіденди',
  noDividend: 'Без дивідендів',
  fastGrowth: 'Швидко росте',
  shrinking: 'Прибуток падає',
  highDebt: 'Великий борг',
} as const;

export const TRADE_TEXTS = {
  buyTitle: 'Купівля',
  sellTitle: 'Продаж',
  quantity: 'Кількість акцій',
  max: 'Макс',
  price: 'Ціна',
  gross: 'Сума',
  commission: 'Комісія',
  capitalGainsTax: 'Податок на прибуток',
  total: 'Разом',
  cashAfter: 'Готівка після',
  confirmBuy: 'Підтвердити купівлю',
  confirmSell: 'Підтвердити продаж',
  cancel: 'Скасувати',
  impactTitle: 'Як це вплине',
  passiveChange: 'Пасивний дохід',
  perMonth: '/міс',
  realizedProfit: 'Прибуток з угоди',
  averagePrice: 'Середня ціна виконання',
  priceMove: 'Ціна після угоди',
  ownership: 'Частка в компанії',
  boardSeatHint: 'Від {threshold} — місце в раді директорів',
  arrow: '→',
} as const;

export const QUICK_AMOUNTS = [
  { label: '25%', fraction: 0.25 },
  { label: '50%', fraction: 0.5 },
  { label: 'Макс', fraction: 1 },
] as const;

export const BOARD_TEXTS = {
  title: 'Рада директорів',
  stake: 'Ваша частка',
  seatProgress: 'До місця в раді',
  noSeatHint: (threshold: string) =>
    `Зберіть ${threshold} акцій компанії, щоб отримати місце в раді й голосувати.`,
  seatHint: 'У вас є місце в раді. Раз на квартал можна винести питання на голосування.',
  approvalChance: (chance: string) => `Шанс, що рада підтримає: ${chance}`,
  cooldown: (months: number) => `Наступне голосування через ${months} міс.`,
  proposals: {
    RAISE_DIVIDEND: 'Підняти дивіденди: +10% прибутку йде акціонерам, але компанія росте трохи повільніше',
    BUYBACK: 'Викуп акцій: компанія гасить 5% акцій, прибуток на акцію зростає',
  },
  actions: {
    RAISE_DIVIDEND: 'Підняти дивіденди',
    BUYBACK: 'Викуп акцій',
  },
} as const;

export const DRIVER_TEXTS = {
  title: (days: number) => `Чому ціна змінилась за ${days} дн.`,
  phase: (phase: string) => `Фаза ринку: ${phase}`,
  undervalued: 'Акція дешевша за справедливу ціну — її підтягує вгору',
  overvalued: 'Акція дорожча за справедливу ціну — її тягне вниз',
  noise: 'Випадкові коливання ринку',
  quiet: 'Ціна майже не рухалась',
} as const;
