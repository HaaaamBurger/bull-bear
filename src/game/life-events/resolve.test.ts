import { describe, expect, it } from 'vitest';
import { DEALS } from '@/data/deals';
import { LIFE_EVENTS } from '@/data/life-events';
import { buildGame, withPlayer } from '../testing/fixtures';
import { resolveLifeEvent } from './resolve';

const apartment = DEALS.find((event) => event.id === 'rental-apartment')!;
const carRepair = LIFE_EVENTS.find((event) => event.id === 'car-repair')!;

describe('resolveLifeEvent', () => {
  it('applies every effect of the chosen option and clears the event', () => {
    const game = withPlayer(buildGame({ pendingLifeEvent: apartment }), { cash: 10_000 });
    const result = resolveLifeEvent(game, 'buy');
    if (!result.ok) throw new Error(result.error);
    expect(result.value.pendingLifeEvent).toBeNull();
    expect(result.value.player.cash).toBe(2000);
    expect(result.value.player.otherAssets).toHaveLength(1);
    expect(
      result.value.player.liabilities.some((liability) => liability.id.startsWith('rental-mortgage')),
    ).toBe(true);
  });

  it('refuses an optional deal the player cannot afford', () => {
    const game = withPlayer(buildGame({ pendingLifeEvent: apartment }), { cash: 100 });
    expect(resolveLifeEvent(game, 'buy')).toEqual({ ok: false, error: 'INSUFFICIENT_FUNDS' });
  });

  it('forces mandatory expenses even into negative cash', () => {
    const game = withPlayer(buildGame({ pendingLifeEvent: carRepair }), { cash: 100 });
    const result = resolveLifeEvent(game, 'pay');
    expect(result.ok && result.value.player.cash).toBe(-1100);
  });

  it('fails without a pending event', () => {
    expect(resolveLifeEvent(buildGame(), 'buy')).toEqual({ ok: false, error: 'NO_PENDING_EVENT' });
  });
});
