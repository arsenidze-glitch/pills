'use client'

import { Minus, Plus, RotateCcw, ShieldCheck, Truck } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { AddToCartButton } from '@/components/add-to-cart-button'
import { MAX_QUANTITY } from '@/lib/cart'
import { formatUAH, getDefaultVariant, getVariant, type Product } from '@/lib/products'
import { secondaryButton } from '@/lib/styles'
import { cn } from '@/lib/utils'

type ProductPurchaseProps = {
  product: Product
}

export function ProductPurchase({ product }: ProductPurchaseProps) {
  const [variantId, setVariantId] = useState(getDefaultVariant(product).id)
  const [quantity, setQuantity] = useState(1)

  const selected = getVariant(product, variantId) ?? product.variants[0]
  const discountPercent = selected.oldPrice
    ? Math.round((1 - selected.price / selected.oldPrice) * 100)
    : 0

  function selectVariant(id: string) {
    setVariantId(id)
    setQuantity(1)
  }

  return (
    <div className="flex flex-col gap-6 rounded-3xl border border-border bg-card p-6 sm:p-8">
      <fieldset className="flex flex-col gap-3">
        <legend className="text-sm font-semibold">
          {product.variantLabel}: <span className="text-primary">{selected.label}</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {product.variants.map((variant) => (
            <label key={variant.id} className="relative min-w-28 flex-1 sm:flex-none">
              <input
                type="radio"
                name={`variant-${product.slug}`}
                value={variant.id}
                checked={variant.id === selected.id}
                disabled={!variant.inStock}
                onChange={() => selectVariant(variant.id)}
                className="peer sr-only"
              />
              <span className="flex min-h-12 cursor-pointer flex-col items-center justify-center rounded-2xl border border-border px-4 py-2 text-center text-sm font-semibold transition-colors peer-hover:border-primary peer-checked:border-primary peer-checked:bg-secondary peer-checked:text-primary peer-focus-visible:ring-3 peer-focus-visible:ring-ring/40 peer-disabled:cursor-not-allowed peer-disabled:opacity-50">
                {variant.label}
                {!variant.inStock && (
                  <span className="text-xs font-normal text-muted-foreground">немає в наявності</span>
                )}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
        <p className="font-display text-4xl font-extrabold tabular-nums">
          {formatUAH(selected.price)}
        </p>
        {selected.oldPrice && (
          <>
            <p className="pb-1 text-lg text-muted-foreground line-through tabular-nums">
              {formatUAH(selected.oldPrice)}
            </p>
            <p className="mb-2 rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-accent-foreground tabular-nums">
              −{discountPercent}%
            </p>
          </>
        )}
      </div>

      <p className="flex items-center gap-2 text-sm font-medium">
        <span
          className={cn('size-2.5 rounded-full', selected.inStock ? 'bg-primary' : 'bg-muted-foreground')}
          aria-hidden="true"
        />
        {selected.inStock ? 'В наявності, відправимо сьогодні' : 'Немає в наявності'}
      </p>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div
          role="group"
          aria-label="Кількість"
          className="flex h-12 items-center justify-between rounded-full border border-border bg-background px-2 sm:w-36"
        >
          <button
            type="button"
            aria-label="Зменшити кількість"
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
            disabled={quantity <= 1 || !selected.inStock}
            className="flex size-9 items-center justify-center rounded-full transition-colors hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none disabled:opacity-40"
          >
            <Minus className="size-4" aria-hidden="true" />
          </button>
          <span className="min-w-8 text-center font-semibold tabular-nums" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Збільшити кількість"
            onClick={() => setQuantity((current) => Math.min(MAX_QUANTITY, current + 1))}
            disabled={quantity >= MAX_QUANTITY || !selected.inStock}
            className="flex size-9 items-center justify-center rounded-full transition-colors hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none disabled:opacity-40"
          >
            <Plus className="size-4" aria-hidden="true" />
          </button>
        </div>

        <AddToCartButton
          productSlug={product.slug}
          variantId={selected.id}
          quantity={quantity}
          disabled={!selected.inStock}
          size="large"
          className="flex-1"
        />
      </div>

      <Link href="/checkout" className={cn(secondaryButton, 'w-full')}>
        Перейти до оформлення
      </Link>

      <ul className="grid gap-3 border-t border-border pt-6 text-sm">
        <li className="flex items-center gap-3">
          <Truck className="size-5 shrink-0 text-primary" aria-hidden="true" />
          Доставка сьогодні, якщо замовите до 16:00
        </li>
        <li className="flex items-center gap-3">
          <ShieldCheck className="size-5 shrink-0 text-primary" aria-hidden="true" />
          Оригінальна продукція від перевірених виробників
        </li>
        <li className="flex items-center gap-3">
          <RotateCcw className="size-5 shrink-0 text-primary" aria-hidden="true" />
          Повернення товару протягом 14 днів
        </li>
      </ul>
    </div>
  )
}
