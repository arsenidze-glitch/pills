import Link from 'next/link'
import { CategoryIcon } from '@/components/category-icon'
import { countProductsInCategory } from '@/lib/catalog'
import { categories } from '@/lib/categories'
import { pluralize } from '@/lib/format'

export function CategoryTiles() {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {categories.map((category) => {
        const count = countProductsInCategory(category.slug)
        return (
          <li key={category.slug}>
            <Link
              href={`/catalog/${category.slug}`}
              className="group flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <CategoryIcon slug={category.slug} className="size-6" />
              </span>
              <span className="flex flex-col gap-1">
                <span className="font-display text-lg font-bold text-foreground">{category.title}</span>
                <span className="text-sm leading-relaxed text-muted-foreground">{category.description}</span>
              </span>
              <span className="mt-auto text-sm font-medium text-primary">
                {count} {pluralize(count, ['товар', 'товари', 'товарів'])}
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
