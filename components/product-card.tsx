import Image from 'next/image'
import Link from 'next/link'
import { AddToCartButton } from '@/components/add-to-cart-button'
import { Rating } from '@/components/rating'
import {
  formatUAH,
  getDefaultVariant,
  getReviewStats,
  isProductInStock,
  type Product,
} from '@/lib/products'

type ProductCardProps = {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const stats = getReviewStats(product.slug)
  const defaultVariant = getDefaultVariant(product)
  const inStock = isProductInStock(product)
  const hasSeveralVariants = product.variants.length > 1
  const [badge] = product.badges

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-shadow hover:shadow-xl hover:shadow-primary/10">
      <Link
        href={`/product/${product.slug}`}
        className="flex flex-1 flex-col gap-3 p-3 pb-0 focus-visible:outline-none focus-visible:[&_h3]:text-primary"
      >
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted">
          <Image
            src={product.image}
            alt=""
            fill
            sizes="(min-width: 1280px) 280px, (min-width: 640px) 40vw, 90vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {badge && (
            <span className="absolute top-3 left-3 rounded-full bg-card/95 px-2.5 py-1 text-xs font-semibold text-foreground">
              {badge}
            </span>
          )}
          {!inStock && (
            <span className="absolute inset-x-3 bottom-3 rounded-full bg-foreground/90 px-3 py-1.5 text-center text-xs font-semibold text-background">
              Немає в наявності
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1.5 px-1">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            {product.brand}
          </p>
          <h3 className="line-clamp-2 font-display text-base leading-snug font-bold transition-colors group-hover:text-primary">
            {product.name}
          </h3>
          {stats && <Rating value={stats.average} count={stats.total} className="text-xs" />}
        </div>
      </Link>

      <div className="flex flex-wrap items-end justify-between gap-3 p-4">
        <div className="flex flex-col">
          {hasSeveralVariants && <span className="text-xs text-muted-foreground">від</span>}
          <span className="font-display text-xl font-extrabold tabular-nums">
            {formatUAH(defaultVariant.price)}
          </span>
          {defaultVariant.oldPrice && (
            <span className="text-sm text-muted-foreground line-through tabular-nums">
              {formatUAH(defaultVariant.oldPrice)}
            </span>
          )}
        </div>
        <AddToCartButton
          productSlug={product.slug}
          variantId={defaultVariant.id}
          disabled={!inStock}
        />
      </div>
    </article>
  )
}
