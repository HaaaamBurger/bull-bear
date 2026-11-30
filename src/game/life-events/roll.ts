import { LIFE_EVENT_PROBABILITY } from '../config';
import { roundMoney } from '../math';
import { netWorth } from '../player/finance';
import type { Rng } from '../random/rng';
import type { GameState, LifeEvent, LifeEventChoice, LifeEventEffect } from '../types';

export type EventScale = {
  priceLevel: number;
  netWorth: number;
};

export function rollLifeEvent(state: GameState, events: LifeEvent[], rng: Rng): LifeEvent | null {
  if (events.length === 0 || !rng.chance(LIFE_EVENT_PROBABILITY)) return null;
  const event = rng.pickWeighted(events, (candidate) => candidate.weight);
  return scaleLifeEvent(event, eventScaleOf(state));
}

export function eventScaleOf(state: GameState): EventScale {
  return {
    priceLevel: state.economy.priceLevel,
    netWorth: netWorth(state.player, state.market.companies),
  };
}

export function scaleLifeEvent(event: LifeEvent, scale: EventScale): LifeEvent {
  if (event.type !== 'EXPENSE') return event;
  return { ...event, choices: event.choices.map((choice) => scaleChoice(choice, scale)) };
}

function scaleChoice(choice: LifeEventChoice, scale: EventScale): LifeEventChoice {
  return { ...choice, effects: choice.effects.map((effect) => scaleEffect(effect, scale)) };
}

function scaleEffect(effect: LifeEventEffect, scale: EventScale): LifeEventEffect {
  if (effect.kind === 'CASH') return { kind: 'CASH', amount: scaledCashAmount(effect, scale) };
  if (effect.kind !== 'ADD_EXPENSE') return effect;
  const amount = roundMoney(effect.expense.amount * scale.priceLevel);
  return { ...effect, expense: { ...effect.expense, amount } };
}

function scaledCashAmount(effect: Extract<LifeEventEffect, { kind: 'CASH' }>, scale: EventScale): number {
  const inflated = Math.abs(effect.amount) * scale.priceLevel;
  const wealthBased = Math.max(0, scale.netWorth) * (effect.netWorthShare ?? 0);
  return roundMoney(Math.sign(effect.amount) * Math.max(inflated, wealthBased));
}
