'use client'

import { Minus, Plus, ShieldCheck, Truck } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { AddToCartButton } from '@/components/add-to-cart-button'
import { Price } from '@/components/price'
import { Rating } from '@/components/rating'
import { addCartLine } from '@/lib/cart'
import { formatPrice } from '@/lib/format'
import { MAX_LINE_QUANTITY } from '@/lib/order'
import { siteConfig } from '@/lib/site'
import { secondaryButton } from '@/lib/styles'
import type { Product } from '@/lib/types'
import { cn } from '@/lib/utils'
import { getDefaultVariant } from '@/lib/catalog'

type ProductPurchaseProps = {
  product: Product
  brandName?: string
  rating: { value: number; count: number }
}

const stepperButton =
  'flex size-11 items-center justify-center rounded-full text-foreground transition-colors hover:text-primary disabled:pointer-events-none disabled:opacity-40 focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none'

export function ProductPurchase({ product, brandName, rating }: ProductPurchaseProps) {
  const router = useRouter()
  const [selectedId, setSelectedId] = useState(getDefaultVariant(product).id)
  const [quantity, setQuantity] = useState(1)

  const variant = product.variants.find((option) => option.id === selectedId) ?? product.variants[0]
  const discountPercent = variant.oldPrice ? Math.round((1 - variant.price / variant.oldPrice) * 100) : 0

  function selectVariant(id: string) {
    setSelectedId(id)
    setQuantity(1)
  }

  function changeQuantity(next: number) {
    setQuantity(Math.min(Math.max(next, 1), MAX_LINE_QUANTITY))
  }

  function buyNow() {
    addCartLine(product.slug, variant.id, quantity)
    router.push('/checkout')
  }

  return (
    <section aria-labelledby="product-title" className="flex flex-col gap-6 rounded-3xl border border-border bg-card p-6 sm:p-8">
      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-2">
          {brandName && (
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">{brandName}</span>
          )}
          {product.badges.map((badge) => (
            <span key={badge} className="rounded-full border border-border px-3 py-1 text-xs font-semibold text-foreground">
              {badge}
            </span>
          ))}
        </div>
        <h1 id="product-title" className="font-display text-3xl leading-tight font-extrabold text-foreground sm:text-4xl">
          {product.name}
        </h1>
        <Rating value={rating.value} count={rating.count} />
        <p className="leading-relaxed text-muted-foreground">{product.summary}</p>
      </header>

      <fieldset className="flex flex-col gap-3">
        <legend className="text-sm font-semibold text-foreground">
          {product.variantAxis}: <span className="font-normal text-muted-foreground">{variant.label}</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {product.variants.map((option) => {
            const isSelected = option.id === variant.id
            return (
              <label
                key={option.id}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/40',
                  isSelected ? 'border-primary bg-secondary text-primary' : 'border-border bg-card text-foreground hover:border-primary',
                  !option.inStock && 'opacity-60',
                )}
              >
                <input
                  type="radio"
                  name="variant"
                  value={option.id}
                  checked={isSelected}
                  onChange={() => selectVariant(option.id)}
                  className="sr-only"
                />
                {option.label}
                {!option.inStock && <span className="text-xs text-muted-foreground">(немає)</span>}
              </label>
            )
          })}
        </div>
      </fieldset>

      <div className="flex flex-wrap items-center gap-3">
        <Price price={variant.price} oldPrice={variant.oldPrice} className="text-2xl" />
        {discountPercent > 0 && (
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
            −{discountPercent}%
          </span>
        )}
      </div>

      <p className={cn('flex items-center gap-2 text-sm font-medium', variant.inStock ? 'text-primary' : 'text-destructive')}>
        <span aria-hidden="true" className={cn('size-2 rounded-full', variant.inStock ? 'bg-primary' : 'bg-destructive')} />
        {variant.inStock ? `В наявності. Відправимо сьогодні, якщо замовите до ${siteConfig.dispatchCutoff}` : 'Тимчасово немає в наявності'}
      </p>

      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <div role="group" aria-label="Кількість" className="inline-flex items-center rounded-full border border-border bg-card">
            <button
              type="button"
              onClick={() => changeQuantity(quantity - 1)}
              disabled={quantity <= 1}
              aria-label="Зменшити кількість"
              className={stepperButton}
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <output aria-live="polite" className="min-w-10 text-center font-semibold tabular-nums">
              {quantity}
            </output>
            <button
              type="button"
              onClick={() => changeQuantity(quantity + 1)}
              disabled={quantity >= MAX_LINE_QUANTITY}
              aria-label="Збільшити кількість"
              className={stepperButton}
            >
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>
          <AddToCartButton
            productSlug={product.slug}
            variantId={variant.id}
            productName={product.name}
            variantLabel={variant.label}
            image={product.images[0]}
            quantity={quantity}
            disabled={!variant.inStock}
            size="large"
            className="flex-1"
          />
        </div>
        <button type="button" onClick={buyNow} disabled={!variant.inStock} className={`${secondaryButton} w-full disabled:opacity-50`}>
          Оформити зараз · {formatPrice(variant.price * quantity)}
        </button>
      </div>

      <ul className="grid gap-3 rounded-2xl bg-muted p-4 text-sm text-foreground">
        <li className="flex items-start gap-3">
          <Truck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <span>Безкоштовна доставка від {formatPrice(siteConfig.freeDeliveryFrom)}. Нова пошта, Укрпошта або самовивіз.</span>
        </li>
        <li className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <span>Оригінальна продукція від перевірених виробників.</span>
        </li>
      </ul>
    </section>
  )
}
