export type TutorialPanel =
  | 'goal'
  | 'companies'
  | 'company'
  | 'portfolio'
  | 'time'
  | 'news'
  | 'ticker'
  | 'lifestyle'
  | 'cards'
  | 'tips';

export type TutorialCompletion =
  | 'NEXT'
  | 'COMPANY_SELECTED'
  | 'SHARES_BOUGHT'
  | 'TIME_STARTED'
  | 'MONTH_PASSED';

export type TutorialStepId =
  | 'GOAL'
  | 'PICK_COMPANY'
  | 'COMPANY'
  | 'BUY'
  | 'PORTFOLIO'
  | 'TIME'
  | 'NEWS'
  | 'PAYDAY'
  | 'LIFESTYLE'
  | 'CARDS';

export type TutorialStep = {
  id: TutorialStepId;
  unlocks: TutorialPanel[];
  focus: TutorialPanel;
  completion: TutorialCompletion;
};

export const TUTORIAL_STEPS: readonly TutorialStep[] = [
  { id: 'GOAL', unlocks: ['goal'], focus: 'goal', completion: 'NEXT' },
  { id: 'PICK_COMPANY', unlocks: ['companies'], focus: 'companies', completion: 'COMPANY_SELECTED' },
  { id: 'COMPANY', unlocks: ['company'], focus: 'company', completion: 'NEXT' },
  { id: 'BUY', unlocks: [], focus: 'company', completion: 'SHARES_BOUGHT' },
  { id: 'PORTFOLIO', unlocks: ['portfolio'], focus: 'portfolio', completion: 'NEXT' },
  { id: 'TIME', unlocks: ['time'], focus: 'time', completion: 'TIME_STARTED' },
  { id: 'NEWS', unlocks: ['news', 'ticker'], focus: 'news', completion: 'NEXT' },
  { id: 'PAYDAY', unlocks: [], focus: 'goal', completion: 'MONTH_PASSED' },
  { id: 'LIFESTYLE', unlocks: ['lifestyle'], focus: 'lifestyle', completion: 'NEXT' },
  { id: 'CARDS', unlocks: ['cards', 'tips'], focus: 'cards', completion: 'NEXT' },
];

export function unlockedPanels(stepIndex: number): Set<TutorialPanel> {
  return new Set(TUTORIAL_STEPS.slice(0, stepIndex + 1).flatMap((step) => step.unlocks));
}
