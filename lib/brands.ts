import type { Brand } from '@/lib/types'

export const brands: Brand[] = [
  {
    slug: 'medline',
    name: 'MedLine',
    description: 'Знеболювальні, засоби для горла та від алергії для домашньої аптечки.',
  },
  {
    slug: 'nordlife',
    name: 'NordLife',
    description: 'Вітаміни та харчові добавки для серця, суглобів і щоденної енергії.',
  },
  {
    slug: 'cardiocare',
    name: 'CardioCare',
    description: 'Побутові медичні прилади для контролю тиску, температури та пульсу.',
  },
  {
    slug: 'littleleaf',
    name: 'Little Leaf',
    description: 'Засоби та пристрої для догляду за дітьми від народження до школи.',
  },
]

export function getBrandBySlug(slug: string) {
  return brands.find((brand) => brand.slug === slug)
}
