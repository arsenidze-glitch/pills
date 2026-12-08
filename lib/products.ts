import { Baby, HeartPulse, Leaf, Pill, type LucideIcon } from 'lucide-react'

export type CategorySlug = 'liky' | 'bady' | 'medtekhnika' | 'dytiachi'

export type ProductForm = 'Таблетки' | 'Капсули' | 'Краплі' | 'Сироп' | 'Пристрій'

export type ProductKind = 'medicine' | 'supplement' | 'device'

export type Variant = {
  id: string
  label: string
  price: number
  oldPrice?: number
  inStock: boolean
}

export type Spec = { label: string; value: string }

export type Product = {
  slug: string
  name: string
  brand: string
  category: CategorySlug
  kind: ProductKind
  form: ProductForm
  image: string
  summary: string
  description: string
  usage: string
  contraindications: string
  badges: string[]
  variantLabel: string
  variants: Variant[]
  prescriptionRequired: boolean
  specs: Spec[]
  popularity: number
  addedAt: string
}

export type Review = {
  id: string
  productSlug: string
  author: string
  date: string
  rating: number
  title: string
  text: string
  verifiedPurchase: boolean
}

export type Category = {
  slug: CategorySlug
  title: string
  description: string
  icon: LucideIcon
}

export const categories: Category[] = [
  {
    slug: 'liky',
    title: 'Ліки',
    description: 'Безрецептурні препарати для щоденних потреб',
    icon: Pill,
  },
  {
    slug: 'bady',
    title: 'БАДи та вітаміни',
    description: 'Омега-3, магній, вітамін D і щоденна підтримка',
    icon: Leaf,
  },
  {
    slug: 'medtekhnika',
    title: 'Медтехніка',
    description: 'Тонометри, термометри та контроль вдома',
    icon: HeartPulse,
  },
  {
    slug: 'dytiachi',
    title: 'Для дітей',
    description: 'Засоби для малюків і школярів',
    icon: Baby,
  },
]

export const products: Product[] = [
  {
    slug: 'omega-3-1000',
    name: 'Омега-3 1000 мг',
    brand: 'NordLife',
    category: 'bady',
    kind: 'supplement',
    form: 'Капсули',
    image: '/images/omega-3.png',
    summary: 'Риб’ячий жир з EPA та DHA для серця, судин і концентрації.',
    description:
      'Омега-3 у м’яких капсулах з високим вмістом EPA та DHA. Підтримує нормальну роботу серцево-судинної системи та здоров’я мозку. Капсули без запаху, зручні для щоденного прийому.',
    usage: 'Приймати по 1 капсулі 1 раз на день під час їжі, запивши водою.',
    contraindications:
      'Індивідуальна непереносимість компонентів. Перед застосуванням проконсультуйтеся з лікарем.',
    badges: ['Хіт продажів'],
    variantLabel: 'Упаковка',
    variants: [
      { id: '30', label: '30 капсул', price: 540, oldPrice: 620, inStock: true },
      { id: '60', label: '60 капсул', price: 960, inStock: true },
      { id: '120', label: '120 капсул', price: 1690, oldPrice: 1890, inStock: true },
    ],
    prescriptionRequired: false,
    specs: [
      { label: 'Форма випуску', value: 'М’які капсули' },
      { label: 'EPA + DHA', value: '600 мг у 2 капсулах' },
      { label: 'Порція', value: '1 капсула' },
      { label: 'Рекомендований прийом', value: '1 раз на день' },
      { label: 'Упаковка', value: '30, 60 або 120 капсул' },
    ],
    popularity: 98,
    addedAt: '2026-02-10',
  },
  {
    slug: 'vitamin-d3-krapli',
    name: 'Вітамін D3 2000 МО, краплі',
    brand: 'SunDrop',
    category: 'bady',
    kind: 'supplement',
    form: 'Краплі',
    image: '/images/vitamin-d3.png',
    summary: 'Холекальциферол у олії для кісток, імунітету та настрою.',
    description:
      'Вітамін D3 у зручній краплинній формі з олією середніх ланцюгів для кращого засвоєння. Один дозатор — один щоденний прийом.',
    usage: 'Дорослим — 1 крапля-доза (2000 МО) щодня, під час їжі.',
    contraindications:
      'Гіперкальціємія, підвищена чутливість до компонентів. Консультація лікаря обов’язкова при прийомі інших вітамінів D.',
    badges: ['Новинка'],
    variantLabel: 'Об’єм',
    variants: [
      { id: '10ml', label: '10 мл', price: 395, inStock: true },
      { id: '20ml', label: '20 мл', price: 640, oldPrice: 710, inStock: false },
    ],
    prescriptionRequired: false,
    specs: [
      { label: 'Форма випуску', value: 'Олійні краплі' },
      { label: 'Доза', value: '2000 МО в 1 краплі' },
      { label: 'Основа', value: 'Олія середніх ланцюгів' },
      { label: 'Для кого', value: 'Дорослі' },
    ],
    popularity: 84,
    addedAt: '2026-03-02',
  },
  {
    slug: 'magnesium-b6',
    name: 'Магній B6 forte',
    brand: 'CalmCore',
    category: 'bady',
    kind: 'supplement',
    form: 'Таблетки',
    image: '/images/magnesium-b6.png',
    summary: 'Магній цитрат з вітаміном B6 для нервової системи та м’язів.',
    description:
      'Поєднання магнію цитрату та вітаміну B6, яке сприяє нормальному функціонуванню нервової системи та зменшенню втоми.',
    usage: 'Дорослим — по 1–2 таблетки на день під час їжі.',
    contraindications:
      'Ниркова недостатність, вагітність і лактація — лише за рекомендацією лікаря.',
    badges: ['Вигідна ціна'],
    variantLabel: 'Упаковка',
    variants: [
      { id: '60', label: '60 таблеток', price: 389, oldPrice: 450, inStock: false },
      { id: '120', label: '120 таблеток', price: 689, inStock: false },
    ],
    prescriptionRequired: false,
    specs: [
      { label: 'Форма випуску', value: 'Таблетки, вкриті оболонкою' },
      { label: 'Магній', value: '375 мг (цитрат)' },
      { label: 'Вітамін B6', value: '10 мг' },
      { label: 'Порція', value: '1–2 таблетки' },
    ],
    popularity: 71,
    addedAt: '2025-11-18',
  },
  {
    slug: 'ibuprofen-200',
    name: 'Ібупрофен 200 мг',
    brand: 'MedLine',
    category: 'liky',
    kind: 'medicine',
    form: 'Таблетки',
    image: '/images/ibuprofen.png',
    summary: 'Знеболювальне та жарознижувальне засіб у таблетках, без рецепта.',
    description:
      'Нестероїдний протизапальний засіб для полегшення болю помірної інтенсивності (головний біль, зубний біль, м’язовий біль) та зниження температури.',
    usage: 'Дорослим — по 1 таблетці 3–4 рази на добу з інтервалом не менше 4 годин. Максимум 6 таблеток на добу.',
    contraindications:
      'Виразка шлунка, порушення згортання крові, ниркова або печінкова недостатність, вагітність (III триместр). Прочитайте інструкцію перед застосуванням.',
    badges: ['Без рецепта'],
    variantLabel: 'Упаковка',
    variants: [
      { id: '10', label: '10 таблеток', price: 45, inStock: true },
      { id: '20', label: '20 таблеток', price: 78, oldPrice: 86, inStock: true },
    ],
    prescriptionRequired: false,
    specs: [
      { label: 'Діюча речовина', value: 'Ібупрофен 200 мг' },
      { label: 'Форма випуску', value: 'Таблетки, вкриті оболонкою' },
      { label: 'Відпуск', value: 'Без рецепта' },
      { label: 'Термін придатності', value: '3 роки' },
    ],
    popularity: 90,
    addedAt: '2025-09-05',
  },
  {
    slug: 'tonometr-avtomatychnyi',
    name: 'Тонометр автоматичний на плече',
    brand: 'CardioCare',
    category: 'medtekhnika',
    kind: 'device',
    form: 'Пристрій',
    image: '/images/tonometer.png',
    summary: 'Точне вимірювання тиску й пульсу з пам’яттю на 2 користувачів.',
    description:
      'Автоматичний тонометр з манжетою на плече. Виявляє аритмію, зберігає результати для двох користувачів та показує класифікацію тиску за рекомендаціями ВООЗ.',
    usage: 'Вимірювання — в спокійному стані, сидячи, після 5 хвилин відпочинку. Манжета на рівні серця.',
    contraindications:
      'Не призначений для дітей до 12 років. Перед змінами терапії порівнюйте показники з лікарем.',
    badges: ['Гарантія 2 роки'],
    variantLabel: 'Колір',
    variants: [
      { id: 'white', label: 'Білий', price: 1290, oldPrice: 1490, inStock: true },
      { id: 'mint', label: 'М’ятний', price: 1290, oldPrice: 1490, inStock: true },
    ],
    prescriptionRequired: false,
    specs: [
      { label: 'Тип', value: 'Автоматичний, на плече' },
      { label: 'Пам’ять', value: '2 × 60 вимірювань' },
      { label: 'Індикатор аритмії', value: 'Так' },
      { label: 'Живлення', value: '4 × AA або адаптер' },
      { label: 'Гарантія', value: '2 роки' },
    ],
    popularity: 93,
    addedAt: '2026-01-21',
  },
  {
    slug: 'syrup-vid-kashlyu-dytyachyi',
    name: 'Сироп від кашлю дитячий',
    brand: 'Little Leaf',
    category: 'dytiachi',
    kind: 'medicine',
    form: 'Сироп',
    image: '/images/kids-syrup.png',
    summary: 'Рослинний сироп з малиновим смаком для дітей від 3 років.',
    description:
      'Сироп на основі екстракту подорожника з м’яким смаком малини. Полегшує відходження мокротиння та заспокоює подразнення в горлі.',
    usage: 'Діти 3–6 років — 5 мл 3 рази на добу. Діти 6–12 років — 10 мл 3 рази на добу. Користуйтеся дозувальною ложкою.',
    contraindications:
      'Дітям до 3 років не застосовувати. Не рекомендовано при цукровому діабеті без консультації лікаря.',
    badges: ['Без рецепта'],
    variantLabel: 'Об’єм',
    variants: [
      { id: '100', label: '100 мл', price: 189, inStock: true },
      { id: '200', label: '200 мл', price: 292, oldPrice: 330, inStock: true },
    ],
    prescriptionRequired: false,
    specs: [
      { label: 'Форма випуску', value: 'Сироп' },
      { label: 'Вік', value: 'від 3 років' },
      { label: 'Основа', value: 'Екстракт подорожника' },
      { label: 'Дозувальна ложка', value: 'Входить у комплект' },
    ],
    popularity: 80,
    addedAt: '2026-02-26',
  },
]

export const reviews: Review[] = [
  {
    id: 'r1',
    productSlug: 'omega-3-1000',
    author: 'Олена К.',
    date: '2026-03-14',
    rating: 5,
    title: 'Капсули без запаху і легко ковтаються',
    text: 'Беру третій місяць. Після першої упаковки стало помітно легше з концентрацією вдень. Доставка приїхала на наступний день.',
    verifiedPurchase: true,
  },
  {
    id: 'r2',
    productSlug: 'omega-3-1000',
    author: 'Максим Д.',
    date: '2026-02-02',
    rating: 4,
    title: 'Хороше співвідношення ціни і якості',
    text: 'Купував 120 капсул, вийшло вигідніше, ніж по 30. Мінус один — упаковка могла б бути компактнішою.',
    verifiedPurchase: true,
  },
  {
    id: 'r3',
    productSlug: 'omega-3-1000',
    author: 'Ірина П.',
    date: '2025-12-21',
    rating: 5,
    title: 'Рекомендую',
    text: 'Попросила фармацевта підказати варіант без запаху риби — отримала повну консультацію в чаті за пару хвилин.',
    verifiedPurchase: true,
  },
  {
    id: 'r4',
    productSlug: 'tonometr-avtomatychnyi',
    author: 'Андрій Л.',
    date: '2026-04-02',
    rating: 5,
    title: 'Точний і простий',
    text: 'Порівняв з показниками в поліклініці — відхилення мінімальні. Манжета зручна, пам’ять на двох користувачів дуже доречна в сім’ї.',
    verifiedPurchase: true,
  },
  {
    id: 'r5',
    productSlug: 'tonometr-avtomatychnyi',
    author: 'Тетяна Ш.',
    date: '2026-01-11',
    rating: 5,
    title: 'Тихий і швидкий',
    text: 'Вимірює за хвилину, майже без шуму. Інструкція українською, все зрозуміло навіть без підказок.',
    verifiedPurchase: true,
  },
  {
    id: 'r6',
    productSlug: 'tonometr-avtomatychnyi',
    author: 'Віктор Г.',
    date: '2025-10-08',
    rating: 4,
    title: 'Добрий пристрій',
    text: 'Працює стабільно вже пів року. Плюс — індикатор аритмії. Батарейки йдуть швидше, ніж очікувалося.',
    verifiedPurchase: false,
  },
  {
    id: 'r7',
    productSlug: 'ibuprofen-200',
    author: 'Оксана Р.',
    date: '2026-03-27',
    rating: 4,
    title: 'Діє швидко',
    text: 'Допомагає при головному болю за 30–40 хвилин. Упаковка зручна, таблетки не крошаться.',
    verifiedPurchase: true,
  },
  {
    id: 'r8',
    productSlug: 'ibuprofen-200',
    author: 'Денис В.',
    date: '2026-01-19',
    rating: 5,
    title: 'Завжди в аптечці',
    text: 'Беру 20 таблеток — вистачає на декілька застуд. Ціна нормальна, відправка швидка.',
    verifiedPurchase: true,
  },
]

export function formatUAH(amount: number) {
  return new Intl.NumberFormat('uk-UA', {
    style: 'currency',
    currency: 'UAH',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug)
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug)
}

export function getProductsByCategory(slug: CategorySlug) {
  return products.filter((product) => product.category === slug)
}

export function getReviewsForProduct(slug: string) {
  return reviews.filter((review) => review.productSlug === slug)
}

export function getReviewStats(slug: string) {
  const productReviews = getReviewsForProduct(slug)
  if (productReviews.length === 0) return null

  const distribution = [5, 4, 3, 2, 1].map((stars) => {
    const count = productReviews.filter((review) => review.rating === stars).length
    return { stars, count, share: count / productReviews.length }
  })
  const average =
    productReviews.reduce((sum, review) => sum + review.rating, 0) / productReviews.length

  return { average, total: productReviews.length, distribution }
}

export function getMinPrice(product: Product) {
  return Math.min(...product.variants.map((variant) => variant.price))
}

export function getVariant(product: Product, variantId: string) {
  return product.variants.find((variant) => variant.id === variantId)
}

export function isProductInStock(product: Product) {
  return product.variants.some((variant) => variant.inStock)
}

export function getDefaultVariant(product: Product) {
  const inStock = product.variants.filter((variant) => variant.inStock)
  const candidates = inStock.length > 0 ? inStock : product.variants
  return candidates.reduce((cheapest, variant) =>
    variant.price < cheapest.price ? variant : cheapest,
  )
}
