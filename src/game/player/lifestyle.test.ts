import { describe, expect, it } from 'vitest';
import { DEFAULT_CATALOG } from '@/data';
import { buildGame, buildPlayer } from '../testing/fixtures';
import type { LifeEvent } from '../types';
import { totalExpenses } from './finance';
import { changeLifestyle, lifeEventWeight, lifestyleAdjustment, livingExpenses } from './lifestyle';
import { settleMonth } from './monthly-cash';

const expenseEvent: LifeEvent = { id: 'bill', type: 'EXPENSE', weight: 2, choices: [] };
const dealEvent: LifeEvent = { id: 'deal', type: 'OPPORTUNITY', weight: 2, choices: [] };

describe('lifestyle', () => {
  it('cuts living expenses by 15% when frugal', () => {
    const player = buildPlayer({ lifestyle: 'FRUGAL' });
    expect(livingExpenses(player)).toBe(850);
    expect(lifestyleAdjustment(player)).toBe(-150);
  });

  it('raises living expenses by 25% when lavish and counts it in total expenses', () => {
    const player = buildPlayer({ lifestyle: 'LAVISH' });
    expect(livingExpenses(player)).toBe(1250);
    expect(totalExpenses(player)).toBe(1250 + 200);
  });

  it('charges the lifestyle-adjusted expenses at the monthly settlement', () => {
    const player = buildPlayer({ lifestyle: 'FRUGAL' });
    const { settlement } = settleMonth(player, buildGame().market, 0);
    expect(settlement.livingExpenses).toBe(850);
  });

  it('makes expense events likelier when frugal and rarer when lavish', () => {
    expect(lifeEventWeight(expenseEvent, 'FRUGAL')).toBe(3);
    expect(lifeEventWeight(expenseEvent, 'LAVISH')).toBe(1);
    expect(lifeEventWeight(dealEvent, 'FRUGAL')).toBe(2);
  });

  it('switches the lifestyle of the player', () => {
    const result = changeLifestyle(buildGame(), 'LAVISH');
    if (!result.ok) throw new Error(result.error);
    expect(result.value.player.lifestyle).toBe('LAVISH');
    expect(DEFAULT_CATALOG.deals.length).toBeGreaterThan(0);
  });
});
