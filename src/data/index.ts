import type { GameCatalog } from '@/game/types';
import { COMPANY_SEEDS } from './companies';
import { DEALS } from './deals';
import { LIFE_EVENTS } from './life-events';
import { NEWS_TEMPLATES } from './news-templates';
import { PROFESSIONS } from './professions';
import { SECTORS } from './sectors';

export const DEFAULT_CATALOG: GameCatalog = {
  sectors: SECTORS,
  companies: COMPANY_SEEDS,
  professions: PROFESSIONS,
  newsTemplates: NEWS_TEMPLATES,
  lifeEvents: LIFE_EVENTS,
  deals: DEALS,
};
