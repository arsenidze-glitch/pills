'use server'

import {
  type CheckoutFields,
  isDeliveryId,
  isPaymentId,
  isValidQuantity,
  MAX_ORDER_QUANTITY,
  type OrderLineInput,
  type OrderState,
  resolveOrderLines,
  validateCheckoutFields,
} from '@/lib/order'

function readText(formData: FormData, name: string) {
  const value = formData.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

function parseLines(raw: string): OrderLineInput[] | null {
  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return null
  }
  if (!Array.isArray(parsed)) return null

  const lines: OrderLineInput[] = []
  for (const item of parsed) {
    if (typeof item !== 'object' || item === null) return null
    const { productSlug, variantId, quantity } = item as Record<string, unknown>
    if (typeof productSlug !== 'string' || typeof variantId !== 'string' || typeof quantity !== 'number') {
      return null
    }
    lines.push({ productSlug, variantId, quantity })
  }
  return lines
}

export async function placeOrder(_previous: OrderState, formData: FormData): Promise<OrderState> {
  const deliveryRaw = readText(formData, 'deliveryId')
  const paymentRaw = readText(formData, 'paymentId')
  if (!isDeliveryId(deliveryRaw) || !isPaymentId(paymentRaw)) {
    return { status: 'error', message: 'Оберіть спосіб доставки та оплати.' }
  }

  const fields: CheckoutFields = {
    firstName: readText(formData, 'firstName'),
    lastName: readText(formData, 'lastName'),
    phone: readText(formData, 'phone'),
    email: readText(formData, 'email'),
    city: readText(formData, 'city'),
    address: readText(formData, 'address'),
    comment: readText(formData, 'comment'),
    promo: readText(formData, 'promo'),
    deliveryId: deliveryRaw,
    paymentId: paymentRaw,
    consent: formData.get('consent') === 'on',
  }

  const errors = validateCheckoutFields(fields)
  if (Object.keys(errors).length > 0) {
    return { status: 'error', message: 'Перевірте поля форми.', errors }
  }

  const lines = parseLines(readText(formData, 'lines'))
  if (!lines || lines.length === 0) {
    return { status: 'error', message: 'Кошик порожній. Додайте товари й спробуйте ще раз.' }
  }

  const totalQuantity = lines.reduce((sum, line) => sum + line.quantity, 0)
  if (!lines.every((line) => isValidQuantity(line.quantity)) || totalQuantity > MAX_ORDER_QUANTITY) {
    return {
      status: 'error',
      message: `Можна замовити не більше ${MAX_ORDER_QUANTITY} одиниць в одному замовленні.`,
    }
  }

  // Prices are resolved from the catalog here; client-submitted prices are never read.
  const items = resolveOrderLines(lines)
  if (items.length !== lines.length) {
    return { status: 'error', message: 'Деякі товари більше недоступні. Оновіть кошик.' }
  }

  // No order store is connected yet, so the validated order is acknowledged but not saved.
  return {
    status: 'success',
    orderNumber: `PL-${crypto.randomUUID().replace(/-/g, '').slice(0, 8).toUpperCase()}`,
  }
}
