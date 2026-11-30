import {
  INSIDER_DELAY_DAYS,
  INSIDER_FINE,
  INSIDER_FINE_CHANCE,
  INSIDER_FUNDAMENTAL_SHARE,
  INSIDER_HALF_LIFE_DAYS,
  INSIDER_IMPACT,
  INSIDER_POSITIVE_CHANCE,
  INSIDER_TEMPLATES,
  NEWS_ID_PREFIX,
  TICKS_PER_DAY,
} from '../../config';
import { clockFromAbsoluteTick } from '../../clock';
import { findCompany } from '../../market/market';
import { roundMoney } from '../../math';
import { failure, success } from '../../result';
import type { GameState, NewsEvent } from '../../types';
import type { CardContext, CardStrategy } from '../card.types';
import { updateCards } from '../card-state';

type InsiderPlan = { companyId: string; isPositive: boolean; delayDays: number; impact: number };

function buildInsiderNews(plan: InsiderPlan, context: CardContext): NewsEvent {
  const publishedTick = context.nowTick + plan.delayDays * TICKS_PER_DAY;
  const clock = clockFromAbsoluteTick(publishedTick);
  return {
    id: `${NEWS_ID_PREFIX}${context.state.nextNewsSequence}`,
    templateId: plan.isPositive ? INSIDER_TEMPLATES.positive : INSIDER_TEMPLATES.negative,
    tone: plan.isPositive ? 'POSITIVE' : 'NEGATIVE',
    target: { kind: 'COMPANY', companyId: plan.companyId },
    impact: plan.impact,
    halfLifeDays: INSIDER_HALF_LIFE_DAYS,
    publishedMonth: clock.month,
    publishedDay: clock.day,
    publishedTick,
    earnings: null,
  };
}

function scheduleNews(state: GameState, news: NewsEvent): GameState {
  const scheduled = [...state.news.scheduled, { news, fundamentalShare: INSIDER_FUNDAMENTAL_SHARE }];
  return { ...state, news: { ...state.news, scheduled }, nextNewsSequence: state.nextNewsSequence + 1 };
}

function chargeFine(state: GameState, fine: number): GameState {
  return { ...state, player: { ...state.player, cash: roundMoney(state.player.cash - fine) } };
}

export const insiderStrategy: CardStrategy = {
  type: 'INSIDER',
  requiresCompany: true,
  play: (context) => {
    const company = findCompany(context.state.market, context.targetCompanyId ?? '');
    if (!company) return failure('UNKNOWN_COMPANY');
    const isPositive = context.rng.chance(INSIDER_POSITIVE_CHANCE);
    const magnitude = context.rng.nextInRange(INSIDER_IMPACT.min, INSIDER_IMPACT.max);
    const plan = {
      companyId: company.id,
      isPositive,
      delayDays: context.rng.nextInt(INSIDER_DELAY_DAYS.min, INSIDER_DELAY_DAYS.max),
      impact: isPositive ? magnitude : -magnitude,
    };
    const fine = context.rng.chance(INSIDER_FINE_CHANCE) ? INSIDER_FINE : 0;
    const news = buildInsiderNews(plan, context);
    const tip = { companyId: company.id, isPositive, revealTick: news.publishedTick };
    const withTip = updateCards(scheduleNews(context.state, news), (cards) => ({
      ...cards,
      insiderTips: [...cards.insiderTips, tip],
    }));
    const { delayDays } = plan;
    return success({
      state: chargeFine(withTip, fine),
      outcome: { type: 'INSIDER', companyId: company.id, isPositive, delayDays, fine },
    });
  },
};
