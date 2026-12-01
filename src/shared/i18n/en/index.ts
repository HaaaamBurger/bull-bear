import type { Dictionary } from '../dictionary.types';
import * as cards from './cards';
import * as catalog from './catalog';
import * as common from './common';
import * as company from './company';
import * as finance from './finance';
import * as hud from './hud';
import * as market from './market';
import * as news from './news';
import * as onboarding from './onboarding';
import * as records from './records';
import * as start from './start';
import * as tips from './tips';

export const en: Dictionary = {
  ...common,
  ...start,
  ...hud,
  ...company,
  ...finance,
  ...news,
  ...market,
  ...tips,
  ...catalog,
  ...cards,
  ...records,
  ...onboarding,
};
