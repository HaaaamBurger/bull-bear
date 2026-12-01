import type { BoardDecision, GameNotice, PlayerCards } from './card-types';

export * from './card-types';

export type MarketPhase = 'BOOM' | 'STABLE' | 'RECESSION' | 'CRASH';
export type MarketMood = 'BEARISH' | 'NEUTRAL' | 'BULLISH';
export type GameStatus = 'PLAYING' | 'WON' | 'LOST';

export type Lifestyle = 'FRUGAL' | 'BALANCED' | 'LAVISH';

export type DebtLevel = 'LOW' | 'MEDIUM' | 'HIGH';
export type Valuation = 'CHEAP' | 'FAIR' | 'EXPENSIVE';

export type Sector = {
  id: string;
  fairPE: number;
  volatility: number;
  phaseSensitivity: number;
};

export type PriceCandle = {
  month: number;
  day: number;
  open: number;
  high: number;
  low: number;
  close: number;
};

export type EarningsReport = {
  month: number;
  eps: number;
  expectedEps: number;
};

export type Company = {
  id: string;
  ticker: string;
  name: string;
  sectorId: string;
  price: number;
  history: PriceCandle[];
  eps: number;
  epsGrowth: number;
  payoutRatio: number;
  sharesOutstanding: number;
  debtLevel: DebtLevel;
  earningsMonthOffset: number;
  lastEarnings: EarningsReport | null;
  presetEarningsNoise: number | null;
};

export type CompanySeed = Omit<Company, 'history' | 'lastEarnings' | 'price' | 'presetEarningsNoise'>;

export type MarketIndex = {
  value: number;
  divisor: number;
  history: PriceCandle[];
};

export type MarketState = {
  companies: Company[];
  index: MarketIndex;
  phase: MarketPhase;
  presetNextPhase: MarketPhase | null;
  sentiment: number;
  interestRate: number;
};

export type NewsTarget =
  | { kind: 'COMPANY'; companyId: string }
  | { kind: 'SECTOR'; sectorId: string }
  | { kind: 'MARKET' };

export type NewsTargetKind = NewsTarget['kind'];
export type NewsTone = 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';

export type NewsTemplate = {
  id: string;
  targetKind: NewsTargetKind;
  tone: NewsTone;
  impactMin: number;
  impactMax: number;
  halfLifeDays: number;
  fundamentalShare: number;
  weight: number;
};

export type NewsEvent = {
  id: string;
  templateId: string;
  tone: NewsTone;
  target: NewsTarget;
  impact: number;
  halfLifeDays: number;
  publishedMonth: number;
  publishedDay: number;
  publishedTick: number;
  earnings: EarningsResult | null;
};

export type EarningsResult = {
  eps: number;
  expectedEps: number;
};

export type ScheduledNews = {
  news: NewsEvent;
  fundamentalShare: number;
};

export type NewsState = {
  active: NewsEvent[];
  history: NewsEvent[];
  scheduled: ScheduledNews[];
};

export type Expense = {
  id: string;
  nameKey: string;
  amount: number;
};

export type Liability = {
  id: string;
  nameKey: string;
  balance: number;
  monthlyPayment: number;
};

export type OtherAsset = {
  id: string;
  nameKey: string;
  cost: number;
  monthlyIncome: number;
};

export type Holding = {
  companyId: string;
  quantity: number;
  averagePrice: number;
};

export type ClosedTrade = {
  companyId: string;
  month: number;
  quantity: number;
  profit: number;
  tax: number;
};

export type Profession = {
  id: string;
  salary: number;
  startingCash: number;
  expenses: Expense[];
  liabilities: Liability[];
};

export type PlayerState = {
  professionId: string;
  salary: number;
  cash: number;
  expenses: Expense[];
  liabilities: Liability[];
  holdings: Holding[];
  otherAssets: OtherAsset[];
  closedTrades: ClosedTrade[];
  monthsWithNegativeCash: number;
  lifestyle: Lifestyle;
  cards: PlayerCards;
  boardDecisions: BoardDecision[];
};

export type LifeEventType = 'EXPENSE' | 'OPPORTUNITY' | 'INCOME_CHANGE';

export type LifeEventEffect =
  | { kind: 'CASH'; amount: number; netWorthShare?: number }
  | { kind: 'SALARY'; amount: number }
  | { kind: 'ADD_EXPENSE'; expense: Expense }
  | { kind: 'ADD_ASSET'; asset: OtherAsset }
  | { kind: 'ADD_LIABILITY'; liability: Liability };

export type LifeEventChoice = {
  id: string;
  effects: LifeEventEffect[];
};

export type LifeEvent = {
  id: string;
  type: LifeEventType;
  weight: number;
  choices: LifeEventChoice[];
};

export type MonthlySettlement = {
  month: number;
  salary: number;
  dividends: number;
  dividendTax: number;
  cashInterest: number;
  assetIncome: number;
  livingExpenses: number;
  liabilityPayments: number;
  cashFlow: number;
};

export type EconomyState = {
  inflationRate: number;
  priceLevel: number;
};

export type GameClock = {
  month: number;
  day: number;
  tickInDay: number;
};

export type DailyChallenge = {
  dateKey: string;
};

export type RunRecord = {
  netWorthHistory: number[];
  startIndexValue: number;
};

export type GameState = GameClock & {
  seed: number;
  challenge: DailyChallenge | null;
  run: RunRecord;
  rngState: number;
  market: MarketState;
  player: PlayerState;
  economy: EconomyState;
  news: NewsState;
  pendingLifeEvent: LifeEvent | null;
  status: GameStatus;
  nextNewsSequence: number;
  nextCardSequence: number;
  lastSettlement: MonthlySettlement | null;
  notices: GameNotice[];
};

export type GameCatalog = {
  sectors: Sector[];
  companies: CompanySeed[];
  professions: Profession[];
  newsTemplates: NewsTemplate[];
  lifeEvents: LifeEvent[];
  deals: LifeEvent[];
};
