import {
  ANALYST_ACCURACY,
  DEBT_SENSITIVITY,
  EARNINGS_SURPRISE_VOLATILITY,
  PHASE_EARNINGS_EFFECT,
  TICKS_PER_DAY,
} from '../../config';
import { findCompany, findSector } from '../../market/market';
import { daysToEarnings } from '../../market/valuation';
import { failure, success } from '../../result';
import type { Company, GameState } from '../../types';
import type { CardContext, CardStrategy } from '../card.types';
import { updateCards } from '../card-state';

function presetNoise(state: GameState, company: Company, noise: number): GameState {
  const companies = state.market.companies.map((candidate) =>
    candidate.id === company.id ? { ...candidate, presetEarningsNoise: noise } : candidate,
  );
  return { ...state, market: { ...state.market, companies } };
}

function willBeat(company: Company, context: CardContext, noise: number): boolean {
  const sector = findSector(context.catalog.sectors, company.sectorId);
  const phase = context.state.market.phase;
  const cycleEffect =
    PHASE_EARNINGS_EFFECT[phase] * DEBT_SENSITIVITY[company.debtLevel] * sector.phaseSensitivity;
  return cycleEffect + noise * EARNINGS_SURPRISE_VOLATILITY > 0;
}

export const analystStrategy: CardStrategy = {
  type: 'ANALYST',
  requiresCompany: true,
  play: (context) => {
    const company = findCompany(context.state.market, context.targetCompanyId ?? '');
    if (!company) return failure('UNKNOWN_COMPANY');
    const noise = company.presetEarningsNoise ?? context.rng.nextNormal();
    const isTruthful = context.rng.chance(ANALYST_ACCURACY);
    const predictedBeat = isTruthful === willBeat(company, context, noise);
    const expiresAtTick = context.nowTick + daysToEarnings(company, context.state) * TICKS_PER_DAY;
    const call = { companyId: company.id, predictedBeat, expiresAtTick };
    const state = updateCards(presetNoise(context.state, company, noise), (cards) => ({
      ...cards,
      analystCalls: [...cards.analystCalls.filter((existing) => existing.companyId !== company.id), call],
    }));
    return success({ state, outcome: { type: 'ANALYST', companyId: company.id, predictedBeat } });
  },
};
