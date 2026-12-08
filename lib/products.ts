import type { Product } from '@/lib/types'

/** Demo catalog. Replace with the real inventory source before launch. */
export const products: Product[] = [
  {
    slug: 'ibuprofen-200',
    name: 'Ібупрофен 200 мг, таблетки',
    brandSlug: 'medline',
    category: 'liky',
    form: 'Таблетки',
    summary: 'Знеболювальний і жарознижувальний засіб у таблетках, вкритих оболонкою.',
    variantAxis: 'Упаковка',
    variants: [
      { id: '10-tab', label: '10 таблеток', price: 45, inStock: true },
      { id: '20-tab', label: '20 таблеток', price: 78, oldPrice: 90, inStock: true },
    ],
    images: ['/images/ibuprofen.png', '/images/gallery/ibuprofen-2.png', '/images/gallery/ibuprofen-3.png'],
    badges: ['Без рецепта'],
    specs: [
      { label: 'Діюча речовина', value: 'Ібупрофен' },
      { label: 'Дозування', value: '200 мг' },
      { label: 'Форма випуску', value: 'Таблетки, вкриті оболонкою' },
      { label: 'Рецепт', value: 'Не потрібен' },
      { label: 'Вік', value: 'Від 12 років' },
    ],
    description: [
      {
        heading: 'Про препарат',
        paragraphs: [
          'Ібупрофен зменшує біль помірної інтенсивності та знижує температуру. Підходить для короткочасного застосування при головному або зубному болю та болях у м’язах.',
        ],
      },
      {
        heading: 'Спосіб застосування',
        bullets: [
          'Дорослим зазвичай по 200–400 мг (1–2 таблетки) до 3 разів на добу.',
          'Запивати достатньою кількістю води, після їжі.',
          'Не перевищувати максимальну добову дозу з інструкції.',
        ],
      },
      {
        heading: 'Застереження',
        bullets: [
          'Не застосовувати при виразковій хворобі шлунка в стадії загострення.',
          'Перед застосуванням проконсультуйтеся з лікарем або фармацевтом, якщо ви вагітні чи маєте хронічні захворювання.',
        ],
      },
    ],
    popularity: 88,
    addedAt: '2026-02-10',
  },
  {
    slug: 'sprey-dlia-horla',
    name: 'Спрей для горла з прополісом',
    brandSlug: 'medline',
    category: 'liky',
    form: 'Спрей',
    summary: 'Пом’якшує подразнене горло під час застуди. Зі смаком меду та лимона.',
    variantAxis: 'Об’єм',
    variants: [
      { id: 'thr-30', label: '30 мл', price: 129, inStock: true },
      { id: 'thr-50', label: '50 мл', price: 189, oldPrice: 210, inStock: true },
    ],
    images: ['/images/throat-spray.png', '/images/gallery/throat-spray-2.png', '/images/gallery/throat-spray-3.png'],
    badges: ['Без рецепта'],
    specs: [
      { label: 'Основна дія', value: 'Зволоження та заспокоєння слизової' },
      { label: 'Форма випуску', value: 'Спрей' },
      { label: 'Вік', value: 'Від 3 років' },
      { label: 'Рецепт', value: 'Не потрібен' },
    ],
    description: [
      {
        heading: 'Про продукт',
        paragraphs: [
          'Спрей наноситься безпосередньо на слизову горла і допомагає зменшити дискомфорт під час застуди. Має приємний смак, тому його легко застосовувати і дітям.',
        ],
      },
      {
        heading: 'Спосіб застосування',
        bullets: [
          'Дорослим і дітям від 3 років — 2–3 впорскування до 4 разів на добу.',
          'Не ковтати одразу після застосування.',
        ],
      },
      {
        heading: 'Застереження',
        bullets: [
          'Не застосовувати при алергії на компоненти складу.',
          'Якщо симптоми не минають протягом 3 днів, зверніться до лікаря.',
        ],
      },
    ],
    popularity: 74,
    addedAt: '2026-03-02',
  },
  {
    slug: 'antyalerhichni-tabletky',
    name: 'Антиалергічні таблетки 10 мг',
    brandSlug: 'medline',
    category: 'liky',
    form: 'Таблетки',
    summary: 'Полегшують симптоми сезонної алергії: нежить, сверблячку та сльозотечу.',
    variantAxis: 'Упаковка',
    variants: [
      { id: 'al-7', label: '7 таблеток', price: 89, inStock: true },
      { id: 'al-14', label: '14 таблеток', price: 139, inStock: false },
    ],
    images: [
      '/images/allergy-tablets.png',
      '/images/gallery/allergy-tablets-2.png',
      '/images/gallery/allergy-tablets-3.png',
    ],
    badges: ['Без рецепта'],
    specs: [
      { label: 'Діюча речовина', value: 'Цетиризин' },
      { label: 'Дозування', value: '10 мг' },
      { label: 'Тривалість дії', value: 'До 24 годин' },
      { label: 'Вік', value: 'Від 6 років' },
      { label: 'Рецепт', value: 'Не потрібен' },
    ],
    description: [
      {
        heading: 'Про препарат',
        paragraphs: [
          'Антигістамінний засіб тривалої дії. Зменшує прояви алергії без необхідності приймати препарат кілька разів на день.',
        ],
      },
      {
        heading: 'Спосіб застосування',
        bullets: ['Дорослим і дітям від 6 років — 1 таблетка на добу, незалежно від прийому їжі.'],
      },
      {
        heading: 'Застереження',
        bullets: [
          'Може викликати сонливість. Не керуйте автомобілем у перші дні прийому.',
          'Не поєднуйте з алкоголем.',
        ],
      },
    ],
    popularity: 60,
    addedAt: '2026-01-20',
  },
  {
    slug: 'omega-3-1000',
    name: 'Омега-3 1000 мг',
    brandSlug: 'nordlife',
    category: 'bady',
    form: 'Капсули',
    summary: 'Риб’ячий жир з EPA та DHA для серця, судин і концентрації.',
    variantAxis: 'Упаковка',
    variants: [
      { id: 'om-30', label: '30 капсул', price: 540, oldPrice: 620, inStock: true },
      { id: 'om-60', label: '60 капсул', price: 990, inStock: true },
      { id: 'om-120', label: '120 капсул', price: 1790, oldPrice: 1990, inStock: true },
    ],
    images: ['/images/omega-3.png', '/images/gallery/omega-3-2.png', '/images/gallery/omega-3-3.png'],
    badges: ['Хіт продажів'],
    specs: [
      { label: 'Активні речовини', value: 'Омега-3 (EPA + DHA)' },
      { label: 'Вміст в одній капсулі', value: '1000 мг' },
      { label: 'Форма випуску', value: 'М’які капсули' },
      { label: 'Тип', value: 'Харчова добавка' },
    ],
    description: [
      {
        heading: 'Про продукт',
        paragraphs: [
          'Харчова добавка з риб’ячим жиром, який містить жирні кислоти EPA та DHA. Підтримує роботу серця та судин і входить до щоденного раціону.',
          'Харчова добавка не є лікарським засобом.',
        ],
      },
      {
        heading: 'Спосіб застосування',
        bullets: ['1 капсула 1–2 рази на день під час їжі, запиваючи водою.'],
      },
      {
        heading: 'Зберігання',
        bullets: ['Зберігати в сухому місці при температурі не вище 25 °C, недоступно для дітей.'],
      },
    ],
    popularity: 95,
    addedAt: '2025-11-12',
  },
  {
    slug: 'vitamin-d3-krapli',
    name: 'Вітамін D3 2000 МО, краплі',
    brandSlug: 'nordlife',
    category: 'bady',
    form: 'Краплі',
    summary: 'Підтримує кістки, імунітет і настрій у зимові місяці.',
    variantAxis: 'Об’єм',
    variants: [
      { id: 'd3-10', label: '10 мл', price: 260, inStock: true },
      { id: 'd3-20', label: '20 мл', price: 410, oldPrice: 440, inStock: true },
    ],
    images: ['/images/vitamin-d3.png', '/images/gallery/vitamin-d3-2.png', '/images/gallery/vitamin-d3-3.png'],
    badges: ['Без цукру'],
    specs: [
      { label: 'Активна речовина', value: 'Холекальциферол (D3)' },
      { label: 'Дозування', value: '2000 МО на 1 краплю' },
      { label: 'Форма випуску', value: 'Краплі для внутрішнього застосування' },
      { label: 'Тип', value: 'Харчова добавка' },
    ],
    description: [
      {
        heading: 'Про продукт',
        paragraphs: [
          'Вітамін D3 потрібен організму для засвоєння кальцію. У період з жовтня по березень, коли сонячного світла мало, його запас часто стає недостатнім.',
          'Харчова добавка не є лікарським засобом.',
        ],
      },
      {
        heading: 'Спосіб застосування',
        bullets: ['Дорослим — 1 крапля щодня під час їжі. Точну дозу уточніть у лікаря.'],
      },
    ],
    popularity: 80,
    addedAt: '2026-02-25',
  },
  {
    slug: 'magnii-b6-forte',
    name: 'Магній + B6 Forte',
    brandSlug: 'nordlife',
    category: 'bady',
    form: 'Таблетки',
    summary: 'Магній і вітамін B6 для нервової системи та м’язів.',
    variantAxis: 'Упаковка',
    variants: [
      { id: 'mg-30', label: '30 таблеток', price: 310, inStock: true },
      { id: 'mg-60', label: '60 таблеток', price: 540, oldPrice: 580, inStock: true },
    ],
    images: ['/images/magnesium-b6.png', '/images/gallery/magnesium-b6-2.png', '/images/gallery/magnesium-b6-3.png'],
    badges: ['Новинка'],
    specs: [
      { label: 'Активні речовини', value: 'Магній, вітамін B6' },
      { label: 'Форма випуску', value: 'Таблетки, вкриті оболонкою' },
      { label: 'Тип', value: 'Харчова добавка' },
    ],
    description: [
      {
        heading: 'Про продукт',
        paragraphs: [
          'Магній бере участь у роботі нервової системи та скороченні м’язів. Вітамін B6 сприяє засвоєнню магнію. Комплекс зручно приймати курсами.',
          'Харчова добавка не є лікарським засобом.',
        ],
      },
      {
        heading: 'Спосіб застосування',
        bullets: ['1–2 таблетки на день під час їжі, запиваючи водою.'],
      },
    ],
    popularity: 66,
    addedAt: '2026-04-01',
  },
  {
    slug: 'tonometr-avtomatychnyi',
    name: 'Тонометр автоматичний на плече',
    brandSlug: 'cardiocare',
    category: 'medtekhnika',
    form: 'Пристрій',
    summary: 'Точне вимірювання тиску й пульсу вдома. Манжета на плече, пам’ять на 90 вимірювань.',
    variantAxis: 'Комплектація',
    variants: [
      { id: 'tn-base', label: 'Базова', price: 1290, inStock: true },
      { id: 'tn-adapter', label: 'З адаптером', price: 1460, inStock: true },
    ],
    images: ['/images/tonometer.png', '/images/gallery/tonometer-2.png', '/images/gallery/tonometer-3.png'],
    badges: ['Гарантія 2 роки'],
    specs: [
      { label: 'Тип', value: 'Автоматичний, на плече' },
      { label: 'Розмір манжети', value: '22–42 см' },
      { label: 'Пам’ять', value: '90 вимірювань' },
      { label: 'Живлення', value: '4 батарейки AAA' },
      { label: 'Гарантія', value: '2 роки' },
    ],
    description: [
      {
        heading: 'Як користуватися',
        paragraphs: [
          'Манжету накладають на оголене плече на рівні серця. Перед вимірюванням сядьте спокійно, відпочиньте 5 хвилин і не розмовляйте.',
        ],
      },
      {
        heading: 'Коли звернутися до лікаря',
        bullets: [
          'Тиск вище 180/120 мм рт. ст. або нижче 90/60 мм рт. ст. з відчуттям слабкості.',
          'Біль у грудях, задишка або запаморочення.',
        ],
      },
    ],
    popularity: 90,
    addedAt: '2025-12-05',
  },
  {
    slug: 'termometr-infrachervonyi',
    name: 'Термометр інфрачервоний безконтактний',
    brandSlug: 'cardiocare',
    category: 'medtekhnika',
    form: 'Пристрій',
    summary: 'Вимірювання температури за секунду без контакту зі шкірою.',
    variantAxis: 'Колір',
    variants: [
      { id: 'th-white', label: 'Білий', price: 890, inStock: true },
      { id: 'th-teal', label: 'Бірюзовий', price: 920, oldPrice: 990, inStock: true },
    ],
    images: ['/images/thermometer.png', '/images/gallery/thermometer-2.png', '/images/gallery/thermometer-3.png'],
    badges: ['Без контакту'],
    specs: [
      { label: 'Місце вимірювання', value: 'Лоб' },
      { label: 'Час вимірювання', value: '1 секунда' },
      { label: 'Пам’ять', value: '32 вимірювання' },
      { label: 'Живлення', value: '2 батарейки AAA' },
    ],
    description: [
      {
        heading: 'Про пристрій',
        paragraphs: [
          'Термометр вимірює температуру на відстані, тому не потребує контакту зі шкірою. Підходить для всієї родини, зокрема для дітей.',
        ],
      },
      {
        heading: 'Перед вимірюванням',
        bullets: [
          'Залишайте пристрій 15 хвилин у кімнаті, де вимірюєте температуру.',
          'Не вимірюйте одразу після душу, сну або фізичних навантажень.',
        ],
      },
    ],
    popularity: 72,
    addedAt: '2026-03-15',
  },
  {
    slug: 'pulsoksymetr',
    name: 'Пульсоксиметр на палець',
    brandSlug: 'cardiocare',
    category: 'medtekhnika',
    form: 'Пристрій',
    summary: 'Вимірює сатурацію крові та пульс за кілька секунд. OLED-дисплей, автоматичне вимкнення.',
    variantAxis: 'Колір',
    variants: [
      { id: 'ox-white', label: 'Білий', price: 690, inStock: true },
      { id: 'ox-teal', label: 'Бірюзовий', price: 690, inStock: true },
    ],
    images: ['/images/oximeter.png', '/images/gallery/oximeter-2.png', '/images/gallery/oximeter-3.png'],
    badges: ['Новинка'],
    specs: [
      { label: 'Вимірювання', value: 'SpO₂ та пульс' },
      { label: 'Дисплей', value: 'OLED' },
      { label: 'Живлення', value: '2 батарейки AAA' },
      { label: 'Вага', value: '45 г' },
    ],
    description: [
      {
        heading: 'Як користуватися',
        paragraphs: [
          'Вставте палець у затискач нігтем догори і зачекайте кілька секунд, поки показники стабілізуються. Руку під час вимірювання тримайте нерухомо.',
        ],
      },
      {
        heading: 'Коли звернутися до лікаря',
        bullets: ['Сатурація стабільно нижча за 94%.', 'Задишка або відчуття нестачі повітря.'],
      },
    ],
    popularity: 58,
    addedAt: '2026-04-10',
  },
  {
    slug: 'sirop-vid-kashlyu-dytyachyi',
    name: 'Сироп від кашлю дитячий, малина',
    brandSlug: 'littleleaf',
    category: 'dytiachi',
    form: 'Сироп',
    summary: 'Для дітей від 3 років. Полегшує вологий кашель, має смак малини.',
    variantAxis: 'Об’єм',
    variants: [
      { id: 'sr-100', label: '100 мл', price: 145, inStock: true },
      { id: 'sr-200', label: '200 мл', price: 225, oldPrice: 260, inStock: true },
    ],
    images: ['/images/kids-syrup.png', '/images/gallery/kids-syrup-2.png', '/images/gallery/kids-syrup-3.png'],
    badges: ['Для дітей'],
    specs: [
      { label: 'Вік', value: 'Від 3 років' },
      { label: 'Смак', value: 'Малина' },
      { label: 'Форма випуску', value: 'Сироп' },
      { label: 'Рецепт', value: 'Не потрібен' },
    ],
    description: [
      {
        heading: 'Про продукт',
        paragraphs: [
          'Сироп полегшує вологий кашель і зручний у прийомі завдяки смаку малини. Мірний дозатор додається в упаковці.',
        ],
      },
      {
        heading: 'Спосіб застосування',
        bullets: [
          'Дітям від 3 до 6 років — 5 мл до 3 разів на добу.',
          'Дітям від 6 років — 10 мл до 3 разів на добу.',
        ],
      },
      {
        heading: 'Застереження',
        bullets: ['Перед застосуванням проконсультуйтеся з педіатром.', 'Не застосовувати при алергії на компоненти.'],
      },
    ],
    popularity: 85,
    addedAt: '2025-10-30',
  },
  {
    slug: 'vitaminy-zhuvalky-dytyachi',
    name: 'Вітамінні жувальні цукерки для дітей',
    brandSlug: 'littleleaf',
    category: 'dytiachi',
    form: 'Жувальні',
    summary: 'Комплекс вітамінів A, C, D і цинку зі смаком фруктів. Без штучних барвників.',
    variantAxis: 'Упаковка',
    variants: [
      { id: 'gm-60', label: '60 шт', price: 275, inStock: true },
      { id: 'gm-120', label: '120 шт', price: 480, oldPrice: 520, inStock: true },
    ],
    images: ['/images/kids-gummies.png', '/images/gallery/kids-gummies-2.png', '/images/gallery/kids-gummies-3.png'],
    badges: ['Без барвників'],
    specs: [
      { label: 'Вік', value: 'Від 4 років' },
      { label: 'Смак', value: 'Асорті фруктів' },
      { label: 'Порція', value: '2 цукерки' },
      { label: 'Тип', value: 'Харчова добавка' },
    ],
    description: [
      {
        heading: 'Про продукт',
        paragraphs: [
          'Вітамінні цукерки допомагають дітям отримати вітаміни щодня без капризів. Підходять для дітей від 4 років.',
          'Харчова добавка не є лікарським засобом.',
        ],
      },
      {
        heading: 'Спосіб застосування',
        bullets: ['Дітям від 4 років — 2 цукерки на день.'],
      },
    ],
    popularity: 78,
    addedAt: '2026-01-08',
  },
  {
    slug: 'aspirator-nosovyi-dytyachyi',
    name: 'Назальний аспіратор для немовлят',
    brandSlug: 'littleleaf',
    category: 'dytiachi',
    form: 'Пристрій',
    summary: 'Безпечно очищає носові ходи малюка. Силіконовий наконечник, легкий у миття.',
    variantAxis: 'Комплект',
    variants: [
      { id: 'as-1', label: '1 шт', price: 210, inStock: true },
      { id: 'as-2', label: '2 шт', price: 360, oldPrice: 420, inStock: true },
    ],
    images: [
      '/images/nasal-aspirator.png',
      '/images/gallery/nasal-aspirator-2.png',
      '/images/gallery/nasal-aspirator-3.png',
    ],
    badges: [],
    specs: [
      { label: 'Матеріал', value: 'Медичний силікон' },
      { label: 'Вік', value: 'Від народження' },
      { label: 'Комплект', value: '1 або 2 шт' },
    ],
    description: [
      {
        heading: 'Як користуватися',
        paragraphs: [
          'Нахиліть голову малюка, обережно вставте наконечник у ніздрю і легко стисніть грушу. Повторіть для другої ніздрі.',
        ],
      },
      {
        heading: 'Догляд',
        bullets: ['Після кожного використання промийте деталі теплою водою з милом.', 'Не кип’ятіть силіконовий наконечник.'],
      },
    ],
    popularity: 64,
    addedAt: '2025-09-18',
  },
]
