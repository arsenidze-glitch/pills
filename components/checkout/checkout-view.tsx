'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useActionState, useEffect, useState } from 'react'
import { placeOrder } from '@/app/checkout/actions'
import { CheckoutForm } from '@/components/checkout/checkout-form'
import { OrderSummary } from '@/components/checkout/order-summary'
import { clearCart, useCartLines } from '@/lib/cart'
import type { DeliveryId, PaymentId } from '@/lib/checkout'
import {
  calculateOrder,
  type CheckoutFields,
  initialCheckoutFields,
  initialOrderState,
  resolveOrderLines,
  type TextFieldName,
} from '@/lib/order'
import { primaryButton } from '@/lib/styles'

function EmptyCart() {
  return (
    <div className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center">
      <p className="font-display text-xl font-bold text-foreground">Кошик порожній</p>
      <p className="max-w-md text-muted-foreground">Додайте товари з каталогу, і вони з’являться тут.</p>
      <Link href="/catalog/all" className={primaryButton}>
        Перейти до каталогу
      </Link>
    </div>
  )
}

export function CheckoutView() {
  const router = useRouter()
  const lines = useCartLines()
  const [fields, setFields] = useState<CheckoutFields>(initialCheckoutFields)
  const [state, formAction, isPending] = useActionState(placeOrder, initialOrderState)

  const items = resolveOrderLines(lines)
  const totals = calculateOrder({
    items,
    deliveryId: fields.deliveryId,
    paymentId: fields.paymentId,
    promoCode: fields.promo,
  })
  const linesPayload = JSON.stringify(
    lines.map(({ productSlug, variantId, quantity }) => ({ productSlug, variantId, quantity })),
  )

  useEffect(() => {
    if (state.status !== 'success' || !state.orderNumber) return
    clearCart()
    router.push(`/checkout/success?order=${state.orderNumber}`)
  }, [state, router])

  function handleTextChange(name: TextFieldName, value: string) {
    setFields((previous) => ({ ...previous, [name]: value }))
  }

  function handleDeliveryChange(deliveryId: DeliveryId) {
    setFields((previous) => ({ ...previous, deliveryId }))
  }

  function handlePaymentChange(paymentId: PaymentId) {
    setFields((previous) => ({ ...previous, paymentId }))
  }

  function handleConsentChange(consent: boolean) {
    setFields((previous) => ({ ...previous, consent }))
  }

  if (lines.length === 0 && state.status !== 'success') return <EmptyCart />

  return (
    <form action={formAction} className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start">
      <input type="hidden" name="lines" value={linesPayload} />
      <CheckoutForm
        fields={fields}
        errors={state.errors ?? {}}
        onTextChange={handleTextChange}
        onDeliveryChange={handleDeliveryChange}
        onPaymentChange={handlePaymentChange}
        onConsentChange={handleConsentChange}
      />
      <OrderSummary
        items={items}
        totals={totals}
        isPending={isPending}
        message={state.status === 'error' ? state.message : undefined}
      />
    </form>
  )
}
