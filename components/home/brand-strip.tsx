import Link from 'next/link'
import { getBrandProducts } from '@/lib/catalog'
import { brands } from '@/lib/brands'
import { pluralize } from '@/lib/format'

export function BrandStrip() {
  return (
    <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {brands.map((brand) => {
        const count = getBrandProducts(brand.slug).length
        return (
          <li key={brand.slug}>
            <Link
              href={`/brand/${brand.slug}`}
              className="flex h-full flex-col gap-2 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
            >
              <span className="font-display text-lg font-bold text-foreground">{brand.name}</span>
              <span className="text-sm text-muted-foreground">
                {count} {pluralize(count, ['товар', 'товари', 'товарів'])}
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
