import { analyzeCompany, findSector, type GameCatalog, type GameState } from '@/game';
import { t } from '@/shared/i18n';
import { formatMoney } from '@/shared/format';
import { EARNINGS_WARNING_DAYS, IDLE_CASH_THRESHOLD } from './tips.constants';
import { ledgerName } from '../shared/catalogTexts';

export type Tip = { id: string; text: string };

type TipContext = { game: GameState; catalog: GameCatalog; isPaused: boolean };
type TipRule = (context: TipContext) => Tip | null;

const startTip: TipRule = ({ game, isPaused }) =>
  isPaused && game.month === 0 && game.day === 0 ? { id: 'start', text: t().TIP_TEXTS.start } : null;

const firstBuyTip: TipRule = ({ game }) =>
  game.player.holdings.length === 0 ? { id: 'firstBuy', text: t().TIP_TEXTS.firstBuy } : null;

const crashTip: TipRule = ({ game }) =>
  game.market.phase === 'CRASH' ? { id: `crash-${game.month}`, text: t().TIP_TEXTS.crash } : null;

const earningsTip: TipRule = ({ game, catalog }) => {
  const upcoming = game.player.holdings
    .map((holding) => game.market.companies.find((company) => company.id === holding.companyId))
    .flatMap((company) => (company ? [company] : []))
    .map((company) => ({
      company,
      days: analyzeCompany(company, findSector(catalog.sectors, company.sectorId), game).daysToEarnings,
    }))
    .find(({ days }) => days <= EARNINGS_WARNING_DAYS);
  if (!upcoming) return null;
  return {
    id: `earnings-${upcoming.company.id}-${game.month}`,
    text: t().TIP_TEXTS.earnings(upcoming.company.ticker, upcoming.days),
  };
};

const idleCashTip: TipRule = ({ game }) =>
  game.player.cash >= IDLE_CASH_THRESHOLD
    ? { id: `idleCash-${game.month}`, text: t().TIP_TEXTS.idleCash(formatMoney(game.player.cash)) }
    : null;

const repayTip: TipRule = ({ game }) => {
  const liability = game.player.liabilities.find((candidate) => candidate.balance <= game.player.cash);
  return liability
    ? {
        id: `repay-${liability.id}`,
        text: t().TIP_TEXTS.repay(ledgerName(liability.nameKey), formatMoney(liability.monthlyPayment)),
      }
    : null;
};

const hotkeysTip: TipRule = () => ({ id: 'hotkeys', text: t().TIP_TEXTS.hotkeys });

const TIP_RULES: TipRule[] = [
  startTip,
  firstBuyTip,
  crashTip,
  earningsTip,
  idleCashTip,
  repayTip,
  hotkeysTip,
];

export function buildTip(context: TipContext, dismissedIds: ReadonlySet<string>): Tip | null {
  for (const rule of TIP_RULES) {
    const tip = rule(context);
    if (tip && !dismissedIds.has(tip.id)) return tip;
  }
  return null;
}
