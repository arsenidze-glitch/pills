import type { Review } from '@/lib/types'

/** Demo reviews generated per product. Replace with stored customer reviews. */

const authors = [
  'Оксана К.',
  'Ігор М.',
  'Наталія С.',
  'Андрій П.',
  'Марина Л.',
  'Дмитро Ш.',
  'Ірина Б.',
  'Олег Т.',
  'Катерина Г.',
  'Сергій В.',
]

const templates: { rating: number; title: string; body: string }[] = [
  {
    rating: 5,
    title: 'Все як очікувала',
    body: 'Упаковка цілісна, товар відповідає опису. Замовлення приїхало за два дні.',
  },
  {
    rating: 5,
    title: 'Швидка доставка',
    body: 'Замовила ввечері, наступного дня вже було у відділенні. Дякую за оперативність.',
  },
  {
    rating: 4,
    title: 'Добре, але можна краще',
    body: 'Якість нормальна, хотілося б більше варіантів фасування.',
  },
  {
    rating: 5,
    title: 'Беру вдруге',
    body: 'Результат стабільний, ціна адекватна. Порадила знайомим.',
  },
  {
    rating: 4,
    title: 'Зручно',
    body: 'Зручно, що в описі є і спосіб застосування, і застереження.',
  },
  {
    rating: 3,
    title: 'Середньо',
    body: 'Непогано, але упаковка могла б бути щільнішою.',
  },
  {
    rating: 5,
    title: 'Рекомендую',
    body: 'Порадив фармацевт, не пошкодувала. Все працює як треба.',
  },
  {
    rating: 4,
    title: 'Підійшло',
    body: 'Для домашньої аптечки саме те, що потрібно.',
  },
]

const reviewCache = new Map<string, Review[]>()

function hashSlug(value: string) {
  let hash = 0
  for (const char of value) {
    hash = (hash * 31 + char.charCodeAt(0)) % 100000
  }
  return hash
}

const pad = (value: number) => String(value).padStart(2, '0')

export function getProductReviews(productSlug: string): Review[] {
  const cached = reviewCache.get(productSlug)
  if (cached) return cached

  const seed = hashSlug(productSlug)
  const count = 4 + (seed % 5)
  const reviews = Array.from({ length: count }, (_, index) => {
    const template = templates[(seed + index * 3) % templates.length]
    const month = 1 + ((seed + index) % 6)
    const day = 1 + ((seed * 3 + index * 5) % 27)
    return {
      id: `${productSlug}-${index}`,
      productSlug,
      author: authors[(seed + index * 7) % authors.length],
      rating: template.rating,
      date: `2026-${pad(month)}-${pad(day)}`,
      title: template.title,
      body: template.body,
      verifiedPurchase: index % 3 !== 2,
    }
  })

  reviewCache.set(productSlug, reviews)
  return reviews
}

export function getProductRating(productSlug: string) {
  const reviews = getProductReviews(productSlug)
  const total = reviews.reduce((sum, review) => sum + review.rating, 0)
  return {
    value: Math.round((total / reviews.length) * 10) / 10,
    count: reviews.length,
  }
}

export function getRatingDistribution(reviews: Review[]) {
  const total = reviews.length || 1
  return [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((review) => Math.round(review.rating) === star).length
    return { star, count, share: Math.round((count / total) * 100) }
  })
}
