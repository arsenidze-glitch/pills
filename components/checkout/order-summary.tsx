'use client'

import { Minus, Plus } from 'lucide-react'
import Image from 'next/image'
import { type FormEvent } from 'react'
import { MAX_QUANTITY, removeCartLine, setCartLineQuantity, type CartItem } from '@/lib/cart'
import { FREE_DELIVERY_FROM } from '@/lib/checkout'
import { formatUAH } from '@/lib/products'
import { compactPrimaryButton, primaryButton } from '@/lib/styles'
import { cn } from '@/lib/utils'

type PromoState = { code: string; percent: number } | null

type OrderSummaryProps = {
  items: CartItem[]
  subtotal: number
  discount: number
  deliveryCost: number
  paymentFee: number
  total: number
  promo: PromoState
  promoInput: string
  promoError: string | null
  onPromoInputChange: (value: string) => void
  onApplyPromo: () => void
}

function QuantityStepper({ item }: { item: CartItem }) {
  return (
    <div role="group" aria-label={`Кількість: ${item.product.name}`} className="flex h-9 items-center gap-1 rounded-full border border-border bg-background px-1">
      <button
        type="button"
        aria-label={`Зменшити кількість: ${item.product.name}`}
        disabled={item.quantity <= 1}
        onClick={() => setCartLineQuantity(item.key, item.quantity - 1)}
        className="flex size-7 items-center justify-center rounded-full transition-colors hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none disabled:opacity-40"
      >
        <Minus className="size-3.5" aria-hidden="true" />
      </button>
      <span className="min-w-6 text-center text-sm font-semibold tabular-nums" aria-live="polite">
        {item.quantity}
      </span>
      <button
        type="button"
        aria-label={`Збільшити кількість: ${item.product.name}`}
        disabled={item.quantity >= MAX_QUANTITY}
        onClick={() => setCartLineQuantity(item.key, item.quantity + 1)}
        className="flex size-7 items-center justify-center rounded-full transition-colors hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none disabled:opacity-40"
      >
        <Plus className="size-3.5" aria-hidden="true" />
      </button>
    </div>
  )
}

function Totals({
  subtotal,
  discount,
  deliveryCost,
  paymentFee,
  total,
  promo,
}: Pick<OrderSummaryProps, 'subtotal' | 'discount' | 'deliveryCost' | 'paymentFee' | 'total' | 'promo'>) {
  const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_FROM - subtotal)

  return (
    <div className="flex flex-col gap-4">
      <dl className="flex flex-col gap-2.5 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Товари</dt>
          <dd className="font-medium tabular-nums">{formatUAH(subtotal)}</dd>
        </div>
        {promo && (
          <div className="flex justify-between gap-4 text-primary">
            <dt>Знижка {promo.percent}%</dt>
            <dd className="font-medium tabular-nums">−{formatUAH(discount)}</dd>
          </div>
        )}
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Доставка</dt>
          <dd className="font-medium tabular-nums">
            {deliveryCost === 0 ? 'Безкоштовно' : formatUAH(deliveryCost)}
          </dd>
        </div>
        {paymentFee > 0 && (
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Комісія за накладений платіж</dt>
            <dd className="font-medium tabular-nums">{formatUAH(paymentFee)}</dd>
          </div>
        )}
      </dl>

      {remainingForFreeDelivery > 0 && subtotal > 0 && (
        <p className="rounded-2xl bg-secondary px-4 py-3 text-sm text-secondary-foreground">
          Додайте ще {formatUAH(remainingForFreeDelivery)}, і доставка буде безкоштовною.
        </p>
      )}

      <div className="flex items-end justify-between gap-4 border-t border-border pt-4">
        <span className="font-semibold">Разом</span>
        <span className="font-display text-3xl font-extrabold tabular-nums">{formatUAH(total)}</span>
      </div>
    </div>
  )
}

export function OrderSummary({
  items,
  promo,
  promoInput,
  promoError,
  onPromoInputChange,
  onApplyPromo,
  ...totals
}: OrderSummaryProps) {
  function handlePromoSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onApplyPromo()
  }

  return (
    <aside
      aria-labelledby="summary-heading"
      className="flex flex-col gap-6 rounded-3xl border border-border bg-card p-6 lg:sticky lg:top-44 lg:self-start"
    >
      <h2 id="summary-heading" className="font-display text-xl font-bold">
        Ваше замовлення
      </h2>

      <ul className="flex flex-col gap-5">
        {items.map((item) => (
          <li key={item.key} className="flex gap-4">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-muted">
              <Image src={item.product.image} alt="" fill sizes="80px" className="object-cover" />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <div className="flex justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{item.product.name}</p>
                  <p className="text-xs text-muted-foreground">{item.variant.label}</p>
                </div>
                <p className="shrink-0 font-semibold tabular-nums">{formatUAH(item.lineTotal)}</p>
              </div>
              <div className="flex items-center justify-between gap-3">
                <QuantityStepper item={item} />
                <button
                  type="button"
                  onClick={() => removeCartLine(item.key)}
                  className="rounded text-sm text-muted-foreground underline-offset-4 hover:text-destructive hover:underline focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
                >
                  Видалити
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-2">
        <form onSubmit={handlePromoSubmit} className="flex gap-2">
          <label htmlFor="promo-code" className="sr-only">
            Промокод
          </label>
          <input
            id="promo-code"
            value={promoInput}
            onChange={(event) => onPromoInputChange(event.target.value)}
            placeholder="Промокод"
            autoComplete="off"
            className="h-11 min-w-0 flex-1 rounded-full border border-input bg-background px-4 text-sm uppercase placeholder:normal-case placeholder:text-muted-foreground focus:border-primary focus:ring-3 focus:ring-ring/25 focus:outline-none"
          />
          <button type="submit" className={cn(compactPrimaryButton, 'h-11 px-5')}>
            Застосувати
          </button>
        </form>
        {promoError && (
          <p role="alert" className="text-sm text-destructive">
            {promoError}
          </p>
        )}
        {promo && <p className="text-sm font-medium text-primary">Промокод {promo.code} застосовано</p>}
      </div>

      <Totals promo={promo} {...totals} />

      <button type="submit" form="checkout-form" className={cn(primaryButton, 'w-full')}>
        Підтвердити замовлення
      </button>
    </aside>
  )
}
