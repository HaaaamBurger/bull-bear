import { describe, expect, it } from 'vitest';
import { BOARD_SEAT_STAKE, BUYBACK_SHARE, DIVIDEND_RAISE_STEP } from '../config';
import { findCompany } from '../market/market';
import { buildGame, withPlayer } from '../testing/fixtures';
import type { GameState } from '../types';
import { approvalChance, hasBoardSeat, monthsUntilNextVote, proposeToBoard } from './board';

const COMPANY_ID = 'dron';

function withStake(state: GameState, stake: number): GameState {
  const company = findCompany(state.market, COMPANY_ID)!;
  const quantity = Math.ceil(company.sharesOutstanding * stake);
  return withPlayer(state, { holdings: [{ companyId: COMPANY_ID, quantity, averagePrice: company.price }] });
}

function unwrap<T>(result: { ok: true; value: T } | { ok: false; error: string }): T {
  if (!result.ok) throw new Error(result.error);
  return result.value;
}

describe('board of directors', () => {
  const game = buildGame();
  const company = findCompany(game.market, COMPANY_ID)!;

  it('gives a seat only from the threshold stake', () => {
    expect(hasBoardSeat(withStake(game, BOARD_SEAT_STAKE / 2).player, company)).toBe(false);
    expect(hasBoardSeat(withStake(game, BOARD_SEAT_STAKE).player, company)).toBe(true);
  });

  it('rejects proposals from players without a seat', () => {
    expect(proposeToBoard(game, { companyId: COMPANY_ID, proposal: 'BUYBACK' })).toEqual({
      ok: false,
      error: 'NOT_ON_BOARD',
    });
  });

  it('always passes with a controlling stake', () => {
    expect(approvalChance(0.6)).toBe(1);
    expect(approvalChance(0.2)).toBeLessThan(1);
  });

  it('raises the payout ratio when a dividend motion passes', () => {
    const voted = unwrap(
      proposeToBoard(withStake(game, 0.6), { companyId: COMPANY_ID, proposal: 'RAISE_DIVIDEND' }),
    );
    expect(findCompany(voted.market, COMPANY_ID)!.payoutRatio).toBeCloseTo(
      company.payoutRatio + DIVIDEND_RAISE_STEP,
    );
    expect(voted.news.history.at(-1)).toMatchObject({ target: { kind: 'COMPANY', companyId: COMPANY_ID } });
    expect(voted.notices.at(-1)).toMatchObject({ kind: 'BOARD_VOTE', isApproved: true });
  });

  it('retires shares and lifts earnings per share on a buyback', () => {
    const voted = unwrap(
      proposeToBoard(withStake(game, 0.6), { companyId: COMPANY_ID, proposal: 'BUYBACK' }),
    );
    const updated = findCompany(voted.market, COMPANY_ID)!;
    expect(updated.sharesOutstanding).toBe(Math.round(company.sharesOutstanding * (1 - BUYBACK_SHARE)));
    expect(updated.eps).toBeGreaterThan(company.eps);
  });

  it('allows one vote per quarter', () => {
    const voted = unwrap(
      proposeToBoard(withStake(game, 0.6), { companyId: COMPANY_ID, proposal: 'BUYBACK' }),
    );
    expect(monthsUntilNextVote(voted.player, COMPANY_ID, voted.month)).toBeGreaterThan(0);
    expect(proposeToBoard(voted, { companyId: COMPANY_ID, proposal: 'BUYBACK' })).toEqual({
      ok: false,
      error: 'BOARD_COOLDOWN',
    });
  });
});
