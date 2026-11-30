export const DAILY_TEXTS = {
  title: 'Щоденний челендж',
  profession: 'Професія дня',
  bestScore: 'Ваш рекорд',
  noResult: 'Ще не зіграно',
  play: 'Грати челендж',
  replay: 'Зіграти ще раз',
} as const;

export const ACHIEVEMENT_TEXTS = {
  title: 'Досягнення',
  newlyUnlocked: 'Нові досягнення',
  items: {
    FIRST_WIN: { name: 'Перша сотня', description: 'Досягніть цілі хоча б раз.' },
    FAST_WIN: { name: 'Швидкий старт', description: 'Перемога за 2 роки або швидше.' },
    DEBT_FREE: { name: 'Без боргів', description: 'Перемога без жодного боргу.' },
    PASSIVE_COVERS_EXPENSES: {
      name: 'Фінансова свобода',
      description: 'Пасивний дохід покриває всі витрати.',
    },
    BOARD_MEMBER: { name: 'У раді директорів', description: 'Внесіть пропозицію на раді директорів.' },
    DIVERSIFIED: { name: 'Не всі яйця в один кошик', description: 'Тримайте 5 різних позицій.' },
    DAILY_FINISHER: { name: 'Щоденна звичка', description: 'Завершіть щоденний челендж.' },
    MASTER_SCORE: { name: 'Майстер', description: 'Наберіть 85 балів або більше.' },
  },
} as const;
