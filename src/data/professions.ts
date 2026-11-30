import type { Profession } from '@/game/types';

export const PROFESSIONS: Profession[] = [
  {
    id: 'programmer',
    salary: 4200,
    startingCash: 3000,
    expenses: [
      { id: 'rent', nameKey: 'rent', amount: 900 },
      { id: 'food', nameKey: 'food', amount: 600 },
      { id: 'other', nameKey: 'other', amount: 400 },
    ],
    liabilities: [
      { id: 'car-loan', nameKey: 'car-loan', balance: 9000, monthlyPayment: 300 },
      { id: 'credit-card', nameKey: 'credit-card', balance: 2400, monthlyPayment: 120 },
    ],
  },
  {
    id: 'teacher',
    salary: 2100,
    startingCash: 1500,
    expenses: [
      { id: 'rent', nameKey: 'rent', amount: 550 },
      { id: 'food', nameKey: 'food', amount: 450 },
      { id: 'other', nameKey: 'other', amount: 200 },
    ],
    liabilities: [{ id: 'student-loan', nameKey: 'student-loan', balance: 6000, monthlyPayment: 150 }],
  },
  {
    id: 'doctor',
    salary: 6500,
    startingCash: 2500,
    expenses: [
      { id: 'rent', nameKey: 'rent', amount: 1400 },
      { id: 'food', nameKey: 'food', amount: 900 },
      { id: 'other', nameKey: 'other', amount: 700 },
    ],
    liabilities: [
      { id: 'student-loan', nameKey: 'student-loan', balance: 40000, monthlyPayment: 800 },
      { id: 'car-loan', nameKey: 'car-loan', balance: 15000, monthlyPayment: 450 },
    ],
  },
  {
    id: 'manager',
    salary: 3400,
    startingCash: 2000,
    expenses: [
      { id: 'rent', nameKey: 'rent', amount: 800 },
      { id: 'food', nameKey: 'food', amount: 550 },
      { id: 'other', nameKey: 'other', amount: 350 },
    ],
    liabilities: [
      { id: 'mortgage', nameKey: 'mortgage', balance: 30000, monthlyPayment: 350 },
      { id: 'credit-card', nameKey: 'credit-card', balance: 3000, monthlyPayment: 150 },
    ],
  },
];
