import { ProductCard } from '@/components/product-card'
import type { Product } from '@/lib/types'
import { cn } from '@/lib/utils'

export function ProductGrid({ products, className }: { products: Product[]; className?: string }) {
  return (
    <ul className={cn('grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3', className)}>
      {products.map((product) => (
        <li key={product.slug} className="min-w-0">
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  )
}
