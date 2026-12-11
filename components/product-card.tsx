import Link from 'next/link'
import { AddToCartButton } from '@/components/add-to-cart-button'
import { Price } from '@/components/price'
import { Rating } from '@/components/rating'
import { getBrandBySlug } from '@/lib/brands'
import { getDefaultVariant, getStartingVariant, isInStock } from '@/lib/catalog'
import { getProductRating } from '@/lib/reviews'
import type { Product } from '@/lib/types'

export function ProductCard({ product }: { product: Product }) {
  const brand = getBrandBySlug(product.brandSlug)
  const startingVariant = getStartingVariant(product)
  const addVariant = getDefaultVariant(product)
  const rating = getProductRating(product.slug)
  const productHref = `/product/${product.slug}`
  const image = product.images[0]

  return (
    <article
      data-product-card
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg hover:shadow-primary/10"
    >
      <Link href={productHref} className="relative block bg-secondary/60 p-4 focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none">
        <div data-product-media className="relative aspect-square overflow-hidden rounded-xl bg-muted">
          <img
            src={image}
            alt={product.name}
            loading="lazy"
            className="size-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        {product.badges[0] && (
          <span className="absolute top-6 left-6 rounded-full bg-card px-3 py-1 text-xs font-semibold text-foreground shadow-sm">
            {product.badges[0]}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        {brand && <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{brand.name}</p>}
        <h3 className="text-base leading-snug font-semibold text-foreground">
          <Link href={productHref} className="rounded-sm hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none">
            {product.name}
          </Link>
        </h3>
        <Rating value={rating.value} count={rating.count} />

        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-2">
          <div className="flex flex-col gap-0.5">
            {product.variants.length > 1 && <p className="text-xs text-muted-foreground">від</p>}
            <Price price={startingVariant.price} oldPrice={startingVariant.oldPrice} />
          </div>
          <AddToCartButton
            productSlug={product.slug}
            variantId={addVariant.id}
            productName={product.name}
            variantLabel={addVariant.label}
            image={image}
            disabled={!isInStock(product)}
          />
        </div>
      </div>
    </article>
  )
}
