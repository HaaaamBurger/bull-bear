import type { ActionCardType } from '../types';
import type { CardStrategy } from './card.types';
import { analystStrategy } from './strategies/analyst.strategy';
import { forecastStrategy } from './strategies/forecast.strategy';
import { hedgeStrategy } from './strategies/hedge.strategy';
import { insiderStrategy } from './strategies/insider.strategy';
import { leverageStrategy } from './strategies/leverage.strategy';

const STRATEGIES: CardStrategy[] = [
  analystStrategy,
  insiderStrategy,
  hedgeStrategy,
  leverageStrategy,
  forecastStrategy,
];

export function strategyFor(type: ActionCardType): CardStrategy {
  const strategy = STRATEGIES.find((candidate) => candidate.type === type);
  if (!strategy) throw new Error(`No strategy for card ${type}`);
  return strategy;
}

export function cardRequiresCompany(type: ActionCardType): boolean {
  return strategyFor(type).requiresCompany;
}
