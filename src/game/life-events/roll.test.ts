import { describe, expect, it } from 'vitest';
import type { LifeEvent } from '../types';
import { scaleLifeEvent } from './roll';

const LAWSUIT: LifeEvent = {
  id: 'lawsuit',
  type: 'EXPENSE',
  weight: 1,
  choices: [{ id: 'pay', effects: [{ kind: 'CASH', amount: -2000, netWorthShare: 0.1 }] }],
};

const NEWBORN: LifeEvent = {
  id: 'newborn',
  type: 'EXPENSE',
  weight: 1,
  choices: [
    {
      id: 'accept',
      effects: [{ kind: 'ADD_EXPENSE', expense: { id: 'child', nameKey: 'child', amount: 500 } }],
    },
  ],
};

describe('scaleLifeEvent', () => {
  it('inflates the base cost for a modest player', () => {
    const scaled = scaleLifeEvent(LAWSUIT, { priceLevel: 1.5, netWorth: 5000 });
    expect(scaled.choices[0]?.effects).toEqual([{ kind: 'CASH', amount: -3000 }]);
  });

  it('charges a share of net worth for a wealthy player', () => {
    const scaled = scaleLifeEvent(LAWSUIT, { priceLevel: 1, netWorth: 80_000 });
    expect(scaled.choices[0]?.effects).toEqual([{ kind: 'CASH', amount: -8000 }]);
  });

  it('ignores negative net worth', () => {
    const scaled = scaleLifeEvent(LAWSUIT, { priceLevel: 1, netWorth: -50_000 });
    expect(scaled.choices[0]?.effects).toEqual([{ kind: 'CASH', amount: -2000 }]);
  });

  it('inflates recurring expenses added by the event', () => {
    const scaled = scaleLifeEvent(NEWBORN, { priceLevel: 1.2, netWorth: 0 });
    expect(scaled.choices[0]?.effects[0]).toMatchObject({ expense: { amount: 600 } });
  });

  it('leaves opportunities untouched', () => {
    const opportunity: LifeEvent = { ...LAWSUIT, type: 'OPPORTUNITY' };
    expect(scaleLifeEvent(opportunity, { priceLevel: 2, netWorth: 1_000_000 })).toBe(opportunity);
  });
});
