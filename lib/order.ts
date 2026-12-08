import { getProductBySlug } from '@/lib/catalog'
import {
  deliveryOptions,
  getDeliveryCost,
  getDeliveryOption,
  getDiscount,
  getPaymentOption,
  paymentOptions,
  promoCodes,
  type DeliveryId,
  type PaymentId,
} from '@/lib/checkout'

export const MAX_LINE_QUANTITY = 10
export const MAX_ORDER_QUANTITY = 30

export type OrderLineInput = {
  productSlug: string
  variantId: string
  quantity: number
}

export type ResolvedLine = {
  key: string
  productSlug: string
  productName: string
  variantId: string
  variantLabel: string
  image: string
  unitPrice: number
  quantity: number
  lineTotal: number
}

export type OrderTotals = {
  subtotal: number
  discount: number
  deliveryCost: number
  codFee: number
  total: number
}

export type CheckoutFields = {
  firstName: string
  lastName: string
  phone: string
  email: string
  city: string
  address: string
  comment: string
  promo: string
  deliveryId: DeliveryId
  paymentId: PaymentId
  consent: boolean
}

export type TextFieldName = 'firstName' | 'lastName' | 'phone' | 'email' | 'city' | 'address' | 'comment' | 'promo'

export type CheckoutFieldErrors = Partial<Record<keyof CheckoutFields, string>>

export type OrderState = {
  status: 'idle' | 'error' | 'success'
  message?: string
  errors?: CheckoutFieldErrors
  orderNumber?: string
}

export const initialOrderState: OrderState = { status: 'idle' }

export const initialCheckoutFields: CheckoutFields = {
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  city: '',
  address: '',
  comment: '',
  promo: '',
  deliveryId: 'np-branch',
  paymentId: 'card',
  consent: false,
}

export function isDeliveryId(value: string): value is DeliveryId {
  return deliveryOptions.some((option) => option.id === value)
}

export function isPaymentId(value: string): value is PaymentId {
  return paymentOptions.some((option) => option.id === value)
}

export function isValidQuantity(quantity: number) {
  return Number.isInteger(quantity) && quantity >= 1 && quantity <= MAX_LINE_QUANTITY
}

/**
 * Prices always come from the product catalog, never from the client.
 * Lines that no longer resolve (unknown product, variant, or out of stock) are dropped.
 */
export function resolveOrderLines(lines: OrderLineInput[]): ResolvedLine[] {
  return lines.flatMap((line) => {
    const product = getProductBySlug(line.productSlug)
    const variant = product?.variants.find((candidate) => candidate.id === line.variantId)
    if (!product || !variant || !variant.inStock || !isValidQuantity(line.quantity)) return []

    return [
      {
        key: `${line.productSlug}:${line.variantId}`,
        productSlug: product.slug,
        productName: product.name,
        variantId: variant.id,
        variantLabel: variant.label,
        image: product.images[0],
        unitPrice: variant.price,
        quantity: line.quantity,
        lineTotal: variant.price * line.quantity,
      },
    ]
  })
}

export function calculateOrder({
  items,
  deliveryId,
  paymentId,
  promoCode,
}: {
  items: ResolvedLine[]
  deliveryId: DeliveryId
  paymentId: PaymentId
  promoCode: string
}): OrderTotals {
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0)
  const promoPercent = promoCodes[promoCode.trim().toUpperCase()] ?? 0
  const discount = promoPercent > 0 ? getDiscount(subtotal, promoPercent) : 0
  const deliveryCost = getDeliveryCost(getDeliveryOption(deliveryId), subtotal)
  const codFee = getPaymentOption(paymentId).fee

  return {
    subtotal,
    discount,
    deliveryCost,
    codFee,
    total: subtotal - discount + deliveryCost + codFee,
  }
}

const namePattern = /^[\p{L}’'\- ]{2,40}$/u

export function validateCheckoutFields(fields: CheckoutFields): CheckoutFieldErrors {
  const errors: CheckoutFieldErrors = {}

  if (!namePattern.test(fields.firstName)) errors.firstName = 'Вкажіть ім’я: від 2 літер.'
  if (!namePattern.test(fields.lastName)) errors.lastName = 'Вкажіть прізвище: від 2 літер.'

  const digits = fields.phone.replace(/\D/g, '')
  if (!/^(380\d{9}|0\d{9})$/.test(digits)) {
    errors.phone = 'Введіть український номер, наприклад +380 67 123 45 67.'
  }

  if (fields.email && (fields.email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))) {
    errors.email = 'Перевірте адресу електронної пошти.'
  }

  if (getDeliveryOption(fields.deliveryId).needsAddress) {
    if (fields.city.length < 2 || fields.city.length > 60) errors.city = 'Вкажіть населений пункт.'
    if (fields.address.length < 2 || fields.address.length > 120) {
      errors.address = 'Вкажіть відділення або адресу доставки.'
    }
  }

  if (fields.comment.length > 300) errors.comment = 'Коментар має бути не довшим за 300 символів.'
  if (!fields.consent) errors.consent = 'Потрібна згода на обробку персональних даних.'

  return errors
}
