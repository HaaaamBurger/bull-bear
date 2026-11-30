import type { MarketMood, MarketPhase } from '@/game';

export const HUD_TEXTS = {
  cash: 'Готівка',
  cashFlow: 'Потік / міс',
  inflation: 'Інфляція',
  inflationHint:
    'Річна інфляція. Щомісяця на стільки дорожчають ваші витрати й життєві події, а зарплата — ні.',
  perYear: '/рік',
  interestRate: 'Ставка',
  interestRateHint:
    'Облікова ставка центробанку. Росте, коли інфляція висока: акції дешевшають (особливо в боргових компаніях), інфляція сповільнюється, а готівка приносить більше відсотків.',
  goal: 'Ціль',
  goalRemaining: 'Залишилось',
  goalThisMonth: 'за місяць',
  market: 'Ринок',
  finances: 'Фінанси',
  soundIcon: '♪',
  mutedIcon: '♪̸',
  soundOn: 'Увімкнути звук',
  soundOff: 'Вимкнути звук',
} as const;

export const CLOCK_TEXTS = {
  play: '▶',
  pause: '❚❚',
  playLabel: 'Запустити час',
  pauseLabel: 'Пауза (пробіл)',
  speedLabel: 'Швидкість',
  speedSuffix: 'x',
  daysToPayday: 'до зарплати',
  daysUnit: 'дн.',
  paused: 'ПАУЗА',
} as const;

export const PHASE_LABELS: Record<MarketPhase, string> = {
  BOOM: 'Бум',
  STABLE: 'Стабільність',
  RECESSION: 'Рецесія',
  CRASH: 'Обвал',
};

export const MOOD_LABELS: Record<MarketMood, string> = {
  BULLISH: 'Бичачий',
  NEUTRAL: 'Нейтральний',
  BEARISH: 'Ведмежий',
};

export const TOAST_TEXTS = {
  paydayTitle: 'Зарплата прийшла',
  salary: 'Зарплата',
  passive: 'Дивіденди й оренда',
  expenses: 'Витрати й кредити',
  taxes: 'Податок на дивіденди',
  cashInterest: 'Відсотки на готівку',
  earningsTitle: 'Звіт компанії з вашого портфеля',
} as const;
