import {
  ECONOMY_NEWS_HALF_LIFE_DAYS,
  INFLATION_ALERT_ABOVE,
  INFLATION_COOLING_BELOW,
  INFLATION_COOLING_TEMPLATE_ID,
  INFLATION_HIGH_TEMPLATE_ID,
  INFLATION_NEWS_IMPACT,
  NEWS_ID_PREFIX,
  RATE_CUT_TEMPLATE_ID,
  RATE_HIKE_TEMPLATE_ID,
  RATE_NEWS_IMPACT_PER_CHANGE,
} from '../config';
import { absoluteTick } from '../clock';
import type { GameState, NewsEvent, NewsTone } from '../types';

export type EconomyNewsDraft = {
  templateId: string;
  tone: NewsTone;
  impact: number;
};

export function rateChangeNews(previousRate: number, nextRate: number): EconomyNewsDraft | null {
  const change = nextRate - previousRate;
  if (change === 0) return null;
  const isHike = change > 0;
  return {
    templateId: isHike ? RATE_HIKE_TEMPLATE_ID : RATE_CUT_TEMPLATE_ID,
    tone: isHike ? 'NEGATIVE' : 'POSITIVE',
    impact: -change * RATE_NEWS_IMPACT_PER_CHANGE,
  };
}

export function inflationNews(previousRate: number, nextRate: number): EconomyNewsDraft | null {
  if (previousRate <= INFLATION_ALERT_ABOVE && nextRate > INFLATION_ALERT_ABOVE) {
    return { templateId: INFLATION_HIGH_TEMPLATE_ID, tone: 'NEGATIVE', impact: -INFLATION_NEWS_IMPACT };
  }
  if (previousRate >= INFLATION_COOLING_BELOW && nextRate < INFLATION_COOLING_BELOW) {
    return { templateId: INFLATION_COOLING_TEMPLATE_ID, tone: 'POSITIVE', impact: INFLATION_NEWS_IMPACT };
  }
  return null;
}

function buildEconomyNews(state: GameState, draft: EconomyNewsDraft): NewsEvent {
  return {
    id: `${NEWS_ID_PREFIX}${state.nextNewsSequence}`,
    templateId: draft.templateId,
    tone: draft.tone,
    target: { kind: 'MARKET' },
    impact: draft.impact,
    halfLifeDays: ECONOMY_NEWS_HALF_LIFE_DAYS,
    publishedMonth: state.month,
    publishedDay: state.day,
    publishedTick: absoluteTick(state),
    earnings: null,
  };
}

export function publishEconomyNews(state: GameState, draft: EconomyNewsDraft | null): GameState {
  if (!draft) return state;
  const news = buildEconomyNews(state, draft);
  return {
    ...state,
    news: { ...state.news, active: [...state.news.active, news], history: [...state.news.history, news] },
    nextNewsSequence: state.nextNewsSequence + 1,
  };
}
