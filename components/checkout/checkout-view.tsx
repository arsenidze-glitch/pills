'use client'

import { Check, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { CheckoutForm } from '@/components/checkout/checkout-form'
import { OrderSummary } from '@/components/checkout/order-summary'
import { clearCart, resolveCartItems, useCartLines } from '@/lib/cart'
import {
  getDeliveryCost,
  getDeliveryOption,
  getDiscount,
  getPaymentOption,
  promoCodes,
  type DeliveryId,
  type PaymentId,
} from '@/lib/checkout'
import { primaryButton } from '@/lib/styles'

type AppliedPromo = { code: string; percent: number } | null

function createOrderNumber() {
  return `PLS-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
}

function EmptyCart() {
  return (
    <section
      aria-labelledby="empty-cart-heading"
      className="mx-auto flex max-w-xl flex-col items-center gap-6 rounded-4xl border border-dashed border-border bg-card px-6 py-16 text-center"
    >
      <span className="flex size-16 items-center justify-center rounded-full bg-secondary text-primary">
        <ShoppingBag className="size-7" aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-2">
        <h2 id="empty-cart-heading" className="font-display text-2xl font-bold">
          Кошик порожній
        </h2>
        <p className="text-muted-foreground">Додайте товари з каталогу, і вони з’являться тут.</p>
      </div>
      <Link href="/catalog/all" className={primaryButton}>
        Перейти до каталогу
      </Link>
    </section>
  )
}

function OrderConfirmation({ orderNumber }: { orderNumber: string }) {
  return (
    <section
      aria-labelledby="order-done-heading"
      className="mx-auto flex max-w-xl flex-col items-center gap-6 rounded-4xl border border-border bg-card px-6 py-16 text-center"
    >
      <span className="flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Check className="size-8" aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-2">
        <h2 id="order-done-heading" className="font-display text-3xl font-extrabold">
          Дякуємо! Замовлення прийнято
        </h2>
        <p className="text-muted-foreground">
          Номер замовлення:{' '}
          <span className="font-semibold text-foreground tabular-nums">{orderNumber}</span>
        </p>
      </div>
      <Link href="/catalog/all" className={primaryButton}>
        Продовжити покупки
      </Link>
    </section>
  )
}

export function CheckoutView() {
  const items = resolveCartItems(useCartLines())
  const [deliveryId, setDeliveryId] = useState<DeliveryId>('np-branch')
  const [paymentId, setPaymentId] = useState<PaymentId>('card')
  const [promoInput, setPromoInput] = useState('')
  const [promo, setPromo] = useState<AppliedPromo>(null)
  const [promoError, setPromoError] = useState<string | null>(null)
  const [orderNumber, setOrderNumber] = useState<string | null>(null)

  if (orderNumber) return <OrderConfirmation orderNumber={orderNumber} />
  if (items.length === 0) return <EmptyCart />

  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0)
  const deliveryCost = getDeliveryCost(getDeliveryOption(deliveryId), subtotal)
  const paymentFee = getPaymentOption(paymentId).fee
  const discount = promo ? getDiscount(subtotal, promo.percent) : 0
  const total = subtotal - discount + deliveryCost + paymentFee

  function applyPromo() {
    const code = promoInput.trim().toUpperCase()
    const percent = promoCodes[code]

    if (!percent) {
      setPromo(null)
      setPromoError('Промокод не знайдено. Перевірте написання.')
      return
    }

    setPromo({ code, percent })
    setPromoError(null)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setOrderNumber(createOrderNumber())
    clearCart()
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-12">
      <CheckoutForm
        subtotal={subtotal}
        deliveryId={deliveryId}
        paymentId={paymentId}
        onDeliveryChange={setDeliveryId}
        onPaymentChange={setPaymentId}
        onSubmit={handleSubmit}
      />
      <OrderSummary
        items={items}
        subtotal={subtotal}
        discount={discount}
        deliveryCost={deliveryCost}
        paymentFee={paymentFee}
        total={total}
        promo={promo}
        promoInput={promoInput}
        promoError={promoError}
        onPromoInputChange={setPromoInput}
        onApplyPromo={applyPromo}
      />
    </div>
  )
}
