import { absoluteTick, isLastTickOfMonth, nextClock, pickClock } from '../clock';
import { buildEarningsNews, isEarningsDue, reportEarnings } from '../market/earnings';
import { advanceMarketPhase, applyFundamentalShock, findSector, moveMarketTick } from '../market/market';
import { maybeGenerateNews } from '../news/generate';
import { dropExpiredNews } from '../news/impact';
import type { Rng } from '../random/rng';
import type { GameCatalog, GameClock, MarketState, NewsEvent, NewsState } from '../types';

export type MarketTickState = GameClock & {
  market: MarketState;
  news: NewsState;
  nextNewsSequence: number;
};

export function runMarketTick(state: MarketTickState, catalog: GameCatalog, rng: Rng): MarketTickState {
  const nowTick = absoluteTick(state);
  const context = {
    sectors: catalog.sectors,
    activeNews: state.news.active,
    clock: pickClock(state),
    nowTick,
  };
  const released = releaseScheduledNews(state, nowTick);
  const moved = {
    ...released,
    market: moveMarketTick(released.market, { ...context, activeNews: released.news.active }, rng),
  };
  const withEarnings = publishEarnings(moved, catalog, rng);
  const withNews = publishRandomNews(withEarnings, catalog, rng);
  const withPhase = isLastTickOfMonth(state)
    ? { ...withNews, market: advanceMarketPhase(withNews.market, rng) }
    : withNews;
  return { ...withPhase, ...nextClock(state), news: pruneNews(withPhase.news, nowTick) };
}

function publishEarnings(state: MarketTickState, catalog: GameCatalog, rng: Rng): MarketTickState {
  const due = state.market.companies.filter((company) => isEarningsDue(company, state));
  return due.reduce((current, company) => {
    const sector = findSector(catalog.sectors, company.sectorId);
    const outcome = reportEarnings(
      { company, sector, phase: current.market.phase, month: current.month },
      rng,
    );
    const news = buildEarningsNews({
      outcome,
      clock: pickClock(current),
      nowTick: absoluteTick(current),
      sequence: current.nextNewsSequence,
    });
    const companies = current.market.companies.map((candidate) =>
      candidate.id === company.id ? outcome.company : candidate,
    );
    return addNews({ ...current, market: { ...current.market, companies } }, news);
  }, state);
}

function publishRandomNews(state: MarketTickState, catalog: GameCatalog, rng: Rng): MarketTickState {
  const published = maybeGenerateNews(
    {
      templates: catalog.newsTemplates,
      companies: state.market.companies,
      sectors: catalog.sectors,
      clock: pickClock(state),
      nowTick: absoluteTick(state),
      sequence: state.nextNewsSequence,
    },
    rng,
  );
  if (!published) return state;
  const market = applyFundamentalShock(state.market, published.news, published.fundamentalShare);
  return addNews({ ...state, market }, published.news);
}

function releaseScheduledNews(state: MarketTickState, nowTick: number): MarketTickState {
  const due = state.news.scheduled.filter((item) => item.news.publishedTick <= nowTick);
  if (due.length === 0) return state;
  const remaining = state.news.scheduled.filter((item) => item.news.publishedTick > nowTick);
  const withoutDue = { ...state, news: { ...state.news, scheduled: remaining } };
  return due.reduce(
    (current, item) =>
      appendNews(
        { ...current, market: applyFundamentalShock(current.market, item.news, item.fundamentalShare) },
        item.news,
      ),
    withoutDue,
  );
}

function appendNews(state: MarketTickState, news: NewsEvent): MarketTickState {
  return {
    ...state,
    news: { ...state.news, active: [...state.news.active, news], history: [...state.news.history, news] },
  };
}

function addNews(state: MarketTickState, news: NewsEvent): MarketTickState {
  return { ...appendNews(state, news), nextNewsSequence: state.nextNewsSequence + 1 };
}

function pruneNews(news: NewsState, nowTick: number): NewsState {
  return { ...news, active: dropExpiredNews(news.active, nowTick) };
}
