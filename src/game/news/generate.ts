import { NEWS_ID_PREFIX, NEWS_PER_MONTH, TICKS_PER_MONTH } from '../config';
import type { Rng } from '../random/rng';
import type { Company, GameClock, NewsEvent, NewsTarget, NewsTemplate, Sector } from '../types';

export type NewsGenerationContext = {
  templates: NewsTemplate[];
  companies: Company[];
  sectors: Sector[];
  clock: GameClock;
  nowTick: number;
  sequence: number;
};

export type PublishedNews = {
  news: NewsEvent;
  fundamentalShare: number;
};

export function maybeGenerateNews(context: NewsGenerationContext, rng: Rng): PublishedNews | null {
  if (!rng.chance(NEWS_PER_MONTH / TICKS_PER_MONTH)) return null;
  const template = rng.pickWeighted(context.templates, (candidate) => candidate.weight);
  return { news: createNewsEvent(template, context, rng), fundamentalShare: template.fundamentalShare };
}

function createNewsEvent(template: NewsTemplate, context: NewsGenerationContext, rng: Rng): NewsEvent {
  const target = pickTarget(template, context, rng);
  return {
    id: `${NEWS_ID_PREFIX}${context.sequence}`,
    templateId: template.id,
    tone: template.tone,
    target,
    impact: rng.nextInRange(template.impactMin, template.impactMax),
    halfLifeDays: template.halfLifeDays,
    publishedMonth: context.clock.month,
    publishedDay: context.clock.day,
    publishedTick: context.nowTick,
    earnings: null,
  };
}

function pickTarget(template: NewsTemplate, context: NewsGenerationContext, rng: Rng): NewsTarget {
  if (template.targetKind === 'COMPANY')
    return { kind: 'COMPANY', companyId: rng.pick(context.companies).id };
  if (template.targetKind === 'SECTOR') return { kind: 'SECTOR', sectorId: rng.pick(context.sectors).id };
  return { kind: 'MARKET' };
}
