import type { NewsTemplate } from '@/game/types';

type TemplateRow = [
  id: string,
  targetKind: NewsTemplate['targetKind'],
  tone: NewsTemplate['tone'],
  impactMin: number,
  impactMax: number,
  halfLifeDays: number,
  fundamentalShare: number,
  weight: number,
];

const ROWS: TemplateRow[] = [
  ['company-new-product', 'COMPANY', 'POSITIVE', 0.04, 0.1, 6, 0.5, 2],
  ['company-ceo-leaves', 'COMPANY', 'NEGATIVE', -0.1, -0.04, 4, 0.2, 2],
  ['company-lawsuit', 'COMPANY', 'NEGATIVE', -0.1, -0.03, 6, 0.4, 2],
  ['company-big-contract', 'COMPANY', 'POSITIVE', 0.05, 0.12, 5, 0.6, 2],
  ['company-buyback', 'COMPANY', 'POSITIVE', 0.03, 0.07, 4, 0, 2],
  ['company-accounting-scandal', 'COMPANY', 'NEGATIVE', -0.25, -0.12, 5, 0.6, 1],
  ['company-takeover-rumor', 'COMPANY', 'POSITIVE', 0.08, 0.18, 2, 0, 1],
  ['company-data-breach', 'COMPANY', 'NEGATIVE', -0.1, -0.04, 4, 0.3, 1],
  ['company-dividend-raise', 'COMPANY', 'POSITIVE', 0.02, 0.05, 6, 0.2, 1],
  ['company-factory-fire', 'COMPANY', 'NEGATIVE', -0.08, -0.03, 3, 0.3, 1],
  ['sector-regulation-tightening', 'SECTOR', 'NEGATIVE', -0.07, -0.03, 8, 0.4, 2],
  ['sector-subsidies', 'SECTOR', 'POSITIVE', 0.03, 0.07, 8, 0.4, 2],
  ['sector-demand-surge', 'SECTOR', 'POSITIVE', 0.04, 0.09, 6, 0.5, 2],
  ['sector-supply-shock', 'SECTOR', 'NEGATIVE', -0.09, -0.04, 5, 0.4, 2],
  ['sector-tax-break', 'SECTOR', 'POSITIVE', 0.03, 0.06, 10, 0.5, 1],
  ['sector-analyst-downgrade', 'SECTOR', 'NEGATIVE', -0.06, -0.03, 4, 0, 1],
  ['market-rate-cut', 'MARKET', 'POSITIVE', 0.03, 0.06, 8, 0, 2],
  ['market-rate-hike', 'MARKET', 'NEGATIVE', -0.06, -0.03, 8, 0, 2],
  ['market-inflation-high', 'MARKET', 'NEGATIVE', -0.04, -0.015, 5, 0, 2],
  ['market-gdp-growth', 'MARKET', 'POSITIVE', 0.015, 0.04, 5, 0, 2],
  ['market-trade-war', 'MARKET', 'NEGATIVE', -0.07, -0.03, 8, 0, 1],
  ['market-foreign-investors', 'MARKET', 'POSITIVE', 0.03, 0.06, 5, 0, 1],
  ['noise-company-influencer', 'COMPANY', 'POSITIVE', 0, 0, 1, 0, 2],
  ['noise-company-forum-panic', 'COMPANY', 'NEGATIVE', 0, 0, 1, 0, 2],
  ['noise-company-logo', 'COMPANY', 'NEUTRAL', 0, 0, 1, 0, 2],
  ['noise-company-office', 'COMPANY', 'NEUTRAL', 0, 0, 1, 0, 1],
  ['noise-sector-hype', 'SECTOR', 'POSITIVE', 0, 0, 1, 0, 2],
  ['noise-sector-conference', 'SECTOR', 'NEUTRAL', 0, 0, 1, 0, 1],
  ['noise-market-guru', 'MARKET', 'NEGATIVE', 0, 0, 1, 0, 2],
  ['noise-market-astrology', 'MARKET', 'POSITIVE', 0, 0, 1, 0, 1],
];

export const NEWS_TEMPLATES: NewsTemplate[] = ROWS.map(
  ([id, targetKind, tone, impactMin, impactMax, halfLifeDays, fundamentalShare, weight]) => ({
    id,
    targetKind,
    tone,
    impactMin,
    impactMax,
    halfLifeDays,
    fundamentalShare,
    weight,
  }),
);
