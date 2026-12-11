import type { Category } from '@/lib/types'

export const categories: Category[] = [
  {
    slug: 'liky',
    title: 'Ліки',
    description: 'Знеболювальні, засоби для горла та від алергії для домашньої аптечки.',
  },
  {
    slug: 'bady',
    title: 'БАДи та вітаміни',
    description: 'Омега-3, вітамін D3, магній і комплекси для щоденної підтримки.',
  },
  {
    slug: 'medtekhnika',
    title: 'Медтехніка',
    description: 'Тонометри, термометри та пульсоксиметри для контролю здоров’я вдома.',
  },
  {
    slug: 'dytiachi',
    title: 'Для дітей',
    description: 'Сиропи, вітаміни та гігієнічні пристрої для малюків і школярів.',
  },
]

export function getCategoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug)
}
