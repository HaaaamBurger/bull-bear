export type LifeEventText = {
  title: string;
  description: string;
  choices: Record<string, string>;
};

export const SECTOR_NAMES: Record<string, string> = {
  tech: 'Технології',
  energy: 'Енергетика',
  banks: 'Банки',
};

export const COMPANY_DESCRIPTIONS: Record<string, string> = {
  nova: 'Хмарні сервіси та штучний інтелект',
  byte: 'Корпоративне ПЗ і кібербезпека',
  pixl: 'Ігрова студія, що швидко росте',
  volt: 'Електромережі та розподіл енергії',
  petra: 'Видобуток нафти і газу',
  solr: 'Сонячні електростанції',
  krona: 'Найбільший роздрібний банк країни',
  vault: 'Інвестиційний банк і брокер',
  dron: 'Маленький стартап з доставки дронами. Мало акцій, ціна легко зрушується',
  wind: 'Місцевий кооператив вітряків, щедрі дивіденди',
  home: 'Невеликий кредитний союз у рідному місті',
};

export const PROFESSION_NAMES: Record<string, string> = {
  programmer: 'Програміст',
  teacher: 'Вчитель',
  doctor: 'Лікар',
  manager: 'Менеджер',
};

export const LEDGER_NAMES: Record<string, string> = {
  rent: 'Оренда житла',
  food: 'Їжа та побут',
  other: 'Інші витрати',
  'car-loan': 'Автокредит',
  'credit-card': 'Кредитна картка',
  'student-loan': 'Студентський кредит',
  mortgage: 'Іпотека',
  pet: 'Утримання собаки',
  'rental-apartment': 'Квартира під оренду',
  'rental-mortgage': 'Іпотека за квартиру',
  'coffee-shop': 'Частка в кав’ярні',
  garages: 'Гаражні бокси',
  'vending-machines': 'Кавові автомати',
  'online-store': 'Інтернет-магазин',
  'studio-flat': 'Студія під оренду',
  'studio-mortgage': 'Іпотека за студію',
  'parking-spots': 'Паркомісця',
  'storage-units': 'Складські комірки',
  laundromat: 'Пральня самообслуговування',
  'laundromat-loan': 'Кредит на пральню',
  duplex: 'Дуплекс під оренду',
  'duplex-mortgage': 'Іпотека за дуплекс',
  'margin-loan': 'Маржинальна позика',
  'family-support': 'Допомога батькам',
  child: 'Витрати на дитину',
  'rent-increase': 'Подорожчання оренди',
};

export const NEWS_HEADLINES: Record<string, string> = {
  'company-new-product': '{company} представила продукт, про який говорять усі',
  'company-ceo-leaves': 'Генеральний директор {company} несподівано пішов у відставку',
  'company-lawsuit': 'Проти {company} подали гучний позов',
  'company-big-contract': '{company} підписала великий державний контракт',
  'company-buyback': '{company} оголосила викуп власних акцій',
  'company-accounting-scandal': 'Аудитори знайшли «дірки» у звітності {company}',
  'company-takeover-rumor': 'Ходять чутки про поглинання {company} великим гравцем',
  'company-data-breach': '{company} зазнала масштабного витоку даних',
  'company-dividend-raise': '{company} обіцяє підвищити дивіденди',
  'company-factory-fire': 'Пожежа на головному об’єкті {company}',
  'sector-regulation-tightening': 'Уряд посилює регулювання сектору «{sector}»',
  'sector-subsidies': 'Сектор «{sector}» отримає державні субсидії',
  'sector-demand-surge': 'Попит у секторі «{sector}» б’є рекорди',
  'sector-supply-shock': 'Перебої з постачанням ударили по сектору «{sector}»',
  'sector-tax-break': 'Податкові пільги для компаній сектору «{sector}»',
  'sector-analyst-downgrade': 'Аналітики знизили рейтинг сектору «{sector}»',
  'market-rate-cut': 'Центробанк знизив облікову ставку',
  'market-rate-hike': 'Центробанк підвищив облікову ставку',
  'market-inflation-high': 'Інфляція вийшла за прогнози',
  'market-inflation-cooling': 'Інфляція сповільнилась нижче прогнозів',
  'market-gdp-growth': 'ВВП зростає швидше за очікування',
  'market-trade-war': 'Торговельна війна між великими економіками загострюється',
  'market-foreign-investors': 'Іноземні інвестори повертаються на ринок',
  'noise-company-influencer': 'Відомий блогер назвав {company} «акцією десятиліття»',
  'noise-company-forum-panic': 'На форумах панікують через {company}: «скоро обвал!»',
  'noise-company-logo': '{company} оновила логотип',
  'noise-company-office': '{company} переїжджає в новий офіс',
  'noise-sector-hype': 'Телеграм-канали радять «все в сектор «{sector}»»',
  'noise-sector-conference': 'Пройшла щорічна конференція сектору «{sector}»',
  'noise-market-guru': 'Відомий «гуру» вчетверте за рік передбачає крах',
  'noise-market-astrology': 'Астрологи обіцяють ринку «місяць зростання»',
};

export const EARNINGS_HEADLINES = {
  beat: '{company}: прибуток {eps} $ на акцію — краще за прогноз {expected} $',
  miss: '{company}: прибуток {eps} $ на акцію — гірше за прогноз {expected} $',
  inline: '{company}: прибуток {eps} $ на акцію, як і очікували',
};

export const LIFE_EVENT_TEXTS: Record<string, LifeEventText> = {
  'car-repair': {
    title: 'Ремонт авто',
    description: 'Зламалася коробка передач. Без машини на роботу не дістатися.',
    choices: {
      pay: 'Оплатити ремонт (−{cash})',
    },
  },
  dentist: {
    title: 'Візит до стоматолога',
    description: 'Зуб болить уже тиждень. Відкладати далі не вийде.',
    choices: {
      pay: 'Лікувати (−{cash})',
    },
  },
  'new-phone': {
    title: 'Новий смартфон',
    description: 'Вийшла нова модель. Старий телефон ще працює, але...',
    choices: {
      buy: 'Купити (−{cash})',
      decline: 'Старий ще послужить',
    },
  },
  pet: {
    title: 'Пес на порозі',
    description: 'Під дверима сидить пес і дивиться вам в очі. Утримання коштуватиме щомісяця.',
    choices: {
      adopt: 'Забрати додому (+{expense}/міс витрат)',
      decline: 'Відвести до притулку',
    },
  },
  'medical-emergency': {
    title: 'Невідкладна операція',
    description: 'Швидка, лікарня, операція. Страховка покрила не все — решту рахунку платите ви.',
    choices: {
      pay: 'Оплатити лікування (−{cash})',
    },
  },
  lawsuit: {
    title: 'Судовий позов',
    description: 'Колишній партнер подав до суду. Що більші ваші статки, то апетитніший позов.',
    choices: {
      pay: 'Урегулювати справу (−{cash})',
    },
  },
  'tax-audit': {
    title: 'Податкова перевірка',
    description: 'Інспектори знайшли помилки в деклараціях за минулі роки. Донарахування й штраф.',
    choices: {
      pay: 'Сплатити (−{cash})',
    },
  },
  'flooded-neighbors': {
    title: 'Затопили сусідів',
    description: 'Прорвало трубу, вода пішла на два поверхи вниз. Ремонт сусідам — за ваш рахунок.',
    choices: {
      pay: 'Компенсувати збитки (−{cash})',
    },
  },
  burglary: {
    title: 'Крадіжка',
    description: 'Поки вас не було, у квартиру залізли злодії. Техніку й двері доведеться купувати заново.',
    choices: {
      pay: 'Відновити втрачене (−{cash})',
    },
  },
  'family-help': {
    title: 'Батькам потрібна допомога',
    description: 'Батьки не тягнуть ремонт і ліки. Відмовити не вийде — питання лише як допомогти.',
    choices: {
      'lump-sum': 'Дати одразу (−{cash})',
      monthly: 'Допомагати щомісяця (+{expense}/міс)',
    },
  },
  newborn: {
    title: 'Поповнення в родині',
    description: 'У вас народилася дитина! Щастя безцінне, а от підгузки, лікарі й садочок — ні.',
    choices: {
      accept: 'Вітаємо! (+{expense}/міс витрат)',
    },
  },
  'rent-increase': {
    title: 'Подорожчання оренди',
    description: 'Орендодавець підняв ціну. Переїзд обійдеться ще дорожче, тож доведеться платити.',
    choices: {
      accept: 'Погодитися (+{expense}/міс витрат)',
    },
  },
  'rental-apartment': {
    title: 'Квартира під оренду',
    description: 'Однокімнатна квартира: перший внесок 8 000 $, решта в іпотеку. Орендар уже знайдений.',
    choices: {
      buy: 'Купити (−8 000 $, +650 $/міс оренди)',
      decline: 'Відмовитися',
    },
  },
  'coffee-shop-share': {
    title: 'Частка в кав’ярні',
    description: 'Друг відкриває кав’ярню і пропонує 20% частки.',
    choices: {
      buy: 'Вкластися (−5 000 $, +220 $/міс)',
      decline: 'Відмовитися',
    },
  },
  'garage-boxes': {
    title: 'Гаражні бокси',
    description: 'Продаються три гаражі біля новобудови. Здавати можна відразу.',
    choices: {
      buy: 'Купити (−12 000 $, +330 $/міс)',
      decline: 'Відмовитися',
    },
  },
  'vending-machines': {
    title: 'Кавові автомати',
    description: 'Два автомати в бізнес-центрі продаються разом із договором оренди місця.',
    choices: { buy: 'Купити (−{cash}, +{income}/міс)', decline: 'Відмовитися' },
  },
  'online-store': {
    title: 'Інтернет-магазин',
    description: 'Невеликий магазин чохлів для телефонів: постачальники й реклама вже налаштовані.',
    choices: { buy: 'Купити (−{cash}, +{income}/міс)', decline: 'Відмовитися' },
  },
  'studio-flat': {
    title: 'Студія під оренду',
    description: 'Студія біля університету: невеликий внесок, решта в іпотеку. Студенти чекають у черзі.',
    choices: { buy: 'Купити (−{cash}, +{income}/міс чистими)', decline: 'Відмовитися' },
  },
  'parking-spots': {
    title: 'Паркомісця',
    description: 'Три місця в підземному паркінгу в центрі. Попит стабільний.',
    choices: { buy: 'Купити (−{cash}, +{income}/міс)', decline: 'Відмовитися' },
  },
  'storage-units': {
    title: 'Складські комірки',
    description: 'Ряд комірок для зберігання речей. Орендарі платять щомісяця й рідко з’їжджають.',
    choices: { buy: 'Купити (−{cash}, +{income}/міс)', decline: 'Відмовитися' },
  },
  laundromat: {
    title: 'Пральня самообслуговування',
    description: 'Власник їде за кордон і продає пральню. Банк дає кредит на решту суми.',
    choices: { buy: 'Купити (−{cash}, +{income}/міс чистими)', decline: 'Відмовитися' },
  },
  duplex: {
    title: 'Дуплекс під оренду',
    description: 'Будинок на дві сім’ї, обидві половини вже здані. Великий внесок, решта в іпотеку.',
    choices: { buy: 'Купити (−{cash}, +{income}/міс чистими)', decline: 'Відмовитися' },
  },
  promotion: {
    title: 'Підвищення',
    description: 'Керівництво оцінило вашу роботу.',
    choices: {
      accept: 'Прийняти (+400 $ до зарплати)',
    },
  },
  layoff: {
    title: 'Скорочення',
    description: 'Компанія скорочує штат. Нова робота знайшлася, але платять менше.',
    choices: {
      accept: 'Погодитися (−500 $ до зарплати)',
    },
  },
  'side-gig': {
    title: 'Підробіток',
    description: 'Пропонують вечірній підробіток. Менше вільного часу, більше грошей.',
    choices: {
      accept: 'Взятися (+250 $ до зарплати)',
      decline: 'Відмовитися',
    },
  },
  'tax-refund': {
    title: 'Податкове повернення',
    description: 'Держава повернула переплачений податок.',
    choices: {
      accept: 'Отримати (+900 $)',
    },
  },
};
