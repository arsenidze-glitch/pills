import { Baby, HeartPulse, Leaf, Pill, type LucideIcon } from 'lucide-react'
import type { CategorySlug } from '@/lib/types'

const icons: Record<CategorySlug, LucideIcon> = {
  liky: Pill,
  bady: Leaf,
  medtekhnika: HeartPulse,
  dytiachi: Baby,
}

export function CategoryIcon({ slug, className }: { slug: CategorySlug; className?: string }) {
  const Icon = icons[slug]
  return <Icon className={className} aria-hidden="true" />
}
